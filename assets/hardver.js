(function(){
  document.getElementById("upd").textContent=DB.updated;

  /* vzdelávacia časť */
  const PARTS=[
    ["🧠","CPU – Procesor","Mozog počítača",
     "Počíta všetko, čo program potrebuje: logiku hry, export videa, otváranie stránok. Viac <b>jadier</b> = viac práce naraz (strih, render). Vyššia <b>frekvencia</b> a veľká cache = viac FPS v hrách. Výrobcovia: <b>AMD Ryzen</b> a <b>Intel Core</b>."],
    ["🎨","GPU – Grafická karta","Maliar, ktorý kreslí obraz",
     "Vykresľuje každý snímok hry na monitor – pri hrách je to najdôležitejšia súčiastka. Pri strihu videa zrýchľuje efekty a export (NVIDIA <b>NVENC</b> a <b>CUDA</b>). <b>VRAM</b> je vlastná pamäť grafiky – 8 GB dnes stačí na Full HD, na 1440p a AI je lepších 12–16 GB."],
    ["🗂️","RAM – Operačná pamäť","Pracovný stôl",
     "Čím väčší stôl, tým viac vecí naraz máš rozložených bez sekania. <b>16 GB</b> = hry a bežná práca, <b>32 GB</b> = strih videa a náročné hry, <b>64 GB</b> = 4K strih a lokálna AI. Typy: DDR4 (staršie, lacnejšie) a DDR5 (novšie, v roku 2026 veľmi drahé). Vždy kupuj <b>dva kusy</b> (dual channel)."],
    ["📦","SSD / NVMe – Úložisko","Skriňa na veci",
     "Tu sú uložené systém, hry a súbory. <b>NVMe SSD</b> (malá doštička na doske) je až 10× rýchlejší ako starý pevný disk – počítač naštartuje za pár sekúnd. Na hry dnes ber aspoň <b>1 TB</b>, na strih 2 TB."],
    ["🧬","Motherboard – Základná doska","Nervová sústava",
     "Spája všetky súčiastky dokopy. Musí sedieť <b>pätica</b> procesora (AM4, AM5, LGA1700, LGA1851) a typ pamätí (DDR4/DDR5). Lacnejšie čipsety (A620, B650, B760) bežnému človeku úplne stačia."],
    ["❤️","PSU – Zdroj","Srdce, ktoré pumpuje elektrinu",
     "Rozvádza prúd do všetkých súčiastok. Nešetri na ňom – kvalitný zdroj chráni zvyšok PC. Hľadaj certifikát <b>80+ Bronze</b> alebo lepšie <b>80+ Gold</b> (menej tepla a nižší účet za elektrinu) a značky ako Seasonic, Corsair, be quiet!, MSI, Endorfy."],
    ["❄️","Chladenie a skrinka","Pľúca a koža",
     "Skrinka chráni súčiastky a ventilátory v nej zabezpečujú <b>prúdenie vzduchu</b> (airflow) – studený vzduch dnu spredu, teplý von zozadu a hore. Chladič procesora môže byť vzduchový (veža s ventilátorom) alebo vodný <b>AIO</b>. Prehriaty počítač spomaľuje a je hlučný."],
    ["🖥️","Monitory a periférie","Oči a ruky",
     "<b>Panel:</b> IPS = verné farby, VA = vysoký kontrast, OLED = dokonalá čierna. <b>Obnovovacia frekvencia:</b> 60 Hz na prácu, 144–180 Hz na hry, 240 Hz+ pre súťažných hráčov. <b>Rozlíšenie:</b> Full HD (1920×1080) na 24\", QHD (2560×1440) na 27\", 4K na 27–32\" a prácu s fotkami."]
  ];
  document.getElementById("parts").innerHTML=PARTS.map((p,i)=>`<details class="acc"${i===0?" open":""}><summary><span style="font-size:1.4rem">${p[0]}</span><span>${p[1]}<br><small class="muted" style="font-weight:500">${p[2]}</small></span></summary><div class="in">${p[3]}</div></details>`).join("");

  /* prednastavené zostavy */
  document.getElementById("presets").innerHTML=PRESETS.map(p=>{
    const c=findProduct("cpu",p.cpu), g=p.gpu==="none"?null:findProduct("gpu",p.gpu);
    return `<div class="card"><div class="ico">${p.icon}</div><h3>${p.title}</h3><p class="muted">${p.desc}</p>
      <ul><li><b>CPU:</b> ${c.brand} ${c.name}</li><li><b>GPU:</b> ${g?g.name:"integrovaná grafika"}</li><li><b>RAM:</b> ${p.ram} GB</li>${p.extra.map(x=>`<li>${x}</li>`).join("")}</ul>
      <p style="margin:12px 0 0"><a class="btn sm" href="kalkulacka.html?preset=${p.key}">⚡ Otvoriť v kalkulačke</a></p></div>`;
  }).join("");

  /* databáza */
  let cat="cpu", brand="Všetky";
  const catsEl=document.getElementById("cats"), brandsEl=document.getElementById("brands"), list=document.getElementById("list"), q=document.getElementById("q"), sort=document.getElementById("sort");
  catsEl.innerHTML=CATEGORIES.map(c=>`<button class="chip${c.key===cat?" on":""}" data-c="${c.key}">${c.icon} ${c.label}</button>`).join("");
  catsEl.onclick=e=>{const b=e.target.closest("button");if(!b)return;cat=b.dataset.c;brand="Všetky";[...catsEl.children].forEach(x=>x.classList.toggle("on",x===b));renderBrands();render()};
  brandsEl.onclick=e=>{const b=e.target.closest("button");if(!b)return;brand=b.dataset.b;renderBrands();render()};
  q.oninput=render; sort.onchange=render;
  list.onclick=e=>{const b=e.target.closest(".prod");if(b)openModal(productHTML(b.dataset.c,findProduct(b.dataset.c,b.dataset.id)))};

  function renderBrands(){
    const bs=["Všetky",...new Set(DB[cat].map(p=>p.brand))];
    brandsEl.innerHTML=bs.map(b=>`<button class="chip${b===brand?" on":""}" data-b="${b}">${b}</button>`).join("");
  }
  const perf=p=>p.score||p.game||p.size||p.watt||p.hz||p.price;
  const sub=p=>{
    switch(cat){
      case"cpu":return `${p.cores} jadier · ${p.socket} · ${p.mem}`;
      case"gpu":return `${p.vram} GB VRAM · výkon ${p.score} %`;
      case"mobo":return `${p.socket} · ${p.chipset} · ${p.mem} · ${p.format}`;
      case"ram":return `${p.type} · ${p.size} GB · ${p.speed} MHz`;
      case"ssd":return `${p.capacity} · ${p.pcie} · ${p.read}`;
      case"psu":return `${p.watt} W · ${p.cert}`;
      case"case":return p.format;
      case"cooler":return p.type;
      case"monitor":return `${p.size} · ${p.res} · ${p.panel} · ${p.hz} Hz`;
      case"notebook":return `${p.category} · ${p.gpu}`;
    }
  };
  function render(){
    const icon=CATEGORIES.find(c=>c.key===cat).icon, s=q.value.trim().toLowerCase();
    let items=DB[cat].filter(p=>(brand==="Všetky"||p.brand===brand)&&(!s||(p.brand+" "+p.name).toLowerCase().includes(s)));
    const k=sort.value;
    items.sort((a,b)=>k==="price"?a.price-b.price:k==="-price"?b.price-a.price:k==="perf"?perf(b)-perf(a):a.name.localeCompare(b.name,"sk"));
    list.innerHTML=items.length?items.map(p=>`<button class="prod" data-c="${cat}" data-id="${p.id}"><div class="pi">${icon}</div><div><div class="pn">${esc(p.brand)} ${esc(p.name)}</div><div class="ps">${esc(sub(p))}</div></div><div class="pp">${eur(p.price)}</div></button>`).join(""):`<p class="muted">Nič sa nenašlo.</p>`;
  }
  renderBrands(); render();
})();
