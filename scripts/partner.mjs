// Get the partner download URL for an md5 via the slow-download flow.
// Handles the DDoS-Guard image captcha by saving it and waiting for /tmp/cap-solved.
import fs from 'node:fs';
import { connect, sleep } from './cdp.mjs';

const md5 = process.argv[2];
if (!md5) { console.error('usage: partner.mjs <md5>'); process.exit(2); }
const F = `(document.querySelector('#ddg-captcha iframe')||{contentDocument:{querySelector:()=>null}}).contentDocument`;
const cdp = await connect();
const p = await cdp.page();
let captchaRound = 0;

for (let tick = 0; tick < 400; tick++) {
  const st = JSON.parse(await p.eval(`JSON.stringify({t:document.title,u:location.href,modal:(${F}.getElementById&&${F}.getElementById('ddg-challenge')||{}).style?.display, links:[...document.querySelectorAll('a')].map(a=>a.href).filter(h=>h.includes('.xyz')).length})`) || '{}');

  const link = await p.eval(`(()=>{const a=[...document.querySelectorAll('a')].map(a=>a.href).find(h=>/wbsg8v|\\.xyz\\/d4\\/y\\/anon/.test(h));return a||null})()`);
  if (link) { console.log(JSON.stringify({ ok: true, url: link, cookies: await p.cookies(['https://annas-archive.gl/', 'https://wbsg8v.xyz/']) })); process.exit(0); }

  if (st.modal === 'block') {
    captchaRound++;
    try { fs.unlinkSync('/tmp/cap-solved'); } catch {}
    const src = await p.eval(`${F}.querySelector('.ddg-modal__captcha-image').src`);
    if (src && src.startsWith('data:')) {
      fs.writeFileSync('/tmp/cap.b64', src.replace(/^data:image\/\w+;base64,/, ''));
      console.log(`CAPTCHA round ${captchaRound} -> /tmp/cap.b64 (waiting for /tmp/cap-solved)`);
    }
    let waited = 0;
    while (!fs.existsSync('/tmp/cap-solved') && waited < 240) { await sleep(1000); waited++; }
    if (fs.existsSync('/tmp/cap-solved')) {
      const text = fs.readFileSync('/tmp/cap-solved', 'utf8').trim();
      await p.eval(`(()=>{const i=${F}.querySelector('.ddg-modal__input');i.focus();i.value='';i.dispatchEvent(new Event('input',{bubbles:true}));})()`);
      await cdp.send('Input.insertText', { text }, p.sid);
      const c = JSON.parse(await p.eval(`JSON.stringify((()=>{const f=document.querySelector('#ddg-captcha iframe').getBoundingClientRect();const b=${F}.querySelector('.ddg-modal__footer button').getBoundingClientRect();return {x:f.x+b.x+b.width/2,y:f.y+b.y+b.height/2}})())`));
      for (const type of ['mousePressed', 'mouseReleased']) await cdp.send('Input.dispatchMouseEvent', { type, x: c.x, y: c.y, button: 'left', clickCount: 1 }, p.sid);
      console.log(`submitted "${text}"`);
      await sleep(6000);
      continue;
    }
  }

  const body = await p.eval('document.body.innerText.slice(0,200)') || '';
  if (body.includes('Too many downloads')) {
    console.log('busy: too many downloads, waiting 60s');
    await sleep(60000);
    await p.goto(`https://annas-archive.gl/slow_download/${md5}/0/0`);
    await sleep(3000);
    continue;
  }
  if (st.u && !st.u.includes(md5)) { await p.goto(`https://annas-archive.gl/slow_download/${md5}/0/0`); await sleep(2500); continue; }
  await sleep(2000);
}
console.error('timeout waiting for partner URL');
process.exit(1);
