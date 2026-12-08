import fs from 'node:fs';
import { connect, sleep } from './cdp.mjs';
const [url, out] = process.argv.slice(2);
const cdp = await connect();
const p = await cdp.page();
await p.goto(url);
await sleep(3500);
const txt = await p.eval('document.body.innerText');
// also collect links
const links = JSON.parse(await p.eval('JSON.stringify([...document.querySelectorAll("a")].map(a=>a.href))') || '[]');
fs.writeFileSync(out, txt || '');
fs.writeFileSync(out + '.links', links.join('\n'));
console.log(out, (txt || '').length, 'links', links.length);
await p.close(); cdp.ws.close();
