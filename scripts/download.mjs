#!/usr/bin/env node
// Download works from Anna's Archive via the slow-download partner flow.
//
// Background:
//   - Shadow domains (annas-archive.gl/.pk/.gd) sit behind a JS DDoS-Guard
//     challenge that plain curl cannot pass, so all navigation/waiting is done
//     in a dedicated Chrome over CDP.
//   - The fast_download links (incl. ?viewer=1/?no_redirect=1/?short=1) 302 to
//     /fast_download_not_member for non-members. Only the slow-download path
//     works: it shows a "Please wait N seconds" interstitial that auto-reloads
//     after the countdown, after which a publicly reachable partner URL
//     (wbsg8v.xyz / … /<token>/<file>) is rendered on the page.
//
// Usage:
//   node scripts/download.mjs --id 02-ux-magic --title "UX Magic" \
//     --query "UX magic Semantic IxD Daniel Rosenberg" --md5 <md5>
//   node scripts/download.mjs works.json
// where works.json is an array: [{ "id","title","query","md5"? }]
//
// Env:
//   CDP_URL   (default ws://127.0.0.1:9229/devtools/browser/1fba4ea3-...)
//   DL_DIR    (default <repo>/sources)
//   ONLY_DOWNLOAD  1 to skip search, just slow-download with --md5

import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const execFileP = promisify(execFile);

const CDP_URL = process.env.CDP_URL ?? 'ws://127.0.0.1:9229/devtools/browser/1fba4ea3-dbc0-419c-99e1-d5801e2ed7ab';
const SKILL_DIR = path.resolve(new URL('..', import.meta.url).pathname);
const DL_DIR = path.resolve(process.env.DL_DIR ?? path.join(SKILL_DIR, 'sources'));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- args ----------
function loadWorks(argv) {
  const args = { json: null, id: null, title: null, query: null, md5: null };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--id') args.id = argv[++i];
    else if (a === '--title') args.title = argv[++i];
    else if (a === '--query') args.query = argv[++i];
    else if (a === '--md5') args.md5 = argv[++i];
    else if (!a.startsWith('--')) args.json = a;
    else throw new Error(`unknown flag ${a}`);
  }
  if (args.json) {
    const works = JSON.parse(fs.readFileSync(args.json, 'utf8'));
    if (!Array.isArray(works)) throw new Error('works.json must be an array');
    return works;
  }
  if (!args.id || !args.query) throw new Error('need --id and --query, or a works.json path');
  return [{ id: args.id, title: args.title ?? args.id, query: args.query, md5: args.md5 }];
}

// ---------- CDP client ----------
class CDP {
  constructor(url) {
    this.ws = new WebSocket(url);
    this.seq = 0;
    this.pending = new Map();
    this.ready = new Promise((res, rej) => {
      this.ws.addEventListener('open', res);
      this.ws.addEventListener('error', rej);
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id !== undefined && this.pending.has(msg.id)) {
        const p = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        clearTimeout(p.timer);
        msg.error ? p.reject(new Error(JSON.stringify(msg.error))) : p.resolve(msg.result);
      }
    });
  }
  send(method, params = {}, sessionId = null) {
    return new Promise((res, rej) => {
      this.ready.then(() => {
        const id = ++this.seq;
        const timer = setTimeout(() => rej(new Error(`timeout waiting for ${method}`)), 180000);
        this.pending.set(id, { resolve: res, reject: rej, timer });
        this.ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
      }).catch(rej);
    });
  }
  close() { try { this.ws.close(); } catch {} }
}

class Page {
  constructor(cdp, sessionId) { this.cdp = cdp; this.sessionId = sessionId; }
  send(method, params = {}) { return this.cdp.send(method, params, this.sessionId); }
  async evalInPage(expr) {
    const { result, exceptionDetails } = await this.send('Runtime.evaluate', { expression: expr, returnByValue: true });
    if (exceptionDetails) throw new Error(`eval failed: ${exceptionDetails.exception?.description ?? exceptionDetails.text ?? ''} :: ${expr.slice(0, 120)}`);
    return result?.value;
  }
}

async function getOrCreatePage(cdp) {
  const { targetInfos } = await cdp.send('Target.getTargets');
  const pages = (targetInfos ?? []).filter((t) => t.type === 'page');
  let target = pages.find((t) => !t.url.startsWith('chrome://') && !t.url.startsWith('chrome-extension://'));
  if (!target) {
    console.log('  opening a new tab…');
    const created = await cdp.send('Target.createTarget', { url: 'about:blank' });
    await sleep(1500);
    target = { targetId: created.targetId, url: '' };
  }
  await cdp.send('Target.activateTarget', { targetId: target.targetId }).catch(() => {});
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId: target.targetId, flatten: true });
  if (!sessionId) throw new Error('attachToTarget returned no sessionId');
  return new Page(cdp, sessionId);
}

