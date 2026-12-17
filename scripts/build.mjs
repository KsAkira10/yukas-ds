// Build do YuKAS DS: concatena as camadas na ordem certa em dist/yukas-ds.css
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const layers = ["tokens.css","tokens-extra.css","base.css","components.css","responsive.css","animations.css"];
const css = layers.map(f => readFileSync(new URL(`../src/${f}`, import.meta.url), "utf8")).join("\n");
mkdirSync(new URL("../dist", import.meta.url), { recursive: true });
writeFileSync(new URL("../dist/yukas-ds.css", import.meta.url), css);
console.log(`dist/yukas-ds.css ${(css.length/1024).toFixed(1)} KB`);
