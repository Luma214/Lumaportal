/* 30 hier – referenčné FPS pre RTX 4060 (score 100) pri vysokých/ultra detailoch, bez upscalingu (DLSS/FSR) a bez ray tracingu.
   b1080 / b1440 = FPS s referenčnou GPU, cpu = strop FPS, ktorý dá procesor s game=100 (Ryzen 5 7600),
   cap = pevný limit hry (napr. Elden Ring 60), vram = hra je náročná na VRAM (8 GB pri 1440p brzdí).
   Ide o odhad z verejných benchmarkov – skutočné FPS sa líšia podľa scény, ovládačov a nastavení. */
window.GAMES = [
  { name:"Counter-Strike 2",                  b1080:210, b1440:155, cpu:410 },
  { name:"Fortnite (DX12, Epic, bez RT)",     b1080:90,  b1440:62,  cpu:260 },
  { name:"Valorant",                          b1080:420, b1440:320, cpu:650 },
  { name:"League of Legends",                 b1080:360, b1440:300, cpu:540 },
  { name:"Minecraft (bez shaderov)",          b1080:260, b1440:210, cpu:375 },
  { name:"Grand Theft Auto V",                b1080:135, b1440:98,  cpu:230 },
  { name:"Red Dead Redemption 2",             b1080:66,  b1440:48,  cpu:175 },
  { name:"Cyberpunk 2077 (Ultra, bez RT)",    b1080:66,  b1440:42,  cpu:160, vram:true },
  { name:"The Witcher 3: Next-Gen (bez RT)",  b1080:86,  b1440:60,  cpu:190 },
  { name:"Call of Duty: Black Ops 6 / Warzone", b1080:105, b1440:76, cpu:250, vram:true },
  { name:"Apex Legends",                      b1080:160, b1440:115, cpu:310 },
  { name:"PUBG: Battlegrounds",               b1080:140, b1440:100, cpu:250 },
  { name:"EA Sports FC 25",                   b1080:165, b1440:130, cpu:275 },
  { name:"Forza Horizon 5 (Extreme)",         b1080:95,  b1440:76,  cpu:225 },
  { name:"Elden Ring",                        b1080:60,  b1440:58,  cpu:150, cap:60 },
  { name:"Baldur's Gate 3",                   b1080:92,  b1440:66,  cpu:145 },
  { name:"Hogwarts Legacy (Ultra, bez RT)",   b1080:62,  b1440:43,  cpu:130, vram:true },
  { name:"God of War Ragnarök",               b1080:76,  b1440:55,  cpu:190 },
  { name:"Marvel's Spider-Man Remastered",    b1080:95,  b1440:70,  cpu:170 },
  { name:"Horizon Forbidden West",            b1080:70,  b1440:50,  cpu:175, vram:true },
  { name:"Alan Wake 2 (High, bez RT)",        b1080:46,  b1440:31,  cpu:150, vram:true },
  { name:"Starfield",                         b1080:46,  b1440:34,  cpu:105 },
  { name:"Rust",                              b1080:82,  b1440:66,  cpu:145 },
  { name:"Escape from Tarkov",                b1080:76,  b1440:60,  cpu:130 },
  { name:"Rainbow Six Siege X",               b1080:250, b1440:180, cpu:500 },
  { name:"Dota 2",                            b1080:180, b1440:150, cpu:310 },
  { name:"World of Warcraft",                 b1080:110, b1440:90,  cpu:155 },
  { name:"Kingdom Come: Deliverance II",      b1080:62,  b1440:44,  cpu:145 },
  { name:"S.T.A.L.K.E.R. 2",                  b1080:42,  b1440:29,  cpu:95,  vram:true },
  { name:"Assassin's Creed Shadows",          b1080:46,  b1440:33,  cpu:125, vram:true }
];

/* Prednastavené zostavy podľa účelu (id odkazujú na DB) */
window.PRESETS = [
  { key:"office",  title:"Bežné používanie",  icon:"🏠", desc:"Internet, Office, filmy, škola. Dôraz na tichý chod, rýchle SSD a nízku spotrebu.",
    cpu:"r5-7600", gpu:"none", ram:16, extra:["Rýchle NVMe SSD 1 TB (napr. Kingston NV3)","Zdroj 500–600 W Bronze","Integrovaná grafika procesora stačí"] },
  { key:"g1080",   title:"Hranie vo Full HD (1080p)", icon:"🎮", desc:"Väčšina hier na vysokých detailoch nad 60 FPS, esport hry nad 144 FPS.",
    cpu:"i5-12400f", gpu:"rtx5060", ram:16, extra:["DDR4 doska B760 = lacnejšie pamäte","SSD 1 TB","Zdroj 600–650 W"] },
  { key:"g1440",   title:"Hranie v QHD (1440p)", icon:"🕹️", desc:"Ostrý obraz na 27\" monitore, vysoké detaily pri 80–140 FPS.",
    cpu:"r5-7500f", gpu:"rx9070", ram:32, extra:["Doska B650","SSD 2 TB","Zdroj 750 W Gold"] },
  { key:"g4k",     title:"Hranie v 4K (2160p)", icon:"🚀", desc:"Maximálne detaily na veľkom monitore či TV, s DLSS/FSR.",
    cpu:"r7-9800x3d", gpu:"rtx5080", ram:32, extra:["Doska B650/X870","SSD 2 TB PCIe 4.0","Zdroj 850–1000 W Gold"] },
  { key:"video",   title:"Strih videa a grafika", icon:"🎬", desc:"Viacjadrový procesor, min. 32 GB RAM, rýchle NVMe a NVIDIA kvôli NVENC a CUDA.",
    cpu:"ultra7-265k", gpu:"rtx5070", ram:32, extra:["2 SSD: systém + projekty/cache","Monitor s presnými farbami (IPS, sRGB 100 %)","Zdroj 850 W Gold"] },
  { key:"ai",      title:"Programovanie a lokálna AI", icon:"🤖", desc:"Veľká VRAM (12–16 GB+) a 32–64 GB RAM pre lokálne jazykové modely.",
    cpu:"r7-7700", gpu:"rtx5060ti16", ram:64, extra:["SSD 2 TB (modely majú desiatky GB)","Linux alebo Windows + WSL2","Zdroj 750 W Gold"] }
];
