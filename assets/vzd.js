/* lumaportal.sk – Vzdelávanie 2.0
   Odbor → ročník → predmet → téma. Režim Učiteľ / Žiak, test so známkou, skúšanie pri tabuli, tlač.
   Výsledky testov sa ukladajú LEN v tomto zariadení (localStorage). */
(function(){
  const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},
            set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

  /* ---------- registre dát ---------- */
  const VZD=window.VZD=window.VZD||{};
  VZD.odbory=VZD.odbory||{};      // key → {plan:{1:[subj...]}, osnova:{"1|dos":[...]}}
  VZD.topics=VZD.topics||{};      // id → topic
  VZD.lists=VZD.lists||{};        // "da|1|dos" → [id...]
  VZD.loaded=VZD.loaded||{};
  VZD.add=function(odbor,roc,subj,arr){
    const key=odbor+"|"+roc+"|"+subj; VZD.lists[key]=VZD.lists[key]||[];
    arr.forEach((t,i)=>{
      t.odbor=odbor;t.roc=roc;t.subj=subj;
      t.id=t.id||(odbor+roc+"-"+subj+"-"+(VZD.lists[key].length+1));
      VZD.topics[t.id]=t; VZD.lists[key].push(t.id);
    });
  };
  /* zdieľané témy: odbor s "dep" (napr. ped → da) najprv načíta ročník odboru, z ktorého preberá spoločné predmety */
  VZD.clone=function(odbor,roc,subj,ids){
    VZD.add(odbor,roc,subj,ids.map(id=>{const t=VZD.topics[id];if(!t)return null;const c=Object.assign({},t);["id","odbor","roc","subj"].forEach(k=>delete c[k]);c.src=id;return c}).filter(Boolean));
  };
  function loadYear(o,r){
    const k=o+r; if(VZD.loaded[k])return VZD.loaded[k];
    const dep=(VZD.odbory[o]||{}).dep;
    if(dep)return VZD.loaded[k]=loadYear(dep,r).then(()=>loadFile(o,r,k)).catch(e=>{delete VZD.loaded[k];throw e});
    return VZD.loaded[k]=loadFile(o,r,k);
  }
  function loadFile(o,r,k){
    return new Promise((res,rej)=>{
      const s=document.createElement("script"); s.src="data/vzd/"+o+"-"+r+".js?v="+(VZD.ver||1);
      s.onload=()=>res(); s.onerror=()=>{delete VZD.loaded[k];rej(new Error("Nepodarilo sa načítať "+s.src))};
      document.head.append(s);
    });
  }
  const loadAll=o=>Promise.all([1,2,3,4].map(r=>loadYear(o,r)));
  const SUBJ=k=>(window.UC_SUBJ&&UC_SUBJ[k])||{name:k,icon:"📘",kod:k.toUpperCase()};
  const ODB=k=>(window.UC_ODBORY||[]).find(o=>o.key===k);

  /* ---------- nastavenia ---------- */
  const DEF_SCALE=[90,75,50,30];   // % pre 1, 2, 3, 4 – menej = 5
  const scale=()=>{const s=LS.get("vzd_scale",DEF_SCALE);return Array.isArray(s)&&s.length===4?s:DEF_SCALE};
  const grade=p=>{const s=scale();for(let i=0;i<4;i++)if(p>=s[i])return i+1;return 5};
  const GR=["","výborný","chválitebný","dobrý","dostatočný","nedostatočný"];
  let mode=LS.get("vzd_mode","ziak");
  /* Režim učiteľa – prístupový kód školy (Michal ho dáva škole). Uložený je len odtlačok SHA-256, nie samotný kód.
     Online testy pre žiakov sú zatiaľ vypnuté – portál slúži učiteľom (učivo, príprava, písomky A/B, skúšanie pri tabuli). */
  const TEACH_MS=30*24*3600e3;
  const TEACH_HASH="f3b10d0b15464118f55c721a4189ffd41d3f26221de50cd1053be2ff462b5e4b";
  const ZIACI_TESTY=false;   // zapnúť až po dohode so školou a so serverovým prihlásením
  async function sha(t){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
  if(mode==="ucitel"&&!(LS.get("vzd_ok",null)===TEACH_HASH&&Date.now()<LS.get("vzd_teach_until",0))){mode="ziak";LS.set("vzd_mode",mode)}
  function setMode(m){mode=m;LS.set("vzd_mode",m);VZD.route()}
  function logout(){LS.set("vzd_ok",null);LS.set("vzd_teach_until",0);setMode("ziak");toast&&toast("Odhlásené z režimu učiteľa")}
  function codeDialog(){
    openModal(`<h2 style="margin-top:0">🔒 Režim pre učiteľa</h2>
      <p class="small muted">Zadajte prístupový kód školy. Režim učiteľa obsahuje prípravy na hodinu, písomky A/B s kľúčom a skúšanie pri tabuli. Kód neprezrádzajte žiakom.</p>
      <form id="pinF"><label class="small">Prístupový kód</label><input class="vz-in" id="pin1" type="password" inputmode="numeric" pattern="[0-9]*" autocomplete="off" maxlength="12">
      <label class="small"><input type="checkbox" id="pinR" checked> zapamätať na tomto zariadení 30 dní</label>
      <p id="pinE" class="small" style="color:var(--red);min-height:1.2em;margin:6px 0"></p>
      <button class="btn" type="submit">Prihlásiť</button></form>
      <p class="small muted" style="margin-top:12px">Kód ste nedostali? Požiadajte o neho autora portálu – kontakt je na stránke <a href="skoly.html">Pre školy</a>.</p>`);
    const f=document.getElementById("pinF"),e1=document.getElementById("pin1"),err=document.getElementById("pinE");setTimeout(()=>e1.focus(),50);
    f.onsubmit=async ev=>{ev.preventDefault();const a=e1.value.trim();
      let h="";try{h=await sha("lumaportal-skola|"+a)}catch(x){err.textContent="Prehliadač nepodporuje overenie kódu – otvorte stránku cez https.";return}
      if(h===TEACH_HASH){LS.set("vzd_ok",h);LS.set("vzd_teach_until",Date.now()+(document.getElementById("pinR").checked?TEACH_MS:8*3600e3));closeModal();setMode("ucitel")}
      else{err.textContent="Nesprávny kód.";e1.value="";e1.focus()}};
  }

  /* ---------- pomocníci ---------- */
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const para=t=>String(t||"").split(/\n\s*\n/).map(p=>`<p>${fmt(p)}</p>`).join("");
  const fmt=t=>esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/\n/g,"<br>");
  function code(str){let h=2166136261;for(const c of str){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return (h>>>0).toString(36).toUpperCase().padStart(6,"0").slice(-6)}
  const today=()=>new Date().toLocaleString("sk-SK",{day:"numeric",month:"numeric",year:"numeric",hour:"2-digit",minute:"2-digit"});
  const tags=t=>(t.z==="m"?`<span class="bdg m">🎓 pravdepodobne maturitná</span>`:"")+(t.z==="d"||t.z==="m"?`<span class="bdg d">⭐ dôležitá</span>`:"");
  function printNow(){document.body.classList.add("vp");setTimeout(()=>{window.print();setTimeout(()=>document.body.classList.remove("vp"),400)},50)}
  window.addEventListener("afterprint",()=>document.body.classList.remove("vp","vps"));

  /* ---------- SVG schémy (vlastné, generované z dát) ---------- */
  function wrap(txt,n){const w=String(txt).split(" ");const L=[];let c="";w.forEach(x=>{if((c+" "+x).trim().length>n&&c){L.push(c);c=x}else c=(c+" "+x).trim()});if(c)L.push(c);return L}
  function tbox(x,y,w,h,txt,fill,n,fs){
    const L=wrap(txt,n||Math.max(8,Math.floor(w/((fs||13)*0.56))));const lh=(fs||13)*1.25;const y0=y+h/2-(L.length-1)*lh/2;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill||"#1a2256"}" stroke="#22d3ee" stroke-width="1.5"/>`+
      L.map((l,i)=>`<text x="${x+w/2}" y="${y0+i*lh}" fill="#e8ecff" font-size="${fs||13}" text-anchor="middle" dominant-baseline="middle" font-family="system-ui,sans-serif">${esc(l)}</text>`).join("");
  }
  const ARW=`<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#22d3ee"/></marker></defs>`;
  function svg(s){
    if(!s)return "";
    let w=640,h,b="";
    if(s.typ==="tok"){            // postup krokov
      const k=s.k, bw=520, bh=48, gap=22; h=k.length*(bh+gap)+10;
      k.forEach((t,i)=>{const y=6+i*(bh+gap);b+=tbox(60,y,bw,bh,(i+1)+". "+t,i%2?"#141b44":"#1a2256",60);
        if(i<k.length-1)b+=`<line x1="320" y1="${y+bh}" x2="320" y2="${y+bh+gap-2}" stroke="#22d3ee" stroke-width="2" marker-end="url(#ah)"/>`});
    }else if(s.typ==="strom"){    // koreň a vetvy
      const d=s.d, n=d.length, cw=Math.min(190,(w-20)/n-10), maxSub=Math.max(0,...d.map(x=>(x[1]||[]).length));
      h=150+maxSub*40;
      b+=tbox(w/2-130,8,260,46,s.root,"#312e81",40,15);
      d.forEach((x,i)=>{const cx=10+i*((w-20)/n)+((w-20)/n-cw)/2;
        b+=`<path d="M${w/2},54 C${w/2},80 ${cx+cw/2},70 ${cx+cw/2},92" fill="none" stroke="#22d3ee" stroke-width="1.6" marker-end="url(#ah)"/>`;
        b+=tbox(cx,94,cw,44,x[0],"#1a2256",22,12.5);
        (x[1]||[]).forEach((y,j)=>{b+=tbox(cx+6,146+j*40,cw-12,34,y,"#10163a",24,11.5)});
      });
    }else if(s.typ==="kruh"){     // cyklus
      const k=s.k,n=k.length,R=165,cx=w/2,cy=205; h=415;
      b+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#263068" stroke-width="2" stroke-dasharray="6 6"/>`;
      if(s.stred)b+=tbox(cx-68,cy-30,136,60,s.stred,"#312e81",17,12.5);
      k.forEach((t,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;const x=cx+R*Math.cos(a),y=cy+R*Math.sin(a);
        const a2=a+Math.PI/n;b+=`<path d="M${cx+(R)*Math.cos(a2-0.12)},${cy+R*Math.sin(a2-0.12)} A${R},${R} 0 0 1 ${cx+R*Math.cos(a2+0.12)},${cy+R*Math.sin(a2+0.12)}" fill="none" stroke="#22d3ee" stroke-width="3" marker-end="url(#ah)"/>`;
        b+=tbox(x-75,y-24,150,48,t,"#1a2256",20,12)});
    }else if(s.typ==="vrstvy"){   // pyramída / vrstvy (zhora nadol)
      const k=s.k,bh=46; h=k.length*(bh+8)+10;
      k.forEach((t,i)=>{const ww=260+i*(320/Math.max(1,k.length-1));b+=tbox(w/2-ww/2,6+i*(bh+8),ww,bh,t,i%2?"#141b44":"#1a2256",Math.floor(ww/8))});
    }else if(s.typ==="porov"){    // porovnanie 2 stĺpcov
      const r=s.r,rh=44; h=60+r.length*(rh+6);
      b+=tbox(20,6,290,44,s.h[0],"#312e81",34,14)+tbox(330,6,290,44,s.h[1],"#4a1d63",34,14);
      r.forEach((x,i)=>{const y=58+i*(rh+6);b+=tbox(20,y,290,rh,x[0],"#141b44",40,12)+tbox(330,y,290,rh,x[1],"#141b44",40,12)});
    }else return "";
    return `<figure class="vz-svg"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(s.n||"Schéma")}">${ARW}${b}</svg><figcaption>Schéma: ${esc(s.n||"")}<span class="vz-swipe"> · potiahni do strany ↔</span></figcaption></figure>`;
  }
  VZD.svg=svg;

  /* ---------- zdroje ---------- */
  function srcHTML(t){
    const L=(t.zdr||[]).map(([k,pozn])=>{const z=(window.VZD_ZDROJE||{})[k];if(!z)return "";return `<a class="vz-src" href="${esc(z.url)}" target="_blank" rel="noopener"><b>${esc(z.n)}</b> ↗<small>${esc(z.kto)}</small><span class="small">${fmt(pozn||z.pozn||"")}</span></a>`}).join("");
    return `<p class="muted small">Odkazy vedú na oficiálne a odborné stránky (zákony v aktuálnom znení, ministerstvá, inštitúcie). Obrázky a schémy si pozri priamo tam – na portáli používame iba vlastné schémy.</p>${L||'<p class="muted">Zdroje pripravujeme.</p>'}`;
  }

  /* ---------- väzba na ŠVP ---------- */
  function svpData(t){
    const S=window.VZD_SVP||{odbor:{},subj:{}},o=ODB(t.odbor)||{},s=SUBJ(t.subj),sv=(S.subj||{})[t.subj]||{},so=(S.odbor||{})[t.odbor]||{},x=t.svp||{};
    const z=(window.VZD_ZDROJE||{})[so.zdroj]||null,hod=((VZD.odbory[t.odbor]||{}).hod||{})[t.roc+"|"+t.subj];
    let vs=String(x.vs||t.ciel||"").trim().replace(/\.$/,"");
    if(/^\p{Lu}\p{Ll}/u.test(vs))vs=vs.charAt(0).toLowerCase()+vs.slice(1);
    const vsL=vs?vs.split(/,\s+(?=\p{Ll}+ť[\s,])|\s+a\s+(?=\p{Ll}+ť\s)/u).filter(Boolean):[];
    return {odbor:((o.kod||"")+" "+(o.name||"")).trim(),dok:so.dok||"Štátny vzdelávací program",url:z&&z.url,
      obl:x.obl||sv.obl||"Odborné vzdelávanie – teoretické vzdelávanie",zam:sv.zam||"",predmet:s.name,kod:s.kod,roc:t.roc,hod,
      celok:t.celok||"",h:t.h,vsL,os:x.os||(t.pojmy||[]).map(p=>p[0]).join(", "),mat:t.z==="m"};
  }
  function svpTable(t,cls){
    const d=svpData(t);
    return `<table class="${cls||"t vz-svpt"}"><tbody>
      <tr><th>Dokument</th><td>${esc(d.dok)} · odbor ${esc(d.odbor)}${d.url&&!cls?` · <a href="${esc(d.url)}" target="_blank" rel="noopener">ŠIOV ↗</a>`:""}</td></tr>
      <tr><th>Vzdelávacia oblasť</th><td>${esc(d.obl)}${d.zam?` <span class="muted">(${esc(d.zam)})</span>`:""}</td></tr>
      <tr><th>Predmet</th><td><b>${esc(d.predmet)}</b> (${esc(d.kod)}) – podľa ŠkVP</td></tr>
      <tr><th>Ročník</th><td>${d.roc}. ročník${d.hod?` · ${d.hod} h týždenne`:""}${d.celok?` · celok: ${esc(d.celok)}`:""}${d.h?` · téma: ${d.h} h`:""}</td></tr>
      <tr><th>Výkonový štandard</th><td>Žiak vie:<ul>${d.vsL.map(v=>`<li>${esc(v)}</li>`).join("")}</ul></td></tr>
      ${d.os?`<tr><th>Obsahový štandard</th><td>${esc(d.os)}</td></tr>`:""}
      ${d.mat?`<tr><th>Maturita</th><td>Označená ako pravdepodobne maturitná – overte podľa maturitných zadaní vašej školy.</td></tr>`:""}
    </tbody></table>`;
  }
  function svpHTML(t,open){
    const d=svpData(t);
    return `<details class="vz-svp"${open?" open":""}><summary>📚 Väzba na ŠVP <span class="muted small">· ${esc(d.kod)} · ${d.roc}. ročník · ${d.vsL.length} ${d.vsL.length==1?"výstup":d.vsL.length<5?"výstupy":"výstupov"}</span></summary>
      <div class="in">${svpTable(t)}<p class="small muted" style="margin:.5em 0 0">Výkonový štandard témy je sformulovaný z cieľa témy v súlade so štruktúrou ŠVP (výkonový + obsahový štandard). Predmety, rozdelenie do ročníkov a hodinové dotácie určuje ŠkVP vašej školy – overte ich v tematickom výchovno-vzdelávacom pláne.</p></div></details>`;
  }

  /* ---------- čistá tlač (A4) ---------- */
  function printSheet(html){
    let d=document.getElementById("vzPrint");
    if(!d){d=document.createElement("div");d.id="vzPrint";document.body.append(d)}
    d.innerHTML=html;document.body.classList.add("vps");
    setTimeout(()=>window.print(),80);
  }
  const planOf=t=>t.plan||[[5,"Motivácia: "+(t.mot||"otázka z praxe – čo o téme žiaci vedia?")],[20,"Výklad: "+(t.ziak||[]).map(x=>x[0]).join(" → ")],[12,"Aktivita: "+((t.akt||[])[0]||"práca vo dvojiciach")],[8,"Overenie: 4–5 otázok z testu ústne alebo krátky test na mobile (záložka Test), zhrnutie, domáca úloha"]];
  function psHead(t,label){
    const o=ODB(t.odbor)||{},s=SUBJ(t.subj);
    return `<div class="ps-head"><span>lumaportal.sk · ${esc((o.kod||"")+" "+(o.name||""))}</span><span>${esc(label)}</span></div>
      <div class="ps-sub">${esc(s.name)} (${esc(s.kod)}) · ${t.roc}. ročník${t.celok?" · "+esc(t.celok):""}${t.h?" · "+t.h+" h":""}</div>`;
  }
  function cardSheet(t,teacher){
    const sec=(t.ziak||[]).map(x=>`<h3>${esc(x[0])}</h3>${para(x[1])}`).join("");
    const gl=(t.pojmy||[]).length?`<h2>Kľúčové pojmy</h2><dl class="ps-gl">${t.pojmy.map(p=>`<dt>${esc(p[0])}</dt><dd>${fmt(p[1])}</dd>`).join("")}</dl>`:"";
    if(teacher)return `<section class="ps-page">${psHead(t,"Karta hodiny – pre učiteľa")}
      <h1>${esc(t.t)}</h1>
      <h2>Väzba na ŠVP</h2>${svpTable(t,"ps-t ps-svp")}
      <h2>Ciele hodiny</h2><p>${fmt(t.ciel||"")}</p>
      <h2>Plán hodiny (45 min)</h2><table class="ps-t"><tbody>${planOf(t).map(p=>`<tr><th>${p[0]} min</th><td>${fmt(p[1])}</td></tr>`).join("")}</tbody></table>
      ${t.vyklad?`<h2>Poznámky k výkladu</h2>${para(t.vyklad)}`:""}
      <h2>Učivo</h2>${sec}${t.schema?svg(t.schema):""}
      ${t.pr?`<div class="ps-box"><b>Riešený príklad</b>${para(t.pr)}</div>`:""}
      ${t.pozor?`<div class="ps-box"><b>Častá chyba:</b> ${fmt(t.pozor)}</div>`:""}
      ${gl}
      ${(t.akt||[]).length?`<h2>Aktivity</h2><ul>${t.akt.map(a=>`<li>${fmt(a)}</li>`).join("")}</ul>`:""}
      ${t.du?`<h2>Domáca úloha</h2><p>${fmt(t.du)}</p>`:""}
      <p class="ps-foot">Podklad pre učiteľa – overte podľa ŠkVP a aktuálneho znenia predpisov (slov-lex.sk). Vytlačené ${today()}.</p></section>`;
    return `<section class="ps-page">${psHead(t,"Učivo")}
      <h1>${esc(t.t)}</h1>
      ${t.ciel?`<div class="ps-box"><b>Po tejto téme budeš vedieť:</b> ${fmt(t.ciel)}</div>`:""}
      ${sec}${t.schema?svg(t.schema):""}
      ${t.pr?`<div class="ps-box"><b>Príklad z praxe</b>${para(t.pr)}</div>`:""}
      ${t.pozor?`<div class="ps-box"><b>Pozor, častá chyba:</b> ${fmt(t.pozor)}</div>`:""}
      ${gl}
      ${t.zhrn?`<h2>Zhrnutie</h2><ul>${t.zhrn.map(x=>`<li>${fmt(x)}</li>`).join("")}</ul>`:""}
      <p class="ps-foot">Učebný text na opakovanie, nenahrádza výklad učiteľa ani učebnicu.</p></section>`;
  }

  /* ---------- písomka vo variantoch A/B ---------- */
  function rng(seed){let a=2166136261;for(const c of seed){a^=c.charCodeAt(0);a=Math.imul(a,16777619)}
    return()=>{a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
  const sShuffle=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const serie=id=>(LS.get("vzd_serie",{})[id])||1;
  function variant(t,V){
    const r=rng(t.id+"|"+V+"|"+serie(t.id));
    return sShuffle(t.test||[],r).map(q=>{const opts=sShuffle([q[1],q[2],q[3],q[4]].filter(x=>x!=null&&x!==""),r);return {q:q[0],opts,ok:opts.indexOf(q[1])}});
  }
  const L="abcd";
  function pointScale(n){const s=scale();return [1,2,3,4].map(g=>`${g}: ${Math.ceil(n*s[g-1]/100)}–${g===1?n:Math.ceil(n*s[g-2]/100)-1} b.`).join(" · ")+` · 5: menej ako ${Math.ceil(n*s[3]/100)} b.`}
  function testSheet(t,V){
    const Q=variant(t,V),o=ODB(t.odbor)||{},s=SUBJ(t.subj);
    return `<section class="ps-page ps-test">
      <div class="ps-head"><span>lumaportal.sk · ${esc(o.kod||"")} · ${esc(s.name)} · ${t.roc}. ročník</span><span>Séria ${serie(t.id)}</span></div>
      <div class="ps-trow"><div><div class="ps-sub">Písomná previerka</div><h1>${esc(t.t)}</h1></div><div class="ps-var">${V}</div></div>
      <table class="ps-who"><tbody><tr><td>Meno a priezvisko:</td><td style="width:30%">Trieda:</td></tr>
        <tr><td>Dátum:</td><td>Body: ______ / ${Q.length} &nbsp; Známka: ____</td></tr></tbody></table>
      <p class="ps-ins">Pri každej otázke zakrúžkuj <b>jednu</b> správnu odpoveď. Za každú správnu odpoveď získaš 1 bod.</p>
      <ol class="ps-q">${Q.map(q=>`<li><div class="qt">${esc(q.q)}</div><ol class="ps-o">${q.opts.map((x,j)=>`<li><span class="lt">${L[j]})</span> ${esc(x)}</li>`).join("")}</ol></li>`).join("")}</ol>
      <p class="ps-foot">Hodnotenie – ${pointScale(Q.length)}</p></section>`;
  }
  function keyRows(t){const A=variant(t,"A"),B=variant(t,"B");return A.map((q,i)=>[i+1,L[q.ok],L[B[i].ok]])}
  function keySheet(t){
    const A=variant(t,"A"),B=variant(t,"B");
    const list=(Q,V)=>`<h2>Variant ${V} – správne odpovede</h2><ol class="ps-kl">${Q.map(q=>`<li>${esc(q.q)} → <b>${L[q.ok]}) ${esc(q.opts[q.ok])}</b></li>`).join("")}</ol>`;
    return `<section class="ps-page">${psHead(t,"KĽÚČ – len pre učiteľa")}
      <h1>${esc(t.t)}</h1><p class="ps-sub">Kľúč k písomke · séria ${serie(t.id)} · ${A.length} otázok · 1 bod za otázku</p>
      <table class="ps-t ps-key"><thead><tr><th>Otázka</th>${A.map((_,i)=>`<th>${i+1}</th>`).join("")}</tr></thead><tbody>
        <tr><th>Variant A</th>${A.map(q=>`<td>${L[q.ok]}</td>`).join("")}</tr>
        <tr><th>Variant B</th>${B.map(q=>`<td>${L[q.ok]}</td>`).join("")}</tr></tbody></table>
      <p><b>Hodnotenie:</b> ${pointScale(A.length)}</p>
      ${list(A,"A")}${list(B,"B")}
      <p class="ps-foot">Kľúč platí len pre písomky so sériou ${serie(t.id)}. Vytlačené ${today()}.</p></section>`;
  }
  function teacherTestPanel(t){
    const n=(t.test||[]).length,K=keyRows(t);
    return `<div class="vz-box go noprint"><h4>📄 Písomka na tlač – varianty A a B</h4>
      <p class="small" style="margin:.2em 0 .6em">Oba varianty majú tých istých ${n} otázok v inom poradí a s inak zoradenými odpoveďami, takže susedia v lavici neodpíšu. Na písomke je číslo série – kľúč k nej je len v režime učiteľa. Pre ďalšiu triedu si vygenerujte novú sériu.</p>
      <div class="row"><button class="btn sm" data-psheet="A">🖨️ Variant A</button><button class="btn sm" data-psheet="B">🖨️ Variant B</button>
      <button class="btn ghost sm" data-psheet="AB">🖨️ A + B</button><button class="btn ghost sm" data-psheet="kluc">🔐 Kľúč</button>
      <button class="btn ghost sm" data-newserie>🔁 Nová séria (teraz ${serie(t.id)})</button></div>
      <details class="acc" style="margin-top:10px"><summary>🔐 Kľúč na obrazovke – séria ${serie(t.id)}</summary><div class="in"><div class="tablewrap">
        <table class="t vz-keyt"><thead><tr><th>Otázka</th><th>A</th><th>B</th></tr></thead><tbody>${K.map(r=>`<tr><td>${r[0]}</td><td><b>${r[1]}</b></td><td><b>${r[2]}</b></td></tr>`).join("")}</tbody></table></div>
        <p class="small muted">Hodnotenie: ${pointScale(n)}</p></div></details></div>
      ${ZIACI_TESTY?'<h3>📱 Online test na mobile</h3><div id="vzOnline"></div>':""}`;
  }
  let curTopic=null;
  function sheetFor(t,k){
    const T=mode==="ucitel";
    if(k==="karta")return cardSheet(t,T);
    if(!T)return k==="ucivo"?cardSheet(t,false):"";
    if(k==="A"||k==="B")return testSheet(t,k);
    if(k==="AB")return testSheet(t,"A")+testSheet(t,"B");
    if(k==="kluc")return keySheet(t);
    return cardSheet(t,false);
  }

  const lockedHTML=()=>`<div class="vz-box wa"><h4>🔒 Len pre učiteľa</h4>Písomky, kľúče a skúšanie sú v režime <b>Pre učiteľa</b> (prístupový kód školy). Online testy pre žiakov zatiaľ nie sú spustené.</div>`;

  /* ---------- hlavný layout ---------- */
  const app=document.getElementById("app");
  function shell(inner){
    app.innerHTML=`<div class="vz-mode noprint" role="tablist" aria-label="Režim">
      <button data-mode="ucitel" class="${mode==="ucitel"?"on":""}">👨‍🏫 Pre učiteľa</button>
      <button data-mode="ziak" class="${mode==="ziak"?"on":""}">📖 Učivo</button></div>${inner}`;
  }
  const crumb=a=>`<nav class="vz-crumb noprint"><a href="#">Vzdelávanie</a>${a.map(x=>` › ${x[1]?`<a href="${x[1]}">${esc(x[0])}</a>`:`<span>${esc(x[0])}</span>`}`).join("")}</nav>`;

  /* odbor: výber ročníka */
  function viewOdbor(ok){
    const o=ODB(ok),P=VZD.odbory[ok];
    shell(`${crumb([[o.kod+" "+o.name]])}
      <section class="hero" style="padding-bottom:6px"><div style="font-size:2.4rem">${o.icon}</div><span class="tag">${o.kod}</span>
      <h1 style="margin-top:.3em">${esc(o.name)}</h1><p>${esc(o.desc)}</p></section>
      <h2>Vyber ročník</h2>
      <div class="vz-years">${[1,2,3,4].map(r=>`<a class="vz-year" href="#v/${ok}/${r}"><b>${r}.</b>ročník<br><small class="muted">${P.plan[r].length} predmetov</small></a>`).join("")}</div>
      <h2>Hľadať tému</h2><input class="vz-in" type="search" id="vzFind" placeholder="${esc(P.hint||"Napr. tachograf, CMR, súvaha, kalkulácia…")}">
      <div id="vzFound"></div>
      ${mode==="ucitel"?`<h2>Pre učiteľa</h2><div class="grid g2">
        <a class="card" href="#v/vysledky"><div class="ico">📊</div><h3>Výsledky skúšania pri tabuli</h3><p class="muted small">Prehľad, tlač a export do CSV. Údaje zostávajú v tomto zariadení, neposielajú sa na žiadny server.</p></a>
        <a class="card" href="#v/nastavenia"><div class="ico">⚙️</div><h3>Klasifikačná stupnica</h3><p class="muted small">Aktuálne: 1 od ${scale()[0]} %, 2 od ${scale()[1]} %, 3 od ${scale()[2]} %, 4 od ${scale()[3]} %.</p></a></div>`:""}
      <div class="note" style="margin-top:16px">ℹ️ ${esc(P.pozn||"Rozdelenie tém do ročníkov vychádza zo štátneho vzdelávacieho programu pre skupinu odborov 37 Doprava. Školský vzdelávací program sa môže líšiť – učiteľ ho prispôsobí podľa tematického plánu.")}</div>`);
    const f=document.getElementById("vzFind"),out=document.getElementById("vzFound");
    f.oninput=()=>{const q=f.value.trim().toLowerCase();if(q.length<2){out.innerHTML="";return}
      out.innerHTML='<p class="muted small">Hľadám…</p>';
      loadAll(ok).then(()=>{if(f.value.trim().toLowerCase()!==q)return;
        const res=Object.values(VZD.topics).filter(t=>t.odbor===ok&&JSON.stringify([t.t,t.ziak,t.pojmy,t.celok]).toLowerCase().includes(q)).slice(0,25);
        out.innerHTML=res.length?`<div class="vz-tl">${res.map(t=>topicLink(t,SUBJ(t.subj).icon,`${t.roc}. ročník · ${SUBJ(t.subj).name}`)).join("")}</div>`:'<p class="muted">Nič sa nenašlo.</p>'}).catch(errBox);
    };
  }
  const topicLink=(t,n,sub)=>`<a class="vz-t" href="#v/t/${t.id}"><span class="n">${n}</span><span class="tx">${esc(t.t)}<small>${esc(sub||t.celok||"")}</small><span>${tags(t)}</span></span><span class="muted">›</span></a>`;

  /* ročník: predmety a ich osnova */
  function viewYear(ok,r){
    const o=ODB(ok),P=VZD.odbory[ok];
    shell(`${crumb([[o.kod+" "+o.name,"#v/"+ok],[r+". ročník"]])}
      <div class="vz-ytabs">${[1,2,3,4].map(x=>`<a href="#v/${ok}/${x}" class="${x==r?"on":""}">${x}. ročník</a>`).join("")}</div>
      <h1 style="font-size:1.6rem">${r}. ročník – čo sa preberá</h1>
      <p class="muted small">Klikni na predmet. Témy s 📄 majú spracované učivo, test aj zdroje. Ostatné body osnovy sú prehľad učiva ročníka.</p>
      ${P.plan[r].map(sk=>{const s=SUBJ(sk),ids=VZD.lists[ok+"|"+r+"|"+sk]||[],osn=P.osnova[r+"|"+sk]||[],hod=(P.hod||{})[r+"|"+sk];
        const done=ids.map(id=>VZD.topics[id]);
        const rest=osn.filter(x=>!done.some(t=>t.t===x));
        return `<details class="vz-subj" id="p-${sk}"><summary><span class="ic">${s.icon}</span><span><span class="nm">${esc(s.name)}</span><br><span class="mt">${s.kod}${hod?" · "+hod+" h týždenne":""}${(window.VZD_SVP&&VZD_SVP.subj[sk])?" · ŠVP: "+esc(VZD_SVP.subj[sk].zam):""} · ${done.length} spracovaných tém · ${done.filter(t=>t.z==="m").length} maturitných</span></span></summary>
          <div class="in"><div class="vz-tl">${done.map((t,i)=>topicLink(t,"📄",t.celok)).join("")}</div>
          ${rest.length?`<p class="small muted" style="margin:12px 0 4px"><b>Ďalšie učivo ročníka (osnova):</b></p><ul class="vz-osn small">${rest.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}</div></details>`}).join("")}`);
    const h=sessionStorage.getItem("vzd_open");if(h){const d=document.getElementById("p-"+h);if(d){d.open=true;d.scrollIntoView({block:"start"})}sessionStorage.removeItem("vzd_open")}
  }

  /* téma */
  function viewTopic(id,tab){
    const t=VZD.topics[id]; if(!t){shell('<p>Téma sa nenašla.</p><a href="#">Späť</a>');return}
    const o=ODB(t.odbor),s=SUBJ(t.subj),list=VZD.lists[t.odbor+"|"+t.roc+"|"+t.subj],ix=list.indexOf(id);
    tab=tab||"ucivo";curTopic=t;
    const T=[["ucivo",mode==="ucitel"?"📋 Príprava na hodinu":"📖 Učivo"],["test",mode==="ucitel"?"📝 Písomka A/B":"📝 Test"],["zdroje","🔗 Zdroje"]];
    if(mode!=="ucitel"&&!ZIACI_TESTY)T.splice(1,1);
    if(mode==="ucitel")T.splice(2,0,["tabula","🧑‍🏫 Pri tabuli"]);
    shell(`${crumb([[o.kod,"#v/"+t.odbor],[t.roc+". ročník","#v/"+t.odbor+"/"+t.roc],[s.name,"#v/"+t.odbor+"/"+t.roc+"/"+t.subj]])}
      <div class="vz-printhead">lumaportal.sk · ${esc(o.kod+" "+o.name)} · ${t.roc}. ročník · ${esc(s.name)}</div>
      <div class="pill">${s.icon} ${esc(s.name)} · ${t.roc}. ročník${t.celok?" · "+esc(t.celok):""}</div>
      <h1 style="font-size:clamp(1.45rem,5vw,2.1rem);margin:.45em 0 .2em">${esc(t.t)}</h1><div>${tags(t)}${t.h?`<span class="bdg p">⏱️ ${t.h} ${t.h==1?"hodina":"hodiny"}</span>`:""}</div>
      <nav class="vz-tabs noprint">${T.map(x=>`<a href="#v/t/${id}/${x[0]}" class="${tab===x[0]?"on":""}">${x[1]}</a>`).join("")}</nav>
      ${tab==="ucivo"?svpHTML(t,mode==="ucitel"):""}
      <div id="vzBody"></div>
      <div class="vz-nav noprint">${ix>0?`<a class="btn ghost sm" href="#v/t/${list[ix-1]}">‹ Predchádzajúca</a>`:"<span></span>"}${ix<list.length-1?`<a class="btn ghost sm" href="#v/t/${list[ix+1]}">Ďalšia téma ›</a>`:`<a class="btn ghost sm" href="#v/${t.odbor}/${t.roc}" onclick="sessionStorage.setItem('vzd_open','${t.subj}')">Späť na predmet</a>`}</div>`);
    const B=document.getElementById("vzBody");
    if(tab==="test"){if(mode==="ucitel"){B.innerHTML=teacherTestPanel(t);if(ZIACI_TESTY)testStart(document.getElementById("vzOnline"),t)}else if(ZIACI_TESTY)testStart(B,t);else B.innerHTML=lockedHTML()}
    else if(tab==="tabula"&&mode!=="ucitel")B.innerHTML=lockedHTML();
    else if(tab==="tabula"&&mode==="ucitel")boardStart(B,t);
    else if(tab==="zdroje")B.innerHTML=srcHTML(t);
    else B.innerHTML=mode==="ucitel"?teacherHTML(t):studentHTML(t);
    B.querySelectorAll(".vz-svg").forEach(f=>{f.scrollLeft=(f.scrollWidth-f.clientWidth)/2});
  }

  function glossary(t){return (t.pojmy||[]).length?`<h3>🔑 Kľúčové pojmy</h3><div class="vz-gl">${t.pojmy.map(p=>`<div><b>${esc(p[0])}</b> – ${fmt(p[1])}</div>`).join("")}</div>`:""}
  function studentHTML(t){
    return `<article class="vz-doc">
      ${t.ciel?`<div class="vz-box go"><h4>🎯 Po tejto téme budeš vedieť</h4>${fmt(t.ciel)}</div>`:""}
      ${(t.ziak||[]).map((x,i)=>`<h3>${esc(x[0])}</h3>${para(x[1])}${i===0&&t.schema?svg(t.schema):""}`).join("")}
      ${!(t.ziak||[]).length&&t.schema?svg(t.schema):""}
      ${t.pr?`<div class="vz-box ex"><h4>✏️ Príklad z praxe</h4>${para(t.pr)}</div>`:""}
      ${t.pozor?`<div class="vz-box wa"><h4>⚠️ Pozor, častá chyba</h4>${fmt(t.pozor)}</div>`:""}
      ${glossary(t)}
      ${t.zhrn?`<div class="vz-box go"><h4>📌 Zhrnutie</h4><ul>${t.zhrn.map(x=>`<li>${fmt(x)}</li>`).join("")}</ul></div>`:""}
      <div class="row noprint" style="margin-top:14px">${ZIACI_TESTY?`<a class="btn" href="#v/t/${t.id}/test">📝 Otestuj sa (${(t.test||[]).length} otázok)</a>`:""}<button class="btn ghost" data-psheet="ucivo">🖨️ Vytlačiť učivo</button></div>
      <p class="small muted">Učebný text je zhrnutie na opakovanie, nenahrádza výklad učiteľa ani učebnicu. Pri zákonoch over aktuálne znenie na slov-lex.sk.</p></article>`;
  }
  function teacherHTML(t){
    const plan=planOf(t);
    return `<article class="vz-doc">
      <div class="vz-box go"><h4>🎯 Ciele hodiny</h4>${fmt(t.ciel||"")}</div>
      <h3>⏱️ Plán hodiny (45 min)</h3><table class="t vz-plan"><tbody>${plan.map(p=>`<tr><td>${p[0]} min</td><td>${fmt(p[1])}</td></tr>`).join("")}</tbody></table>
      <h3>🗣️ Výklad pre učiteľa</h3>${para(t.vyklad||"")}${(t.ziak||[]).map(x=>`<h4 style="margin:1em 0 .3em">${esc(x[0])}</h4>${para(x[1])}`).join("")}
      ${t.schema?svg(t.schema)+'<p class="small muted">Schému môžete nakresliť na tabuľu alebo premietnuť.</p>':""}
      ${t.pr?`<div class="vz-box ex"><h4>✏️ Riešený príklad</h4>${para(t.pr)}</div>`:""}
      ${glossary(t)}
      <h3>🛠️ Aktivity</h3><ul>${(t.akt||[]).map(a=>`<li>${fmt(a)}</li>`).join("")}</ul>
      ${t.du?`<h3>🏠 Domáca úloha</h3><p>${fmt(t.du)}</p>`:""}
      <details class="acc"><summary>🔐 Kľúč k testu (${(t.test||[]).length} otázok)</summary><div class="in"><ol>${(t.test||[]).map(q=>`<li>${esc(q[0])}<br><b>✅ ${esc(q[1])}</b></li>`).join("")}</ol></div></details>
      <div class="row noprint" style="margin-top:14px"><button class="btn" data-psheet="karta">🖨️ Vytlačiť kartu hodiny</button><a class="btn ghost" href="#v/t/${t.id}/test">📄 Písomka A/B</a><a class="btn ghost" href="#v/t/${t.id}/tabula">🧑‍🏫 Skúšanie pri tabuli</a></div>
      <p class="small muted">Podklad pre učiteľa – overte podľa ŠkVP a aktuálneho znenia predpisov.</p></article>`;
  }

  /* ---------- test ---------- */
  function testStart(B,t){
    const who=LS.get("vzd_who",{m:"",c:""});
    B.innerHTML=`<div class="vz-box go"><h4>📝 Test: ${(t.test||[]).length} otázok</h4>Otázky aj odpovede sa zamiešajú. Správne odpovede uvidíš až po odovzdaní. Výsledok sa uloží len v tomto zariadení.</div>
      <label class="small">Meno a priezvisko</label><input class="vz-in" id="tm" autocomplete="name" value="${esc(who.m)}" placeholder="napr. Ján Novák">
      <label class="small">Trieda</label><input class="vz-in" id="tc" value="${esc(who.c)}" placeholder="napr. I.DA">
      <button class="btn" id="tgo">Začať test</button>`;
    document.getElementById("tgo").onclick=()=>{
      const m=document.getElementById("tm").value.trim(),c=document.getElementById("tc").value.trim();
      if(m.length<3||!c){toast&&toast("Vyplň meno aj triedu");(m.length<3?document.getElementById("tm"):document.getElementById("tc")).focus();return}
      LS.set("vzd_who",{m,c});runTest(B,t,m,c);
    };
  }
  function runTest(B,t,m,c){
    const Q=shuffle(t.test).map(q=>({q:q[0],ok:q[1],area:q[5]||"všeobecné",opts:shuffle([q[1],q[2],q[3],q[4]].filter(x=>x!=null&&x!=="")),ans:null}));
    B.innerHTML=`<div class="vz-prog"><span id="pc">0 / ${Q.length}</span><div class="bar"><i id="pb" style="width:0"></i></div></div>
      <p class="small muted">${esc(m)} · ${esc(c)}</p>
      ${Q.map((q,i)=>`<div class="vz-q" data-q="${i}"><div class="qn">Otázka ${i+1} z ${Q.length}</div><div class="qt">${esc(q.q)}</div>
        ${q.opts.map((o,j)=>`<button class="vz-opt" data-a="${j}"><b>${"ABCD"[j]})</b> ${esc(o)}</button>`).join("")}</div>`).join("")}
      <button class="btn" id="tsend" style="width:100%;margin-top:8px">Odovzdať test</button>`;
    B.onclick=e=>{const b=e.target.closest(".vz-opt");if(!b)return;const qd=b.closest(".vz-q"),i=+qd.dataset.q;
      Q[i].ans=+b.dataset.a;qd.querySelectorAll(".vz-opt").forEach(x=>x.classList.toggle("sel",x===b));
      const n=Q.filter(q=>q.ans!=null).length;document.getElementById("pc").textContent=n+" / "+Q.length;document.getElementById("pb").style.width=(100*n/Q.length)+"%"};
    document.getElementById("tsend").onclick=()=>{
      const miss=Q.filter(q=>q.ans==null).length;
      if(miss&&!confirm(`Nezodpovedal si ${miss} ${miss==1?"otázku":miss<5?"otázky":"otázok"}. Naozaj odovzdať?`))return;
      B.onclick=null;
      const good=Q.filter(q=>q.ans!=null&&q.opts[q.ans]===q.ok).length,p=Math.round(100*good/Q.length),g=grade(p);
      const areas={};Q.forEach(q=>{const a=areas[q.area]=areas[q.area]||{n:0,ok:0};a.n++;if(q.ans!=null&&q.opts[q.ans]===q.ok)a.ok++});
      const when=today(),vc=code([m,c,t.id,good,Q.length,when].join("|"));
      const res={id:t.id,t:t.t,subj:SUBJ(t.subj).name,roc:t.roc,m,c,good,n:Q.length,p,g,when,vc,areas,mode:"test"};
      const all=LS.get("vzd_results",[]);all.unshift(res);LS.set("vzd_results",all.slice(0,300));
      resultHTML(B,t,res,Q);window.scrollTo(0,0);
    };
  }
  function resultHTML(B,t,r,Q){
    const gaps=Object.entries(r.areas).filter(([a,v])=>v.ok/v.n<0.7);
    const rec=r.g<=2?`Výborne! Učivo ovládaš. ${gaps.length?"Pre istotu si zopakuj: "+gaps.map(x=>x[0]).join(", ")+".":""}`
      :`<b>Odporúčame si známku opraviť.</b> Najprv si v záložke Učivo prejdi ${gaps.length?"hlavne oblasti: <b>"+esc(gaps.map(x=>x[0]).join(", "))+"</b>":"celé učivo"}, potom si test zopakuj. Ak dosiahneš aspoň ${scale()[1]} %, môžeš požiadať učiteľa o opravu známky.`;
    B.innerHTML=`<div class="vz-printhead">Výsledok testu · lumaportal.sk</div>
      <div class="vz-box"><div class="vz-grade"><div class="g g${r.g}">${r.g}</div><div><div style="font-size:1.6rem;font-weight:800">${r.p} %</div>
      <div>${r.good} z ${r.n} správne · ${GR[r.g]}</div><div class="small muted">${esc(r.m)} · ${esc(r.c)} · ${esc(r.when)}</div>
      <div class="small">Overovací kód: <b>${r.vc}</b></div></div></div>
      <p class="small muted" style="margin:.6em 0 0">Téma: ${esc(r.t)} (${esc(r.subj)}, ${r.roc}. ročník)</p></div>
      <h3>📊 Výsledok podľa oblastí</h3><table class="t"><tbody>${Object.entries(r.areas).map(([a,v])=>`<tr><td>${esc(a)}</td><td class="n">${v.ok}/${v.n}</td><td>${v.ok/v.n<0.7?"⚠️ medzera":"✅ v poriadku"}</td></tr>`).join("")}</tbody></table>
      <div class="vz-box ${r.g<=2?"ex":"wa"}"><h4>💡 Odporúčanie</h4>${rec}</div>
      ${Q?`<h3>Správne odpovede</h3>${Q.map((q,i)=>`<div class="vz-q"><div class="qn">Otázka ${i+1}</div><div class="qt">${esc(q.q)}</div>
        ${q.opts.map((o,j)=>`<div class="vz-opt ${o===q.ok?"ok":q.ans===j?"bad":""}">${o===q.ok?"✅":q.ans===j?"❌":"▫️"} ${esc(o)}</div>`).join("")}</div>`).join("")}`:""}
      <div class="row noprint" style="margin-top:12px"><button class="btn" data-print>🖨️ Vytlačiť výsledok</button><a class="btn ghost" href="#v/t/${t.id}/ucivo">📖 Späť na učivo</a><button class="btn ghost" id="again">🔁 Skúsiť znova</button></div>`;
    const a=document.getElementById("again");if(a)a.onclick=()=>testStart(B,t);
  }

  /* ---------- skúšanie pri tabuli (učiteľ) ---------- */
  function boardStart(B,t){
    B.innerHTML=`<div class="vz-box go"><h4>🧑‍🏫 Skúšanie pri tabuli</h4>Na projektore sa zobrazí vždy jedna otázka veľkým písmom. Žiak odpovedá ústne, vy odhalíte správnu odpoveď a označíte ✓ alebo ✗. Na konci sa vypočíta známka podľa stupnice.</div>
      <label class="small">Meno žiaka</label><input class="vz-in" id="bm" placeholder="Meno a priezvisko"><label class="small">Trieda</label><input class="vz-in" id="bc" placeholder="napr. II.DA">
      <label class="small">Počet otázok</label><select class="vz-in" id="bn">${[5,8,10,(t.test||[]).length].filter((x,i,a)=>x<=(t.test||[]).length&&a.indexOf(x)===i).map(x=>`<option ${x==5?"selected":""}>${x}</option>`).join("")}</select>
      <label class="small"><input type="checkbox" id="bo" checked> zobraziť aj možnosti A–D</label><br><br><button class="btn" id="bgo">Začať skúšanie</button>`;
    document.getElementById("bgo").onclick=()=>{
      const m=document.getElementById("bm").value.trim()||"žiak",c=document.getElementById("bc").value.trim()||"–",n=+document.getElementById("bn").value,showO=document.getElementById("bo").checked;
      const Q=shuffle(t.test).slice(0,n).map(q=>({q:q[0],ok:q[1],area:q[5]||"všeobecné",opts:shuffle([q[1],q[2],q[3],q[4]].filter(Boolean)),r:null}));
      let i=0;
      const step=()=>{
        if(i>=Q.length){const good=Q.filter(q=>q.r).length,p=Math.round(100*good/Q.length),g=grade(p),when=today();
          const areas={};Q.forEach(q=>{const a=areas[q.area]=areas[q.area]||{n:0,ok:0};a.n++;if(q.r)a.ok++});
          const res={id:t.id,t:t.t,subj:SUBJ(t.subj).name,roc:t.roc,m,c,good,n:Q.length,p,g,when,vc:code([m,c,t.id,good,when].join("|")),areas,mode:"tabuľa"};
          const all=LS.get("vzd_results",[]);all.unshift(res);LS.set("vzd_results",all.slice(0,300));
          resultHTML(B,t,res,null);return}
        const q=Q[i];
        B.innerHTML=`<div class="vz-board"><div class="qn small muted">${esc(m)} · otázka ${i+1} / ${Q.length}</div><p style="font-weight:800">${esc(q.q)}</p>
          ${showO?q.opts.map((o,j)=>`<div class="vz-opt" data-o="${esc(o)}">${"ABCD"[j]}) ${esc(o)}</div>`).join(""):""}
          <div id="bans" style="display:none" class="vz-box ex">✅ ${esc(q.ok)}</div>
          <div class="row" style="margin-top:12px"><button class="btn ghost" id="bshow">👁️ Ukázať odpoveď</button><button class="btn" id="byes">✓ Správne</button><button class="btn ghost" id="bno">✗ Nesprávne</button></div></div>`;
        document.getElementById("bshow").onclick=()=>{document.getElementById("bans").style.display="block";B.querySelectorAll("[data-o]").forEach(x=>{if(x.dataset.o===q.ok)x.classList.add("ok")})};
        document.getElementById("byes").onclick=()=>{q.r=true;i++;step()};document.getElementById("bno").onclick=()=>{q.r=false;i++;step()};
      };step();
    };
  }

  /* ---------- výsledky a nastavenia ---------- */
  function viewResults(){
    const all=LS.get("vzd_results",[]);
    shell(`${crumb([["Výsledky testov"]])}<div class="vz-printhead">Výsledky testov · lumaportal.sk · ${today()}</div><h1 style="font-size:1.6rem">📊 Výsledky v tomto zariadení</h1>
      <p class="muted small noprint">Výsledky skúšania pri tabuli sa ukladajú len v prehliadači tohto zariadenia a neposielajú sa na žiadny server.</p>
      <input class="vz-in noprint" id="rf" placeholder="Filtrovať podľa mena, triedy alebo témy">
      <div class="tablewrap"><table class="t" id="rt"><thead><tr><th>Dátum</th><th>Žiak</th><th>Trieda</th><th>Téma</th><th>%</th><th>Zn.</th><th>Kód</th></tr></thead><tbody></tbody></table></div>
      <div class="row noprint" style="margin-top:12px"><button class="btn" data-print>🖨️ Vytlačiť</button><button class="btn ghost" id="rcsv">⬇️ Export CSV</button><button class="btn ghost" id="rdel">🗑️ Vymazať všetko</button></div>`);
    const tb=document.querySelector("#rt tbody"),f=document.getElementById("rf");
    const draw=()=>{const q=f.value.toLowerCase();const L=all.filter(r=>(r.m+r.c+r.t).toLowerCase().includes(q));
      tb.innerHTML=L.length?L.map(r=>`<tr><td class="small">${esc(r.when)}</td><td>${esc(r.m)}</td><td>${esc(r.c)}</td><td class="small">${esc(r.t)}${r.mode==="tabuľa"?" (tabuľa)":""}</td><td class="n">${r.p}</td><td class="n"><b>${r.g}</b></td><td class="small">${r.vc}</td></tr>`).join(""):'<tr><td colspan="7" class="muted">Zatiaľ žiadne výsledky.</td></tr>'};
    f.oninput=draw;draw();
    document.getElementById("rcsv").onclick=()=>{const rows=[["datum","ziak","trieda","tema","predmet","rocnik","spravne","otazok","percent","znamka","kod","sposob"]].concat(all.map(r=>[r.when,r.m,r.c,r.t,r.subj,r.roc,r.good,r.n,r.p,r.g,r.vc,r.mode]));
      const csv="﻿"+rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(";")).join("\r\n");
      const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="vysledky-testov.csv";a.click()};
    document.getElementById("rdel").onclick=()=>{if(confirm("Vymazať všetky výsledky v tomto zariadení? Nedá sa to vrátiť.")){LS.set("vzd_results",[]);viewResults()}};
  }
  function viewSettings(){
    const s=scale();
    shell(`${crumb([["Klasifikačná stupnica"]])}<h1 style="font-size:1.6rem">⚙️ Klasifikačná stupnica</h1>
      <p class="muted small">Zadajte minimálne percento pre každú známku. Platí pre testy aj skúšanie pri tabuli v tomto zariadení.</p>
      <div class="vz-scale">${[1,2,3,4].map(g=>`<label>${g} – ${GR[g]} od</label><span><input class="vz-in" type="number" min="0" max="100" id="s${g}" value="${s[g-1]}"> %</span>`).join("")}<label>5 – ${GR[5]}</label><span class="muted">menej</span></div>
      <div class="row" style="margin-top:12px"><button class="btn" id="ssave">Uložiť</button><button class="btn ghost" id="sdef">Predvolená (90/75/50/30)</button></div>
      <h2>🔒 Režim učiteľa</h2><p class="muted small">Prihlásenie platí na tomto zariadení. Na zdieľanom počítači sa po hodine odhláste.</p><button class="btn ghost" data-logout>Odhlásiť režim učiteľa</button>`);
    document.getElementById("ssave").onclick=()=>{const v=[1,2,3,4].map(g=>Math.max(0,Math.min(100,+document.getElementById("s"+g).value||0)));
      if(!(v[0]>v[1]&&v[1]>v[2]&&v[2]>v[3])){toast&&toast("Hranice musia klesať: 1 > 2 > 3 > 4");return}LS.set("vzd_scale",v);toast&&toast("Stupnica uložená ✓")};
    document.getElementById("sdef").onclick=()=>{LS.set("vzd_scale",DEF_SCALE);viewSettings()};
  }

  function errBox(e){const b=document.getElementById("vzBody")||app;b.insertAdjacentHTML("beforeend",`<div class="note warn">⚠️ ${esc(e.message)} – skontroluj pripojenie a obnov stránku.</div>`)}

  /* ---------- udalosti a smerovanie ---------- */
  document.addEventListener("click",e=>{
    const m=e.target.closest("[data-mode]");if(m){const w=m.dataset.mode;if(w===mode)return;
      if(w==="ucitel"){codeDialog();return}setMode(w);return}
    if(e.target.closest("[data-logout]")){logout();return}
    if(e.target.closest("[data-print]"))printNow();
    const ps=e.target.closest("[data-psheet]");if(ps&&curTopic){const h=sheetFor(curTopic,ps.dataset.psheet);if(h)printSheet(h);return}
    if(e.target.closest("[data-newserie]")&&curTopic&&mode==="ucitel"){const S=LS.get("vzd_serie",{});S[curTopic.id]=serie(curTopic.id)+1;LS.set("vzd_serie",S);toast&&toast("Nová séria "+S[curTopic.id]+" – vytlačte varianty aj kľúč znova");viewTopic(curTopic.id,"test")}
  });
  VZD.route=function(){
    const p=location.hash.slice(1).split("/");  // v / ...
    const scroll=()=>window.scrollTo(0,0);
    if((p[1]==="vysledky"||p[1]==="nastavenia")&&mode!=="ucitel"){shell(`${crumb([["Len pre učiteľa"]])}<div class="vz-box wa"><h4>🔒 Len pre učiteľa</h4>Táto stránka je dostupná v režime Pre učiteľa. Prepnite režim hore a zadajte PIN.</div>`);return scroll()}
    if(p[1]==="vysledky"){viewResults();return scroll()}
    if(p[1]==="nastavenia"){viewSettings();return scroll()}
    if(p[1]==="t"){
      const id=p[2],mt=/^([a-z]+)(\d)-/.exec(id||"");
      if(!mt){shell("<p>Neplatný odkaz.</p>");return}
      app.innerHTML='<p class="muted" style="padding:30px 0">Načítavam tému…</p>';
      loadYear(mt[1],+mt[2]).then(()=>{viewTopic(id,p[3]);scroll()}).catch(e=>{app.innerHTML="";errBox(e)});return;
    }
    const ok=p[1],r=+p[2];
    if(!VZD.odbory[ok]||!ODB(ok)){location.hash="";return}
    if(r>=1&&r<=4){
      if(p[3])sessionStorage.setItem("vzd_open",p[3]);
      app.innerHTML='<p class="muted" style="padding:30px 0">Načítavam ročník…</p>';
      loadYear(ok,r).then(()=>{viewYear(ok,r);if(!p[3])scroll()}).catch(e=>{app.innerHTML="";errBox(e)});return;
    }
    viewOdbor(ok);scroll();
  };
})();
