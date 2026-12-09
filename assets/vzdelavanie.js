(function(){
  const app=document.getElementById("app");
  const O=k=>UC_ODBORY.find(o=>o.key===k);
  const S=k=>UC_SUBJ[k];
  const countTopics=keys=>keys.reduce((n,k)=>n+S(k).cats.reduce((m,c)=>m+c.topics.length,0),0);
  const allSubj=Object.keys(UC_SUBJ);
  const total=countTopics(allSubj);

  /* ---------- pohľady ---------- */
  function viewHome(){
    app.innerHTML=`
    <section class="hero">
      <span class="pill">🎓 Vzdelávanie · pre stredné odborné školy</span>
      <h1 style="margin-top:.5em">Učivo na každú hodinu – <span class="grad-text">prehľadne a na jeden klik</span></h1>
      <p>Vyberte odbor, predmet a tému. Ku každej téme je pripravená karta hodiny s cieľom, kľúčovými pojmami, výkladom v bodoch, aktivitou pre triedu a otázkami na opakovanie. Kartu si môžete aj vytlačiť.</p>
      <div class="kpis" style="grid-template-columns:repeat(3,1fr)">
        <div class="kpi"><div class="v">${UC_ODBORY.length}</div><div class="l">študijné odbory</div></div>
        <div class="kpi"><div class="v">${allSubj.length}</div><div class="l">predmetov</div></div>
        <div class="kpi"><div class="v">${total}</div><div class="l">pripravených hodín</div></div>
      </div>
    </section>

    <h2>Vyberte odbor</h2>
    <div class="grid g3">${UC_ODBORY.map(o=>`
      <a class="card" href="#${o.vzd?"v/":""}${o.key}" style="border-top:3px solid ${o.color}">
        <div class="ico" style="font-size:2.4rem">${o.icon}</div>
        <span class="tag">${o.kod}</span>
        <h3 style="margin-top:6px">${o.name}</h3>
        <p class="muted small">${o.desc}</p>
        <p class="small" style="margin:0">${o.vzd?'<span class="tag ok">NOVÉ: ročníky 1.–4., učivo, prípravy a písomky A/B</span>':`<b>${o.subj.length}</b> predmetov · <b>${countTopics(o.subj)}</b> tém`}</p>
      </a>`).join("")}
    </div>

    <h2>Hľadať tému</h2>
    <input type="search" id="find" placeholder="Napr. CMR, súvaha, prvá pomoc, nutná obrana…">
    <div id="found" style="margin-top:10px"></div>

    <h2 id="ucitelia">Pre učiteľov</h2>
    <div class="note">🏫 Ako portál funguje, ochrana osobných údajov, súlad so ŠVP a návod na hodinu: <a href="skoly.html"><b>stránka Pre školy</b></a>.</div>
    <div class="grid g2">
      <div class="card"><div class="ico">🧭</div><h3>Ako s portálom pracovať</h3>
        <ol style="padding-left:1.2em;margin:.3em 0">
          <li>Kliknite na odbor a predmet.</li>
          <li>Vyberte tému z kategórie.</li>
          <li>Otvorí sa karta hodiny s návrhom časového plánu na 45 minút.</li>
          <li>Kartu premietnite na projektor alebo si ju vytlačte (🖨️).</li>
          <li>Každá téma má väzbu na ŠVP (predmet, ročník, výkonový štandard) a v režime <b>Pre učiteľa</b> – po zadaní prístupového kódu školy – prípravu na hodinu a písomku na tlač vo variantoch A/B s kľúčom.</li>
        </ol>
        <p class="small muted" style="margin:0">Funguje na počítači, tablete aj mobile, aj bez internetu po prvom otvorení. Nikto sa neregistruje a portál nezbiera osobné údaje. Režim učiteľa sa otvára prístupovým kódom školy.</p></div>
      <div class="card"><div class="ico">✅</div><h3>Odborná správnosť</h3>
        <p>Témy vychádzajú zo zoznamu predmetov školy a z platných predpisov. Ide o <b>podklad pre učiteľa</b>, nie o náhradu učebnice ani školského vzdelávacieho programu.</p>
        <p class="small muted" style="margin:0">Predpisy sa menia – pri zákonoch uvádzame číslo predpisu, aby sa dalo overiť aktuálne znenie na slov-lex.sk. Pripomienky a návrhy na doplnenie veľmi radi zapracujeme.</p></div>
    </div>

    <div class="card" style="margin-top:14px;border-left:3px solid var(--yellow)">
      <div class="ico">🤖</div>
      <h3>Zásady k umelej inteligencii</h3>
      <p><b>Písomky, maturita, seminárne práce a školské projekty sú práca žiaka.</b> Umelá inteligencia ich nenahrádza a portál ju na takéto účely neodporúča.</p>
      <p>Základom tohto portálu je odborné učivo – vedomosti a zručnosti, ktoré musí absolvent ovládať sám. Len odborník dokáže posúdiť, či je výsledok akéhokoľvek nástroja správny.</p>
      <p style="margin-bottom:0">AI sa objavuje iba v krátkej kapitole <b>„AI v praxi“</b>. Žiaci v nej zistia, s čím sa stretnú vo firmách (plánovanie trás, inteligentné kamery), aké má AI limity a prečo vždy rozhoduje človek.</p>
    </div>

    <p class="small muted" style="margin-top:16px">Predmety sú zostavené podľa zoznamu predmetov ${UC_SCHOOL.name}. Rozdelenie do ročníkov je orientačné a riadi sa učebným plánom školy. Neoficiálny materiál, ktorý pripravil absolvent školy (odbor Dopravná akadémia). Stav: ${UC_SCHOOL.updated}.</p>`;
    const f=document.getElementById("find"), out=document.getElementById("found");
    f.oninput=()=>{
      const q=f.value.trim().toLowerCase(); if(q.length<2){out.innerHTML="";return}
      const res=[];
      for(const sk of allSubj){const s=S(sk);s.cats.forEach((c,ci)=>c.topics.forEach((t,ti)=>{
        if((t.t+" "+t.pojmy.join(" ")+" "+t.vyklad.join(" ")).toLowerCase().includes(q))res.push({sk,ci,ti,s,t});
      })) }
      out.innerHTML=res.length?`<div class="plist">${res.slice(0,30).map(r=>`<button class="prod" data-open="${r.sk}|${r.ci}|${r.ti}"><div class="pi">${r.s.icon}</div><div><div class="pn">${esc(r.t.t)}</div><div class="ps">${esc(r.s.name)}</div></div></button>`).join("")}</div>`:`<p class="muted">Nič sa nenašlo.</p>`;
    };
  }

  function viewOdbor(o){
    const areas={};
    o.subj.forEach(k=>{const a=S(k).area;(areas[a]=areas[a]||[]).push(k)});
    app.innerHTML=`
    <section class="hero" style="padding-bottom:4px">
      <a href="#" class="small">← Všetky odbory</a>
      <div style="font-size:2.6rem;margin-top:8px">${o.icon}</div>
      <span class="tag">${o.kod}</span>
      <h1 style="margin-top:.3em">${o.name}</h1>
      <p>${o.desc}</p>
    </section>
    ${Object.entries(areas).map(([a,keys])=>`
      <h2>${UC_AREAS[a].icon} ${UC_AREAS[a].label}</h2>
      <div class="grid g3">${keys.map(k=>{const s=S(k);const n=s.cats.reduce((m,c)=>m+c.topics.length,0);return `
        <a class="card" href="#${o.key}/${k}">
          <div class="row" style="flex-wrap:nowrap"><div class="ico" style="margin:0;font-size:2rem">${s.icon}</div>
          <div><h3 style="margin:0">${s.name}</h3><span class="small muted">${s.kod} · ${s.roc}</span></div></div>
          <p class="muted small" style="margin:8px 0 6px">${s.desc}</p>
          <span class="tag ok">${n} tém</span>${s.cats.some(c=>c.name==="AI v praxi")?'<span class="tag">obsahuje kapitolu AI v praxi</span>':""}
        </a>`}).join("")}</div>`).join("")}`;
  }

  function viewSubject(o,sk){
    const s=S(sk);
    app.innerHTML=`
    <section class="hero" style="padding-bottom:4px">
      <a href="#${o.key}" class="small">← ${o.name}</a>
      <div class="row" style="margin-top:10px;flex-wrap:nowrap"><div style="font-size:2.6rem">${s.icon}</div>
        <div><h1 style="margin:0">${s.name}</h1><span class="muted small">${s.kod} · odporúčaný ${s.roc}</span></div></div>
      <p style="margin-top:10px">${s.desc}</p>
    </section>
    ${s.cats.map((c,ci)=>`
      <details class="acc" open><summary>${c.name==="AI v praxi"?"🤖":"📂"} ${c.name} <span class="tag" style="margin-left:6px">${c.topics.length}</span></summary>
        <div class="in"><div class="plist">${c.topics.map((t,ti)=>`
          <button class="prod" data-open="${sk}|${ci}|${ti}"><div class="pi" style="font-weight:800;font-size:1rem">${ti+1}</div>
          <div><div class="pn">${esc(t.t)}</div><div class="ps">${esc(t.ciel)}</div></div><div class="pp">›</div></button>`).join("")}
        </div></div></details>`).join("")}
    <p class="small muted">Tip: kartu hodiny si môžete vytlačiť ako prípravu na vyučovanie.</p>`;
  }

  function lessonHTML(sk,ci,ti){
    const s=S(sk), c=s.cats[ci], t=c.topics[ti];
    return `<div class="lesson">
      <div class="pill">${s.icon} ${esc(s.name)} · ${esc(c.name)}</div>
      <h2 style="margin-top:.5em">${esc(t.t)}</h2>
      <div class="note"><b>🎯 Cieľ hodiny:</b> ${esc(t.ciel)}</div>
      <h3>🔑 Kľúčové pojmy</h3><div>${t.pojmy.map(p=>`<span class="tag">${esc(p)}</span>`).join("")}</div>
      <h3 style="margin-top:14px">📖 Výklad</h3><ul>${t.vyklad.map(v=>`<li>${esc(v)}</li>`).join("")}</ul>
      <h3>🛠️ Aktivita pre triedu</h3><p>${esc(t.aktivita)}</p>
      <h3>❓ Otázky na opakovanie</h3>
      ${t.otazky.map((q,i)=>`<details class="acc"><summary>${i+1}. ${esc(q[0])}</summary><div class="in">✅ ${esc(q[1])}</div></details>`).join("")}
      <h3 style="margin-top:14px">⏱️ Návrh priebehu 45 minút</h3>
      <table class="t"><tbody>
        <tr><td>5 min</td><td>Motivácia – otázka alebo situácia z praxe</td></tr>
        <tr><td>15 min</td><td>Výklad a kľúčové pojmy</td></tr>
        <tr><td>15 min</td><td>Aktivita v skupinách alebo vo dvojiciach</td></tr>
        <tr><td>10 min</td><td>Otázky na opakovanie a zhrnutie</td></tr>
      </tbody></table>
      <p class="small muted">Podklad na overenie učiteľom podľa aktuálneho ŠkVP a predpisov.</p>
      <div class="row noprint" style="margin-top:12px">
        <button class="btn" onclick="window.print()">🖨️ Vytlačiť prípravu</button>
        <button class="btn ghost" id="openAll">Zobraziť všetky odpovede</button>
        ${ti+1<c.topics.length?`<button class="btn ghost" data-open="${sk}|${ci}|${ti+1}">Ďalšia téma ›</button>`:""}
      </div></div>`;
  }

  /* ---------- udalosti ---------- */
  document.addEventListener("click",e=>{
    const b=e.target.closest("[data-open]"); if(b){const [sk,ci,ti]=b.dataset.open.split("|");openModal(lessonHTML(sk,+ci,+ti));return}
    if(e.target.id==="openAll")document.querySelectorAll(".lesson details").forEach(d=>d.open=true);
  });

  function route(){
    if(window.closeModal)closeModal();
    if(location.hash.startsWith("#v/")&&window.VZD&&VZD.route){VZD.route();return}
    const [ok,sk]=location.hash.slice(1).split("/");
    const o=O(ok);
    if(o&&sk&&S(sk))viewSubject(o,sk); else if(o)viewOdbor(o); else viewHome();
    window.scrollTo(0,0);
  }
  window.addEventListener("hashchange",route);
  route();
})();
