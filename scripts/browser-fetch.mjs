// Download a partner URL with Chrome itself (native retry + keep-alive), polling until complete.
import fs from 'node:fs';
import path from 'node:path';
import { connect, sleep } from './cdp.mjs';

const [url, outPath, totalStr] = process.argv.slice(2);
const total = Number(totalStr);
const dir = path.dirname(path.resolve(outPath));
fs.mkdirSync(dir, { recursive: true });
for (const f of fs.readdirSync(dir)) if (f.endsWith('.crdownload')) fs.unlinkSync(path.join(dir, f));

const cdp = await connect();
await cdp.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: dir, eventsEnabled: true });
const p = await cdp.page();
await p.goto(url);

let last = 0, stall = 0;
for (let i = 0; i < 1200; i++) {
  await sleep(3000);
  const files = fs.readdirSync(dir).filter((f) => f.startsWith('annas-arch') || f.endsWith('.crdownload'));
  let done = files.find((f) => !f.endsWith('.crdownload'));
  if (done) {
    const full = path.join(dir, done);
    const size = fs.statSync(full).size;
    if (!total || size === total) { fs.renameSync(full, outPath); console.log('DONE', size); process.exit(0); }
    console.log('short', size, '/', total);
  }
  const part = files.find((f) => f.endsWith('.crdownload'));
  if (part) {
    const size = fs.statSync(path.join(dir, part)).size;
    console.log('progress', size, '/', total);
    if (size === last) { if (++stall > 20) { console.log('STALLED'); process.exit(1); } } else stall = 0;
    last = size;
  } else if (i > 3 && last === 0) console.log('waiting for download to start');
}
console.log('TIMEOUT'); process.exit(1);
