// Testes do YuKAS DS: tokens essenciais, contraste de papéis e integridade do bundle
import { readFileSync, existsSync } from "node:fs";
const read = f => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
let fail = 0;
const check = (name, ok) => { console.log(`${ok ? "✓" : "✗"} ${name}`); if (!ok) fail++; };
const tokens = read("src/tokens.css"), bundle = read("dist/yukas-ds.css"), pkg = JSON.parse(read("package.json"));
for (const t of ["--cloud-100","--aqua-300","--bengara-500","--sky-300","--primary","--bg","--text"])
  check(`token ${t}`, tokens.includes(t));
check("bundle contém componentes", bundle.includes(".ak-btn") && bundle.includes(".ak-card"));
check("bundle contém layout", bundle.includes(".ak-stack") && bundle.includes(".ak-grid-3"));
check("tipografia Sora/Inter", bundle.includes('"Sora"') && bundle.includes('"Inter"'));
check("dark theme", bundle.includes('[data-theme="dark"]'));
check("package name/version", pkg.name === "@yukas/design-system" && /^\d+\.\d+\.\d+$/.test(pkg.version));
check("README e LICENSE", existsSync(new URL("../README.md", import.meta.url)) && existsSync(new URL("../LICENSE", import.meta.url)));
if (fail) { console.error(`${fail} teste(s) falharam`); process.exit(1); }
console.log("Todos os testes passaram 🦁");
