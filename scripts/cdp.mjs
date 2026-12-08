// Minimal CDP helper: resolve a page target (create if needed) and expose send/eval.
export async function browserWs() {
  const r = await fetch('http://127.0.0.1:9229/json/version');
  return (await r.json()).webSocketDebuggerUrl;
}
export async function connect() {
  const ws = new WebSocket(await browserWs());
  let seq = 0; const pending = new Map();
  await new Promise((r, j) => { ws.addEventListener('open', r); ws.addEventListener('error', j); });
  ws.addEventListener('message', (e) => {
    const d = JSON.parse(e.data); const cb = pending.get(d.id);
    if (cb) { pending.delete(d.id); cb(d); }
  });
  const send = (method, params = {}, sessionId) => new Promise((res) => {
    const id = ++seq; pending.set(id, res);
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });
  return {
    send, ws,
    async page(url) {
      const targetId = (await send('Target.createTarget', { url: 'about:blank' })).result.targetId;
      await new Promise((r) => setTimeout(r, 800));
      const sid = (await send('Target.attachToTarget', { targetId, flatten: true })).result.sessionId;
      await send('Page.enable', {}, sid);
      await send('Network.enable', {}, sid);
      return {
        sid, targetId,
        close: () => send('Target.closeTarget', { targetId }),
        eval: (expression) => send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }, sid).then((r) => r.result?.result?.value),
        async goto(u) { await send('Page.navigate', { url: u }, sid); },
        async cookies(urls) { return (await send('Network.getCookies', { urls }, sid)).result.cookies; },
      };
    },
  };
}
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
