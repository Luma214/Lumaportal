(function(){
  const $=id=>document.getElementById(id);
  $("upd").textContent=DB.updated;
  const IGPU={id:"none",brand:"—",name:"Integrovaná grafika procesora",price:0,vram:0,score:16,tdp:0};
  const RAMP={DDR4:{8:60,16:110,32:210,64:420},DDR5:{8:150,16:260,32:470,64:950}};

  /* naplnenie výberov */
  const grp=(arr,key)=>[...new Set(arr.map(x=>x[key]))].map(b=>`<optgroup label="${b}">${arr.filter(x=>x[key]===b).sort((a,c)=>a.price-c.price).map(x=>`<option value="${x.id}">${x.name} – ${eur(x.price)}</option>`).join("")}</optgroup>`).join("");
  $("cpu").innerHTML=grp(DB.cpu,"brand");
  $("gpu").innerHTML=`<option value="none">Bez grafiky (len integrovaná)</option>`+grp(DB.gpu,"brand");
  $("presetChips").innerHTML=PRESETS.map(p=>`<button class="chip" data-p="${p.key}">${p.icon} ${p.title}</button>`).join("");
  $("presetChips").onclick=e=>{const b=e.target.closest("button");if(b)applyPreset(b.dataset.p)};

  function applyPreset(k){
    const p=PRESETS.find(x=>x.key===k);if(!p)return;
    $("cpu").value=p.cpu;$("gpu").value=p.gpu;$("ram").value=p.ram;syncMem();
    if(k==="video")switchTab("work");
    [...$("presetChips").children].forEach(c=>c.classList.toggle("on",c.dataset.p===k));
    update();
  }

  /* URL parametre */
  const P=new URLSearchParams(location.search);
  $("cpu").value=P.get("cpu")&&findProduct("cpu",P.get("cpu"))?P.get("cpu"):"i5-14400f";
  $("gpu").value=P.get("gpu")&&(P.get("gpu")==="none"||findProduct("gpu",P.get("gpu")))?P.get("gpu"):"rtx5060";
  if(P.get("ram"))$("ram").value=P.get("ram");
  if(P.get("mem"))$("memtype").value=P.get("mem");

  function syncMem(){
    const c=findProduct("cpu",$("cpu").value), m=$("memtype");
    if(c.mem==="DDR4"){m.value="DDR4";m.disabled=true}
    else if(c.mem==="DDR5"){m.value="DDR5";m.disabled=true}
    else m.disabled=false;
  }
  ["cpu","gpu","ram","memtype"].forEach(id=>$(id).addEventListener("change",()=>{if(id==="cpu")syncMem();[...$("presetChips").children].forEach(c=>c.classList.remove("on"));update()}));

  /* tabs */
  document.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>switchTab(b.dataset.t));
  function switchTab(t){document.querySelectorAll("[data-t]").forEach(b=>b.classList.toggle("on",b.dataset.t===t));["games","work","parts"].forEach(x=>$("tab-"+x).hidden=x!==t)}

  /* výpočty */
  const state=()=>{
    const cpu=findProduct("cpu",$("cpu").value), g=$("gpu").value, gpu=g==="none"?IGPU:findProduct("gpu",g);
    return{cpu,gpu,ram:+$("ram").value,mem:$("memtype").value};
  };
  function fps(game,s,res){
    let gf=(res===1440?game.b1440:game.b1080)*s.gpu.score/100;
    if(game.vram&&s.gpu.vram&&s.gpu.vram<=8) gf*=res===1440?0.82:0.93;
    const cf=game.cpu*s.cpu.game/100;
    const p=4, f=Math.pow(Math.pow(gf,-p)+Math.pow(cf,-p),-1/p);
    const rf=s.ram<=8?0.8:s.ram>=32?1.03:1;
    let v=f*rf; if(game.cap)v=Math.min(v,game.cap);
    return{v:Math.round(v),cpuBound:cf<gf};
  }
  function costs(s){
    const c=s.cpu, mem=s.mem;
    const board=c.socket==="AM4"?120:c.socket==="AM5"?(c.price>300?220:190):c.socket==="LGA1851"?200:(mem==="DDR4"?130:180);
    const ram=RAMP[mem][s.ram];
    const ssd=s.ram>=32?170:90;
    const watt=psuWatt(s);
    const psu=watt<=600?60:watt<=750?105:watt<=850?115:watt<=1000?190:260;
    const cooler=c.tdp<=90?30:c.tdp<=170?50:110;
    const cs=75;
    return[["Procesor",c.brand+" "+c.name,c.price],["Grafika",s.gpu.name,s.gpu.price],["Základná doska",c.socket+" ("+(c.socket==="AM4"?"B550":c.socket==="AM5"?"B650":c.socket==="LGA1851"?"B860":"B760 "+mem)+")",board],
      ["RAM",s.ram+" GB "+mem,ram],["SSD",s.ram>=32?"NVMe 2 TB":"NVMe 1 TB",ssd],["Zdroj",watt+" W 80+ "+(watt<=600?"Bronze":"Gold"),psu],["Chladič CPU",c.tdp<=90?"vežový (napr. Endorfy Fera 5)":c.tdp<=170?"väčší vežový (Fortis 5 / AK620)":"AIO 360 mm alebo NH-D15",cooler],["Skrinka","s dobrým airflow (napr. Endorfy Ventum 200)",cs]];
  }
  function psuWatt(s){const need=(s.cpu.tdp+s.gpu.tdp+100)*1.35;return[550,650,750,850,1000,1200,1600].find(w=>w>=need)||1600}
  const avg=a=>Math.round(a.reduce((x,y)=>x+y,0)/a.length);
  const cls=v=>v<30?"lo":v<60?"mid":v<144?"ok":"hi";

  function workEval(s){
    const nv=s.gpu.brand==="NVIDIA", qs=s.cpu.igpu&&s.cpu.brand==="Intel", nv50=nv&&/RTX 50/.test(s.gpu.name);
    let V=s.cpu.multi*0.45+s.gpu.score*0.35+({8:-30,16:0,32:20,64:35})[s.ram]+(nv?15:s.gpu.brand==="Intel"?10:s.gpu.id==="none"?0:5)+(qs?15:0)+(s.gpu.vram>=12?10:0);
    let res,proj;
    if(V<70){res="Plynulý strih 1080p pri jednoduchých projektoch";proj="Krátke Reels/TikTok videá do 3 minút"}
    else if(V<120){res="Plynulý strih 1080p bez proxy · 4K 8-bit len s proxy";proj="Shorts/Reels a YouTube videá do 15 minút"}
    else if(V<190){res="Plynulý strih 4K 8-bit aj 10-bit 4:2:0 · 6K s proxy";proj="YouTube videá 15–30 minút s farebnými korekciami"}
    else if(V<260){res="Plynulý strih 4K 10-bit"+((nv50||qs)?" aj 4:2:2":" (4:2:2 s proxy)")+" · 6K/8K RAW s proxy";proj="Dlhé dokumenty a filmy nad 1 hodinu"}
    else{res="4K/6K bez proxy · 8K RAW s proxy";proj="Filmy, viackamerové projekty, profesionálna produkcia"}
    const st=x=>Math.max(1,Math.min(5,Math.round(x/45)));
    const apps=[["DaVinci Resolve",st(V+(s.gpu.score-120)*0.3+(s.gpu.vram>=12?10:-10))],["Premiere Pro",st(V+(qs?20:0)+(nv?10:0))],["CapCut",st(V+40)]];
    const exp=Math.max(2,Math.round(10*120/Math.max(V,25)));
    const fx=[
      ["Rýchlosť exportu (10 min 4K H.265)","~"+exp+" min",exp<=6?"ok":exp<=14?"warn":"bad"],
      ["3D titulky a efekty (Fusion/After Effects)",s.gpu.score>=140?"bez problémov":s.gpu.score>=90?"zvládne, pri zložitých pomalšie":"slabé",s.gpu.score>=140?"ok":s.gpu.score>=90?"warn":"bad"],
      ["AI odšumenie, Magic Mask, AI titulky",s.gpu.vram>=12&&s.gpu.score>=120?"rýchle":s.gpu.vram>=8?"funguje, pomalšie":"veľmi pomalé",s.gpu.vram>=12&&s.gpu.score>=120?"ok":s.gpu.vram>=8?"warn":"bad"],
      ["Stabilizácia videa",V>=120?"rýchla":V>=70?"použiteľná":"pomalá",V>=120?"ok":V>=70?"warn":"bad"],
      ["Hardvérové dekódovanie H.264/H.265",nv?"NVIDIA NVENC/NVDEC":qs?"Intel Quick Sync":s.gpu.brand==="Intel"?"Intel Arc (AV1)":s.gpu.id==="none"?"chýba grafika":"AMD AMF",s.gpu.id==="none"?"bad":"ok"]
    ];
    return{V,res,proj,apps,fx,nv,qs};
  }

  function warnings(s,f1080){
    const w=[];
    const r=s.gpu.score/s.cpu.game;
    const cb=f1080.filter(x=>x.cpuBound).length;
    if(s.gpu.id==="none") w.push(["warn","Bez samostatnej grafiky hráš len nenáročné hry (LoL, CS2 na nízkych detailoch). Na bežnú prácu to stačí."]);
    if(s.gpu.id!=="none"&&r>2.6) w.push(["bad",`<b>Úzke hrdlo: procesor brzdí grafiku.</b> V ${cb} z 30 hier pri 1080p rozhoduje procesor. Zváž silnejší CPU alebo hraj v 1440p/4K.`]);
    else if(s.gpu.id!=="none"&&r>2.0) w.push(["warn",`Procesor môže v niektorých hrách pri 1080p mierne brzdiť grafiku (${cb}/30 hier). V 1440p je to v poriadku.`]);
    if(s.gpu.id!=="none"&&r<0.8&&s.cpu.price>s.gpu.price) w.push(["warn","<b>Nevyvážená zostava:</b> procesor je zbytočne silný oproti grafike. Pri hrách daj viac peňazí do grafickej karty."]);
    if(s.ram<16) w.push(["bad","<b>8 GB RAM je dnes málo</b> – hry budú sekať a prehliadač s viacerými kartami spomalí. Minimum je 16 GB."]);
    if(s.gpu.vram===8&&s.gpu.score>=125) w.push(["warn","8 GB VRAM môže v nových hrách pri 1440p a ultra textúrach obmedzovať. Zníž textúry o stupeň."]);
    if(s.cpu.mem==="DDR4"||s.mem==="DDR4"){}
    if(!s.cpu.igpu&&s.gpu.id==="none") w.push(["bad","<b>Tento procesor nemá integrovanú grafiku</b> (označenie F/7500F) – bez grafickej karty nezobrazí obraz!"]);
    if(!w.length) w.push(["ok","✅ Zostava je vyvážená – procesor ani grafika sa navzájom výrazne nebrzdia."]);
    return w;
  }

  function update(){
    const s=state();
    const f1080=GAMES.map(g=>fps(g,s,1080)), f1440=GAMES.map(g=>fps(g,s,1440));
    const cost=costs(s), total=cost.reduce((a,c)=>a+c[2],0), watt=psuWatt(s);
    const W=workEval(s);
    $("kpis").innerHTML=[["Priemer FPS 1080p",avg(f1080.map(x=>x.v))],["Priemer FPS 1440p",avg(f1440.map(x=>x.v))],["Cena zostavy (odhad)",eur(total)],["Odporúčaný zdroj",watt+" W"]]
      .map(k=>`<div class="kpi"><div class="l">${k[0]}</div><div class="v">${k[1]}</div></div>`).join("");
    $("warn").innerHTML=warnings(s,f1080).map(w=>`<div class="note${w[0]!=="ok"?" warn":""}">${w[1]}</div>`).join("");

    $("tab-games").innerHTML=`<h3>Odhad FPS v 30 hrách</h3><div class="tablewrap"><table class="t"><thead><tr><th>Hra</th><th style="text-align:right">1080p</th><th style="text-align:right">1440p</th></tr></thead><tbody>`+
      GAMES.map((g,i)=>`<tr><td>${g.name}${f1080[i].cpuBound&&s.gpu.id!=="none"?' <span class="tag" title="v 1080p rozhoduje procesor">CPU</span>':""}</td><td class="n"><span class="fps ${cls(f1080[i].v)}">${f1080[i].v}</span></td><td class="n"><span class="fps ${cls(f1440[i].v)}">${f1440[i].v}</span></td></tr>`).join("")+
      `</tbody></table></div><p class="small muted">Farby: <span class="fps lo">&lt;30</span> nehrateľné · <span class="fps mid">30–59</span> hrateľné · <span class="fps ok">60–143</span> plynulé · <span class="fps hi">144+</span> súťažné. Štítok <span class="tag">CPU</span> = v 1080p rozhoduje procesor.</p>`;

    $("tab-work").innerHTML=`<h3>Strih videa a render</h3>
      <div class="kpis" style="grid-template-columns:1fr">
        <div class="kpi"><div class="l">Podporované rozlíšenie strihu</div><div style="font-weight:700">${W.res}</div></div>
        <div class="kpi"><div class="l">Odporúčaná dĺžka a náročnosť projektov</div><div style="font-weight:700">${W.proj}</div></div>
        <div class="kpi"><div class="l">Pracovné skóre zostavy</div><div class="v">${Math.round(W.V)} <span class="small muted">/ 300</span></div><div class="bar"><i style="width:${Math.min(100,W.V/3)}%"></i></div></div>
      </div>
      <h3>Hodnotenie v programoch</h3>
      <table class="t"><tbody>${W.apps.map(a=>`<tr><td>${a[0]}</td><td class="n stars">${"★".repeat(a[1])}${"☆".repeat(5-a[1])}</td></tr>`).join("")}</tbody></table>
      <h3 style="margin-top:16px">Záťaž a efekty</h3>
      <table class="t"><tbody>${W.fx.map(a=>`<tr><td>${a[0]}</td><td class="n"><span class="tag ${a[2]==="ok"?"ok":a[2]==="warn"?"warn":"bad"}">${a[1]}</span></td></tr>`).join("")}</tbody></table>
      ${s.ram<32?`<div class="note warn">Na strih videa odporúčame aspoň <b>32 GB RAM</b>.</div>`:""}
      ${!W.nv&&s.gpu.id!=="none"?`<div class="note">Na strih je výhodnejšia grafika <b>NVIDIA</b> (NVENC, CUDA) – lepšia podpora v DaVinci, Premiere aj CapCut.</div>`:""}`;

    $("tab-parts").innerHTML=`<h3>Odhad ceny celej zostavy</h3><table class="t"><tbody>${cost.map(c=>`<tr><td><b>${c[0]}</b><br><span class="small muted">${esc(c[1])}</span></td><td class="n">${c[2]?eur(c[2]):"—"}</td></tr>`).join("")}
      <tr><td><b>Spolu</b></td><td class="n" style="color:var(--cyan);font-size:1.1rem">${eur(total)}</td></tr></tbody></table>
      <p class="small muted">Bez monitora, klávesnice, myši a operačného systému. Ceny sú orientačné – konkrétne modely nájdeš v <a href="hardver.html#databaza">databáze komponentov</a>.</p>`;

    history.replaceState(null,"",`?cpu=${s.cpu.id}&gpu=${s.gpu.id}&ram=${s.ram}&mem=${s.mem}`);
  }

  /* návrh podľa rozpočtu */
  $("suggest").onclick=()=>{
    const budget=+$("budget").value, goal=$("goal").value;
    const ram=goal==="video"?32:(budget>=1500?32:16);
    let best=null;
    for(const c of DB.cpu)for(const g of DB.gpu){
      const mem=c.mem==="DDR5"?"DDR5":"DDR4";
      const s={cpu:c,gpu:g,ram,mem};
      const total=costs(s).reduce((a,x)=>a+x[2],0);
      if(total>budget)continue;
      let score;
      if(goal==="video") score=workEval(s).V;
      else{const res=goal==="g1440"?1440:1080;score=avg(GAMES.map(x=>fps(x,s,res).v))}
      score-=total/budget*2; // pri rovnakom výkone vyhrá lacnejšia
      if(!best||score>best.score)best={c,g,mem,score,total};
    }
    if(!best){$("suggestOut").textContent="Za tento rozpočet sa nedá poskladať zostava so samostatnou grafikou. Skús aspoň 700 €.";return}
    $("cpu").value=best.c.id;$("gpu").value=best.g.id;$("ram").value=ram;syncMem();$("memtype").value=best.mem;
    $("suggestOut").innerHTML=`Návrh: <b>${best.c.name}</b> + <b>${best.g.name}</b> + ${ram} GB ${best.mem} ≈ <b>${eur(best.total)}</b>`;
    if(goal==="video")switchTab("work");else switchTab("games");
    update();
  };

  $("share").onclick=()=>copyText(location.href);

  syncMem();
  if(P.get("preset"))applyPreset(P.get("preset"));else update();
})();
