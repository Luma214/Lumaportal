# lumaportal.sk

Vzdelávací portál o počítačoch, AI a tvorbe obsahu – po slovensky, zadarmo, bez servera.

**Sekcie**
- 🧩 **Hardvér** – polopatistické vysvetlenie súčiastok, databáza komponentov zo SK trhu, zostavy podľa účelu
- ⚡ **Kalkulačka** – odhad FPS v 30 hrách (1080p / 1440p), výkon pri strihu videa, úzke hrdlo, cena zostavy, návrh podľa rozpočtu
- 🤖 **AI pomocník** – režimy práce, generátor promptov, Claude vs. Gemini, web s AI od nuly, portfólio
- 🎬 **Video a marketing** – pravidlá krátkych videí, formáty, programy, systém tvorby obsahu
- 💼 **Profesie** – 20 profesií za počítačom s nástrojmi a hotovými promptmi

**Technika:** čisté HTML/CSS/JS, dáta v `data/*.js`, beží na GitHub Pages. Dá sa pridať na plochu ako aplikácia (PWA) a funguje aj offline.

**Aktualizácia dát:** ceny a výkon upravíš v `data/components.js` (a dátum v `DB.updated`), hry v `data/games.js`, profesie v `data/professions.js`. Pri väčšej zmene zvýš verziu `V` v `sw.js`.

Autor: Michal Erdélyi
