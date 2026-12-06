// 单测 parseLooseCookies：cURL / Cookie头 / 裸串 / DevTools JSON / curl -b / 空
import { _internal } from "./index.mjs";

const { parseLooseCookies } = _internal;

const CASES = [
  {
    name: "Copy as cURL (bash)",
    input: `curl 'https://kbot.quark.cn/api/v2/chat' \\
  -H 'accept: */*' \\
  -H 'cookie: __kuus=AAA111; __uus=BBB222; b-user-id=777' \\
  -H 'user-agent: Mozilla/5.0'`,
    want: ["__kuus", "__uus", "b-user-id"],
  },
  { name: "Cookie: 请求头", input: `Cookie: __kuus=AAA111; __uus=BBB222`, want: ["__kuus", "__uus"] },
  { name: "裸 cookie 串", input: `__kuus=AAA111; __uus=BBB222; x=1`, want: ["__kuus", "__uus", "x"] },
  {
    name: "DevTools JSON",
    input: `[{"name":"__kuus","value":"AAA111"},{"name":"b-user-id","value":"777"}]`,
    want: ["__kuus", "b-user-id"],
  },
  { name: "curl -b 形式", input: `curl 'https://kbot.quark.cn/x' -b '__kuus=AAA; __uus=BBB'`, want: ["__kuus", "__uus"] },
  { name: "空输入", input: ``, want: [] },
];

let pass = 0;
for (const c of CASES) {
  const got = [...new Set(parseLooseCookies(c.input).map((x) => x.name))];
  const ok = c.want.length === got.length && c.want.every((w) => got.includes(w));
  if (ok) pass++;
  console.log(`  ${ok ? "PASS" : "FAIL"}  ${c.name}: got=${JSON.stringify(got)}`);
}
console.log(`\n  结果 ${pass}/${CASES.length}`);
process.exit(pass === CASES.length ? 0 : 1);
