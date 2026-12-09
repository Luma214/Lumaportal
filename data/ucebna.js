/* Učebňa – štruktúra odborov. Predmety podľa zoznamu predmetov SOŠ dopravy a služieb, Strážske (EduPage).
   Témy sú pripravené ako podklad pre učiteľa – odborné údaje treba overiť podľa aktuálneho ŠkVP a predpisov.
   Formát témy: T(názov, cieľ, "pojmy|oddelené|zvislou čiarou", [výklad v bodoch], aktivita, [[otázka, odpoveď], ...]) */
window.UC_SUBJ = {};
window.T = (t, ciel, pojmy, vyklad, aktivita, otazky) => ({ t, ciel, pojmy: pojmy.split("|"), vyklad, aktivita, otazky });

window.UC_SCHOOL = {
  name: "SOŠ dopravy a služieb, Mierová 727, Strážske",
  updated: "december 2026"
};

window.UC_ODBORY = [
  { key:"da", vzd:true, kod:"3767 M", name:"Dopravná akadémia", icon:"🚌", color:"#22d3ee",
    desc:"Ekonomika, logistika a organizácia cestnej dopravy. Absolvent riadi prepravu, pripravuje kalkulácie a môže viesť dopravnú firmu.",
    subj:["dos","dog","cev","bcd","cdo","ptd","log","eko","uct","pvd","mm","adk","api","fgr"] },
  { key:"ped", vzd:true, kod:"3760 M", name:"Prevádzka a ekonomika dopravy", icon:"🚛", color:"#a78bfa",
    desc:"Technicko-ekonomické zručnosti pre dopravnú, prepravnú a colnú oblasť so zameraním na cestnú a mestskú dopravu.",
    subj:["dos","dog","drk","bcd","pap","ocd","log","eko","uct","mm","adk","api","fgr"] },
  { key:"oom", vzd:true, kod:"9245 M", name:"Ochrana osôb a majetku", icon:"🛡️", color:"#34d399",
    desc:"Príprava pre súkromné bezpečnostné služby, Policajný zbor a ozbrojené sily. Škola ponúka aj duálne vzdelávanie.",
    subj:["oom","bzp","kri","bit","bei","psk","stz","sbp","adk","fgr"] }
];

window.UC_AREAS = {
  doprava:  { label:"Dopravné predmety",   icon:"🚦" },
  ekonomika:{ label:"Ekonomické predmety", icon:"💶" },
  it:       { label:"Informatika a komunikácia", icon:"💻" },
  bezp:     { label:"Bezpečnostné predmety", icon:"🛡️" },
  pravo:    { label:"Právo a kriminalistika", icon:"⚖️" },
  clovek:   { label:"Človek a zdravie",     icon:"🫀" }
};
