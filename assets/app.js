/* lumaportal.sk – spoločné prvky (hlavička, navigácia, modal, pomocníci) */
/* Kontakt pre školy – zobrazí sa na stránke Pre školy a v pätičke */
window.LUMA_KONTAKT={email:"",meno:"Michal Erdélyi"};
(function(){
  const NAV=[
    {href:"index.html",     icon:"🏠", label:"Domov"},
    {href:"vzdelavanie.html",icon:"🎓", label:"Vzdelávanie"},
    {href:"profesie.html",  icon:"💼", label:"Profesie"},
    {href:"ai.html",        icon:"🤖", label:"AI"},
    {href:"video.html",     icon:"🎬", label:"Video"},
    {href:"hardver.html",   icon:"🧩", label:"Hardvér"},
    {href:"kalkulacka.html",icon:"⚡", label:"Kalkulačka"}
  ];
  const page=(location.pathname.split("/").pop()||"index.html");
  const links=cls=>NAV.map(n=>`<a href="${n.href}" class="${n.href===page?"on":""}"><span>${n.icon}</span>${cls?"":" "}${n.label}</a>`).join("");

  const top=document.createElement("header");
  top.className="top";
  top.innerHTML=`<div class="wrap"><a class="logo" href="index.html"><img src="assets/icon-192.png" alt=""><span>luma<b>portal</b>.sk</span></a>
    <nav class="topnav">${NAV.map(n=>`<a href="${n.href}" class="${n.href===page?"on":""}">${n.label}</a>`).join("")}</nav></div>`;
  document.body.prepend(top);

  const tab=document.createElement("nav");
  tab.className="tabbar";
  tab.innerHTML=links(true);
  document.body.append(tab);

  const foot=document.createElement("footer");
  foot.innerHTML=`<div class="wrap"><b>lumaportal.sk</b> – vzdelávací portál pre širokú verejnosť a najmä pre verejné školstvo.
  Pomáha učiteľom aj žiakom pri výučbe – vysvetľuje učivo jednoducho a zrozumiteľne a prináša moderné nástroje do škôl.
  <a href="index.html#o-portali">O portáli</a> · <a href="skoly.html">Pre školy</a>${window.LUMA_KONTAKT&&LUMA_KONTAKT.email?` · <a href="mailto:${LUMA_KONTAKT.email}">Kontakt</a>`:""}</div>`;
  document.body.append(foot);

  const t=document.createElement("div");t.className="toast";document.body.append(t);
  window.toast=msg=>{t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),1600)};
  window.copyText=txt=>{
    (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>toast("Skopírované ✓")).catch(()=>{
      const a=document.createElement("textarea");a.value=txt;document.body.append(a);a.select();document.execCommand("copy");a.remove();toast("Skopírované ✓");
    });
  };

  /* modal */
  const m=document.createElement("div");m.className="modal";m.innerHTML=`<div class="sheet" role="dialog"><button class="x" aria-label="Zavrieť">✕</button><div class="mc"></div></div>`;
  document.body.append(m);
  m.addEventListener("click",e=>{if(e.target===m||e.target.classList.contains("x"))closeModal()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
  window.openModal=html=>{m.querySelector(".mc").innerHTML=html;m.classList.add("open");m.querySelector(".sheet").scrollTop=0;document.body.style.overflow="hidden"};
  window.closeModal=()=>{m.classList.remove("open");document.body.style.overflow=""};

  window.eur=n=>n==null?"—":new Intl.NumberFormat("sk-SK").format(Math.round(n))+" €";
  window.esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

  /* produktová karta */
  window.findProduct=(cat,id)=>(DB[cat]||[]).find(p=>p.id===id);
  window.productHTML=(cat,p)=>{
    const c=CATEGORIES.find(x=>x.key===cat);
    const q=(p.brand+" "+p.name).replace(/\(.*?\)/g,"").trim();
    const lo=Math.round(p.price*0.93), hi=Math.round(p.price*1.12);
    const specs=specRows(cat,p).map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join("");
    const val=valueStars(cat,p);
    return `<div class="pill">${c.icon} ${c.label}</div>
      <h2 style="margin-top:.5em">${esc(p.brand)} ${esc(p.name)}</h2>
      ${p.status?`<span class="tag ${/dopred|bazár|staršia/.test(p.status)?"warn":"ok"}">${esc(p.status)}</span>`:""}
      <div class="kpis" style="grid-template-columns:1fr 1fr">
        <div class="kpi"><div class="l">Orientačná cena na SK trhu</div><div class="v">${eur(p.price)}</div><div class="small muted">bežne ${eur(lo)} – ${eur(hi)}</div></div>
        ${val?`<div class="kpi"><div class="l">Pomer cena / výkon</div><div class="v stars">${"★".repeat(val)}${"☆".repeat(5-val)}</div><div class="small muted">vypočítané z výkonu a ceny</div></div>`:`<div class="kpi"><div class="l">Značka</div><div class="v" style="font-size:1.1rem">${esc(p.brand)}</div></div>`}
      </div>
      <dl class="specs">${specs}</dl>
      <div class="pc"><div class="plus"><b>Plusy</b><ul>${p.pros.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
      <div class="minus"><b>Mínusy</b><ul>${p.cons.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div></div>
      <h3>Kde kúpiť na Slovensku</h3>
      <p class="small muted">Odkaz otvorí vyhľadávanie produktu v obchode – uvidíš aktuálnu cenu a dodanie.</p>
      ${SHOPS.map(s=>`<a class="shop" href="${s.url(q)}" target="_blank" rel="noopener"><span><b>${s.name}</b><br><small>${s.note||"&nbsp;"}</small></span><span>↗</span></a>`).join("")}
      ${(cat==="cpu"||cat==="gpu")?`<p style="margin-top:14px"><a class="btn" href="kalkulacka.html?${cat}=${p.id}">⚡ Vyskúšať v kalkulačke</a></p>`:""}`;
  };
  function specRows(cat,p){
    switch(cat){
      case"cpu":return[["Pätica",p.socket],["Pamäte",p.mem],["Jadrá / vlákna",p.cores+" / "+p.threads],["Integrovaná grafika",p.igpu?"áno":"nie"],["Spotreba (typ.)","~"+p.tdp+" W"],["Herný výkon",p.game+" % (R5 7600 = 100)"],["Pracovný výkon",p.multi+" %"]];
      case"gpu":return[["Výrobca čipu",p.brand],["VRAM",p.vram+" GB"],["Spotreba (typ.)","~"+p.tdp+" W"],["Herný výkon",p.score+" % (RTX 4060 = 100)"],["Edície na SK","ASUS, MSI, GIGABYTE, Palit, Gainward"+(p.brand==="AMD"?", Sapphire, XFX, ASRock":"")]];
      case"mobo":return[["Pätica",p.socket],["Čipset",p.chipset],["Pamäte",p.mem],["Formát",p.format]];
      case"ram":return[["Typ",p.type],["Kapacita",p.size+" GB"],["Rýchlosť",p.speed+" MHz"]];
      case"ssd":return[["Kapacita",p.capacity],["Rozhranie",p.pcie+" NVMe"],["Čítanie",p.read]];
      case"psu":return[["Výkon",p.watt+" W"],["Certifikácia",p.cert]];
      case"case":return[["Formát",p.format]];
      case"cooler":return[["Typ",p.type]];
      case"monitor":return[["Uhlopriečka",p.size],["Rozlíšenie",p.res],["Panel",p.panel],["Obnovovacia frekvencia",p.hz+" Hz"]];
      case"notebook":return[["Kategória",p.category],["Procesor",p.cpu],["Grafika",p.gpu],["RAM",p.ram],["Displej",p.display]];
    }
    return[];
  }
  function valueStars(cat,p){
    let r;
    if(cat==="gpu") r=(p.score/p.price)/0.4*5;                    // RTX 5060 ≈ 5 hviezd
    else if(cat==="cpu") r=((p.game*0.6+p.multi*0.4)/p.price)/0.8*5; // i5-12400F ≈ 5 hviezd
    else return 0;
    return Math.max(2,Math.min(5,Math.round(r)));
  }

  /* PWA service worker (offline) */
  if("serviceWorker" in navigator && location.protocol==="https:"){navigator.serviceWorker.register("sw.js").catch(()=>{})}
})();
