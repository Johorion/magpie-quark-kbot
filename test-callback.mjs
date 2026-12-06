// 单测：本机回调服务真的能被访问并只触发一次
import { _internal } from "./index.mjs";

const { startCallbackServer, beaconScript } = _internal;

const s = await startCallbackServer();
console.log(`  监听端口: ${s.port}`);

// 探针脚本里应带正确端口
const js = beaconScript(s.port);
const portOk = js.includes(`127.0.0.1:${s.port}/cb`);
console.log(`  ${portOk ? "PASS" : "FAIL"}  探针脚本含回调地址`);

// 模拟页面回调
const res = await fetch(`http://127.0.0.1:${s.port}/cb?ok=1`);
const body = await res.text();
console.log(`  ${res.status === 200 ? "PASS" : "FAIL"}  回调返回 ${res.status} body=${JSON.stringify(body)}`);

const hit = await Promise.race([
  s.hit.then(() => true),
  new Promise((r) => setTimeout(() => r(false), 2000)),
]);
console.log(`  ${hit ? "PASS" : "FAIL"}  hit Promise 被触发`);

s.close();

// 关闭后应连不上
let closedOk = false;
try {
  await fetch(`http://127.0.0.1:${s.port}/cb`, { signal: AbortSignal.timeout(1500) });
} catch {
  closedOk = true;
}
console.log(`  ${closedOk ? "PASS" : "FAIL"}  关闭后端口不可连`);

process.exit(portOk && res.status === 200 && hit && closedOk ? 0 : 1);
