// Single supervised downloader: reuses one tab, handles captcha, resumes or restarts on truncation.
// usage: node scripts/dl.mjs <id-slug> <md5> <expected-bytes>
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { connect, sleep } from './cdp.mjs';

const [id, md5, totalStr] = process.argv.slice(2);
const total = Number(totalStr);
const out = path.resolve(`sources/raw/${id}.pdf`);
const part = out + '.part';
const STATUS = '/tmp/dl-status.txt';
const log = (...a) => { const m = `[${new Date().toISOString().slice(11, 19)}] ${id} ${a.join(' ')}`; console.log(m); };
const status = (s) => {
  const got = fs.existsSync(part) ? fs.statSync(part).size : (fs.existsSync(out) ? fs.statSync(out).size : 0);
  fs.writeFileSync(STATUS, `${new Date().toISOString()} ${id} ${s} ${got}/${total} url=${currentUrl?.slice(0, 60) ?? '-'}\n`);
};
let currentUrl = null;
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36';
const F = `(document.querySelector('#ddg-captcha iframe')||{contentDocument:{querySelector:()=>null}}).contentDocument`;

await new Promise((r) => spawn('pkill', ['-f', 'curl .*d4/y/anon']).on('close', r));
await sleep(1500);
const cdp = await connect();
setInterval(() => { try { status('running'); } catch {} }, 5000).unref?.();
// prune stale annas tabs
const targets = await cdp.send('Target.getTargets');
for (const t of targets.result.targetInfos.filter((x) => x.type === 'page' && x.url.includes('annas-archive')))
  await cdp.send('Target.closeTarget', { targetId: t.targetId });
const page = await cdp.page();

async function getUrl() {
  for (let i = 1; i <= 8; i++) {
    status(`resolving#${i}`);
    await page.goto(`https://annas-archive.gl/slow_download/${md5}/0/0`);
    const t0 = Date.now();
    let captchaDone = false;
    while (Date.now() - t0 < 150000) {
      await sleep(1500);
      const link = await page.eval(`(()=>{const a=[...document.querySelectorAll('a')].map(a=>a.href).find(h=>/\\/d4\\/y\\/anon\\//.test(h));return a||null})()`);
      if (link) { log('url ok'); return link; }
      const st = JSON.parse((await page.eval(`JSON.stringify({modal:(${F}.getElementById&&${F}.getElementById('ddg-challenge')||{}).style?.display, body:document.body.innerText.slice(0,160)})`)) || '{}');
      if (st.modal === 'block' && !captchaDone) {
        const src = await page.eval(`${F}.querySelector('.ddg-modal__captcha-image').src`);
        if (src?.startsWith('data:')) {
          try { fs.unlinkSync('/tmp/cap-solved'); } catch {}
          fs.writeFileSync('/tmp/cap.b64', src.replace(/^data:image\/\w+;base64,/, ''));
          status('CAPTCHA');
          log('CAPTCHA saved to /tmp/cap.b64');
          for (let w = 0; w < 180 && !fs.existsSync('/tmp/cap-solved'); w++) await sleep(1000);
          const text = fs.existsSync('/tmp/cap-solved') ? fs.readFileSync('/tmp/cap-solved', 'utf8').trim() : '';
          if (text) {
            await page.eval(`(()=>{const i=${F}.querySelector('.ddg-modal__input');i.focus();i.value='';i.dispatchEvent(new Event('input',{bubbles:true}));})()`);
            await cdp.send('Input.insertText', { text }, page.sid);
            const c = JSON.parse(await page.eval(`JSON.stringify((()=>{const f=document.querySelector('#ddg-captcha iframe').getBoundingClientRect();const b=${F}.querySelector('.ddg-modal__footer button').getBoundingClientRect();return {x:f.x+b.x+b.width/2,y:f.y+b.y+b.height/2}})())`));
            for (const type of ['mousePressed', 'mouseReleased']) await cdp.send('Input.dispatchMouseEvent', { type, x: c.x, y: c.y, button: 'left', clickCount: 1 }, page.sid);
            log(`captcha submitted "${text}"`);
            await sleep(7000);
          }
          captchaDone = true;
          continue;
        }
      }
      if (st.body?.includes('Too many downloads')) { log('busy, waiting 40s'); await sleep(40000); break; }
    }
  }
  throw new Error('no partner url');
}

function curl(url, resumeFrom, dest) {
  return new Promise((res) => {
    const args = ['-sS', '-A', UA, '-e', 'https://annas-archive.gl/', '-o', dest, '--connect-timeout', '30',
      '--speed-limit', '1500', '--speed-time', '150', '-m', '3600'];
    if (resumeFrom > 0) args.push('-H', `Range: bytes=${resumeFrom}-`);
    args.push(url);
    const p = spawn('curl', args, { stdio: ['ignore', 'ignore', 'pipe'] });
    let err = '';
    p.stderr.on('data', (d) => (err += d));
    p.on('close', (code) => res({ code, err: err.trim().slice(-160) }));
  });
}

async function headers(url) {
  return new Promise((res) => {
    const p = spawn('curl', ['-sI', '-H', 'Range: bytes=0-100', '-A', UA, '-e', 'https://annas-archive.gl/', '-m', '30', url]);
    let out = '';
    p.stdout.on('data', (d) => (out += d));
    p.on('close', () => res(out));
  });
}

async function probeRange(url) {
  for (let i = 0; i < 12; i++) {
    const raw = await headers(url);
    if (/\b429\b|Too many|403/.test(raw)) { status('probe-throttled'); await sleep(6000); continue; }
    return { resume: /\b206\b/.test(raw) || /content-range/i.test(raw) };
  }
  return { resume: false };
}

for (let attempt = 1; attempt <= 30; attempt++) {
  if (fs.existsSync(out)) break;
  if (!currentUrl) currentUrl = await getUrl();
  const have = fs.existsSync(part) ? fs.statSync(part).size : 0;
  const { resume: canResume } = have > 0 ? await probeRange(currentUrl) : { resume: false };
  const from = canResume ? have : 0;
  status(`attempt#${attempt}${canResume ? ' resume' : ' fresh'} from=${from}`);
  log(`attempt ${attempt} from=${from} resume=${canResume}`);
  const dest = from > 0 ? part + '.tail' : part;
  const r = await curl(currentUrl, from, dest);
  if (from > 0 && fs.existsSync(dest)) {
    fs.appendFileSync(part, fs.readFileSync(dest)); fs.unlinkSync(dest);
  }
  const got = fs.existsSync(part) ? fs.statSync(part).size : 0;
  log(`got ${got}/${total} rc=${r.code} ${r.err}`);
  if (got < 2000) { currentUrl = null; continue; }        // expired token / error page
  const magic = (() => {
    try {
      const b = Buffer.alloc(4); const fd = fs.openSync(part, 'r');
      fs.readSync(fd, b, 0, 4, 0); fs.closeSync(fd); return b.toString('latin1');
    } catch { return ''; }
  })();
  if (got === total && magic === '%PDF') {
    fs.renameSync(part, out); status('DONE'); log('DONE'); process.exit(0);
  }
  if (!canResume) { fs.unlinkSync(part); currentUrl = null; }  // restart, new token
  await sleep(1500);
}
status('FAIL'); log('FAIL incomplete'); process.exit(1);
