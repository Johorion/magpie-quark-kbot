// 冒烟测试：调用插件函数，确认 auth.methods 合并成 2 个且标签正确
import plugin from "./index.mjs";

const hooks = await plugin({}, undefined);

const methods = hooks?.auth?.methods ?? [];
console.log(`  方法数: ${methods.length}`);
for (const m of methods) console.log(`   - ${m.label}  (type=${m.type})`);

const okCount = methods.length === 2;
const okSmart = methods.some((m) => m.label.includes("自动"));
const okPaste = methods.some((m) => m.label.includes("粘贴回调"));
const okAuthorize = methods.every((m) => typeof m.authorize === "function" || Array.isArray(m.prompts));

console.log(`  ${okCount ? "PASS" : "FAIL"}  正好 2 个方法`);
console.log(`  ${okSmart ? "PASS" : "FAIL"}  有「自动」入口`);
console.log(`  ${okPaste ? "PASS" : "FAIL"}  保留「粘贴回调」`);
console.log(`  ${okAuthorize ? "PASS" : "FAIL"}  每个方法都有 authorize`);

// provider 钩子也要在
console.log(`  ${hooks?.provider?.id === "quark" ? "PASS" : "FAIL"}  provider.id = ${hooks?.provider?.id}`);

process.exit(okCount && okSmart && okPaste && okAuthorize ? 0 : 1);