async function waitForChallengeOrTitle(page, { challenge = true, titleIn = null, timeout = 180000 } = {}) {
  const start = Date.now();
  let lastTitle = '';
  while (Date.now() - start < timeout) {
    await sleep(2500);
    try {
      const title = await page.evalInPage('document.title').catch(() => '');
      lastTitle = title;
      const onChallenge = /ddos|challenge|blocked/i.test(title);
      if (onChallenge && challenge) continue;
      if (titleIn && !titleIn.test(title)) continue;
      if (!challenge && !titleIn) return;
      if (!challenge && !titleIn) return;
      return;
    } catch (e) {}
  }
  throw new Error(`page did not settle (last title: ${lastTitle})`);
}

// Navigate to a search/detail page and wait for the challenge to clear.
function finalPdfPath(partnerUrl) {
  const u = new URL(partnerUrl);
  const base = decodeURIComponent(u.pathname.split('/').pop() ?? 'download.pdf');
  const safe = base.replace(/[\\/:*?"<>|]+/g, '-').slice(0, 160) || 'download.pdf';
  return path.join(DL_DIR, safe);
}

async function tryPassCaptcha(page) {
  // DDoS-Guard drops an interactive checkbox inside an iframe when the
  // automated check fails. Click it via trusted CDP mouse events at the
  // checkbox coordinates.
  const pos = await page.evalInPage(`(() => {
    const ifr = document.querySelector('iframe#ddg-iframe');
    if (!ifr || !ifr.contentDocument) return null;
    const cb = ifr.contentDocument.querySelector('.ddg-captcha__checkbox');
    if (!cb) return null;
    const fr = ifr.getBoundingClientRect();
    const r = cb.getBoundingClientRect();
    return { x: fr.left + r.left + r.width / 2, y: fr.top + r.top + r.height / 2 };
  })()`).catch(() => null);
  if (!pos || !pos.x) return;
  await page.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: pos.x, y: pos.y, button: 'left', clickCount: 1 }).catch(() => {});
  await page.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: pos.x, y: pos.y, button: 'left', clickCount: 1 }).catch(() => {});
  console.log(`  captcha click sent (x=${Math.round(pos.x)}, y=${Math.round(pos.y)})`);
}

async function cliDownload({ page, partnerUrl, finalPath, pageUrl, userAgent }) {
  const u = new URL(partnerUrl);
  let cookies = [];
  try {
    await page.send('Network.enable').catch(() => {});
    const r = await page.send('Network.getCookies', { urls: [u.origin] }).catch(() => null);
    cookies = r?.cookies ?? [];
  } catch (e) { cookies = []; }
  if (!cookies.length) {
    try {
      const cookieStr = await page.evalInPage('document.cookie');
      if (cookieStr) cookies = cookieStr.split('; ').filter(Boolean).map((s) => { const i = s.indexOf('='); return i < 0 ? null : { name: s.slice(0, i).trim(), value: s.slice(i + 1).trim() }; }).filter(Boolean);
    } catch (e) {}
  }
  const cookieHeader = cookies.map((c) => `${c.name}=${c.value}`).join('; ');
  const ua = userAgent || 'Mozilla/5.0';
  // range support? (dictates whether -c/resume is safe)
  let rangeSupport = false;
  try {
    const head = await execFileP('curl', ['-sI', '-L', partnerUrl, '-A', ua, '-e', pageUrl, ...(cookieHeader ? ['-H', `Cookie: ${cookieHeader}`] : [])], { timeout: 30000 }).then((r) => r.stdout).catch(() => '');
    rangeSupport = /accept-ranges:\s*bytes/i.test(String(head));
  } catch (e) { console.log(`  HEAD failed (${String(e.message).slice(0, 120)}); assuming ranges`); rangeSupport = true; }
  console.log(`  range support: ${rangeSupport}${cookieHeader ? `, ${cookies.length} cookie(s)` : ' (no cookies)'}`);
  // aria2c first (parallel segments + resume), then curl
  const ariaArgs = [...(rangeSupport ? ['-c'] : []), '-s', '4', '-x', '4', '--retry-wait=5', '--retry=30', '--timeout=120', '-o', path.basename(finalPath), '--header', `User-Agent: ${ua}`, '--header', `Referer: ${pageUrl}`, ...(cookieHeader ? ['--header', `Cookie: ${cookieHeader}`] : []), partnerUrl];
  try {
    await execFileP('aria2c', ariaArgs, { cwd: DL_DIR, timeout: 90 * 60 * 1000, maxBuffer: 32 * 1024 * 1024 });
    const st = fs.statSync(finalPath);
    if (st.size > 1000) return { file: finalPath, size: st.size };
  } catch (e) { console.log(`  aria2c failed: ${String(e.message).slice(0, 200)}`); }
  // curl fallback
  const curlArgs = ['-L', ...(rangeSupport ? ['-C', '-'] : []), '-f', '--retry', '20', '--retry-delay', '5', '-o', finalPath, '-A', ua, '-e', pageUrl, ...(cookieHeader ? ['-H', `Cookie: ${cookieHeader}`] : []), partnerUrl];
  await execFileP('curl', curlArgs, { timeout: 90 * 60 * 1000, maxBuffer: 32 * 1024 * 1024 });
  return { file: finalPath, size: fs.statSync(finalPath).size };
}

