# YuKAS DS — YuKAS Desu! 🦁

Design system da família **YuKAS** — **Yu**na, **K**aito, **A**kira e **S**ayaka — guardado pelo **Shisa** de Okinawa, terra dos avós de Akira, que vieram de Naha.

Pronuncia-se **“iu-KÁ-sa DÉ-ssu”**: *YuKAS Desu!* — “É a YuKAS!” em japonês.

## Instalação

```bash
npm install @yukas/design-system
```

```css
@import "@yukas/design-system";
```

Ou só os tokens:

```css
@import "@yukas/design-system/tokens";
```

## Identidade

A paisagem de Okinawa em cores:

- **Cerulean** (Pantone 2000) — o céu
- **Cloud Dancer** (Pantone 2026) — a nuvem que dança
- **Aqua Splash** (Pantone 2027) — a água
- **Bengara** — o vermelho do Castelo de Shuri

Estilo **Ryukyu/Bingata orgânico**: textura de papel washi, formas orgânicas, sombra quente e costura tracejada. Nada de Material.

## Princípios

- **Acessível** — leitor de tela, foco visível, alvo de toque de 44px, `prefers-reduced-motion`
- **Internacionalizado** — pt-BR e English, RTL com propriedades lógicas
- **Responsivo** — mobile-first, tipografia fluida, container queries
- **Crawler-friendly** — conteúdo em HTML real; público é SSG, protegido pode ser SPA
- **Agnóstico de framework** — CSS puro com tokens; funciona em Astro, Next, Angular, Vue ou HTML

## Tipografia

Sora (títulos) · Inter (texto) · JetBrains Mono (código) · Noto Sans JP (japonês)

## Documentação

https://akira-micro-01.tail3c64e1.ts.net/ds/

## Licença

MIT © Akira Uehara (YuKAS)