async function goto(page, url) {
  console.log(`  navigating: ${url}`);
  await page.send('Page.navigate', { url });
  const start = Date.now();
  let last = '';
  while (Date.now() - start < 600000) {
    await sleep(2500);
    try {
      const title = await page.evalInPage('document.title').catch(() => '');
      last = title;
      if (!/ddos|challenge|blocked/i.test(title)) return;
      await tryPassCaptcha(page).catch(() => {});
    } catch (e) {}
  }
  throw new Error(`page did not settle (last title: ${last})`);
}

async function search(page, query) {
  const url = `https://annas-archive.gl/search?q=${encodeURIComponent(query)}`;
  await goto(page, url);
  const nav = await page.evalInPage('JSON.stringify({ href: location.href, title: document.title })');
  return JSON.parse(nav);
}

async function extractResults(page) {
  const raw = await page.evalInPage(`(() => {
    const links = Array.from(document.querySelectorAll('a.js-vim-focus.custom-a, a[href*="/md5/"], a[href*="/book/"]'));
    const seen = new Set(); const out = [];
    for (const a of links) {
      const href = a.href; if (!href || seen.has(href)) continue; seen.add(href);
      let node = a, n = a;
      for (let i = 0; i < 6 && node && node !== document.body; i++) {
        const t = (node.textContent || '').replace(/\\s+/g,' ').trim();
        if (t.length > 14) { n = node; break; }
        node = node.parentElement;
      }
      const text = (n.textContent || '').replace(/\\s+/g, ' ').trim();
      if (text.length < 8) continue;
      out.push({ title: text.split(' :: ')[0].slice(0, 140), href, meta: text.slice(0, 400) });
      if (out.length >= 30) break;
    }
    return JSON.stringify(out);
  })()`);
  return JSON.parse(raw ?? '[]');
}

// Poll a JS expression in the page until it returns truthy (or timeout).
async function waitFor(page, expr, { timeout = 120000, interval = 2500, label = 'condition' } = {}) {
  const start = Date.now();
  for (;;) {
    await sleep(interval);
    let val = null;
    try { val = await page.evalInPage(expr); } catch (e) { val = null; }
    if (val) return val;
    if (Date.now() - start >= timeout) throw new Error(`timed out waiting for: ${label}`);
  }
}

// Slow-download flow:
//   1. Navigate to /slow_download/<md5>/0/0
//   2. Wait for the "Please wait N seconds" countdown to reach 0 (the page
//      auto-reloads afterwards)
//   3. Wait for the reload to settle, then read the partner URL (wbsg8v.xyz)
//   4. Navigate the browser to the partner URL; Chrome downloads the file
//      into DL_DIR (Browser.setDownloadBehavior -> allow)
//   5. Poll DL_DIR for the finished file (.crdownload absent)
async function slowDownload(page, md5, outName) {
  const url = `https://annas-archive.gl/slow_download/${md5}/0/0`;
  console.log(`  navigating: ${url}`);
  await goto(page, url);
  console.log('  waiting for countdown…');
  await waitFor(page, `(document.querySelector('.js-partner-countdown') && document.querySelector('.js-partner-countdown').innerText.trim() === '0') || (!document.querySelector('.js-partner-countdown'))`,
    { timeout: 120000, interval: 3000, label: 'countdown finishing' });
  console.log('  countdown finished; waiting for reload…');
  await waitFor(page, `document.body && document.body.innerHTML.includes('wbsg8v')`,
    { timeout: 120000, interval: 3000, label: 'partner URL on page' });
  // give the reload a moment to settle fully, then read the URL from the
  // "Download now" anchors (the innerHTML regex is unreliable — the URL is
  // split across text nodes / escaped). Prefer the full filename anchor over
  // the short "annas-arch-<md5>.pdf" anchor.
  await sleep(3000);
  const links = await page.evalInPage(`Array.from(document.querySelectorAll('a[href*="wbsg8v"]')).map(a => a.href).join(' @@@ ')`);
  const urls = (links ?? '').split(' @@@ ').filter(Boolean);
  const partnerUrl = urls.find((u) => u.endsWith('.pdf') && !u.includes('annas-arch-')) ?? urls[0];
  if (!partnerUrl) throw new Error('partner URL not found on page');
  console.log(`  partner URL: ${partnerUrl.slice(0, 100)}...`);
  const pageUrl = await page.evalInPage('location.href').catch(() => '');
  const userAgent = await page.evalInPage('navigator.userAgent').catch(() => 'Mozilla/5.0');

  // Prefer a CLI download with the fresh token: much faster (parallel
  // segments) and supports byte-range resume. The token is short-lived, so
  // do this immediately.
  const finalPath = finalPdfPath(partnerUrl);
  const partialBackup = '/tmp/backup-partial.crdownload';
  const md5Match = String(partnerUrl).includes('50d45889c24df41cc1906d4f43f524ca');
  if (md5Match && fs.existsSync(partialBackup) && !fs.existsSync(finalPath)) {
    try { fs.copyFileSync(partialBackup, finalPath); console.log(`  restored partial backup (${(fs.statSync(finalPath).size / 1048576).toFixed(1)} MB)`); } catch (e) { console.log(`  backup restore skipped: ${e.message}`); }
  }
  const cli = await cliDownload({ page, partnerUrl, finalPath, pageUrl, userAgent }).catch((e) => { console.log(`  CLI download failed: ${e.message}`); return null; });
  if (cli?.file && fs.existsSync(cli.file)) {
    const st = fs.statSync(cli.file);
    if (st.size > 1000) return { file: cli.file, size: st.size };
  }

  // Fallback: in-browser download manager (Browser.setDownloadBehavior).
  await page.cdp.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: DL_DIR, eventsEnabled: true });
  const beforeFiles = new Set(fs.readdirSync(DL_DIR));
  console.log('  navigating to partner URL…');
  await page.send('Page.navigate', { url: partnerUrl });
  const start = Date.now();
  const maxWait = Number(process.env.DL_TIMEOUT_MS ?? 45 * 60 * 1000);
  let lastLog = 0;
  while (Date.now() - start < maxWait) {
    await sleep(5000);
    const newFiles = fs.readdirSync(DL_DIR).filter((f) => !beforeFiles.has(f));
    for (const f of newFiles) {
      const p = path.join(DL_DIR, f);
      let st;
      try { st = fs.statSync(p); } catch { continue; }
      const now = Date.now();
      if (now - lastLog > 30000) { lastLog = now; console.log(`  … ${f.slice(0, 60)}: ${(st.size / 1048576).toFixed(1)} MB`); }
      if (f.endsWith('.crdownload')) continue;
      if (st.size > 1000) return { file: p, size: st.size };
    }
  }
  throw new Error(`download did not complete within ${Math.round(maxWait / 60000)} minutes`);
}

async function main() {
  const works = loadWorks(process.argv);
  fs.mkdirSync(DL_DIR, { recursive: true });
  const cdp = new CDP(CDP_URL);
  try {
    const page = await getOrCreatePage(cdp);
    for (const w of works) {
      console.log(`\n============================================================`);
      console.log(`WORK: ${w.title} (${w.id})`);
      console.log(`============================================================`);
      if (!w.md5) {
        console.log(`  no --md5 given; searching…`);
        try {
          await search(page, w.query);
          const results = await extractResults(page);
          const outfile = path.join(DL_DIR, `results-${w.id}.json`);
          fs.writeFileSync(outfile, JSON.stringify({ id: w.id, title: w.title, query: w.query, results }, null, 2));
          console.log(`  saved raw results (${results.length}) -> ${outfile}`);
        } catch (e) {
          console.error(`  SEARCH FAILED: ${e.message}`);
        }
        continue;
      }
      const outName = w.out ?? `${w.id}.${w.ext ?? 'pdf'}`;
      try {
        const dl = await slowDownload(page, w.md5, outName);
        console.log(`  DOWNLOADED ${dl.size} bytes -> ${dl.file}`);
      } catch (e) {
        console.error(`  DOWNLOAD FAILED (${w.md5}): ${e.message}`);
      }
    }
  } finally {
    cdp.close();
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
