/* 3760 M Prevádzka a ekonomika dopravy – učebný plán po ročníkoch a osnova predmetov.
   Podklad: ŠVP pre skupinu odborov 37 Doprava, pošty a telekomunikácie (ŠIOV) a zoznam predmetov SOŠ dopravy a služieb Strážske.
   Spoločné predmety s odborom Dopravná akadémia (DOS, DOG, BCD, LOG, EKO, UCT, MM, ADK, API, FGR) preberajú rovnaké spracované témy.
   Počty hodín sú orientačné – presné hodnoty určuje ŠkVP školy. */
window.VZD=window.VZD||{};VZD.odbory=VZD.odbory||{};VZD.ver=VZD.ver||1;
VZD.odbory.ped={
  dep:"da",
  hint:"Napr. nadstavby, vysokozdvižný vozík, CMR, Incoterms, dispečing…",
  pozn:"Rozdelenie tém do ročníkov vychádza zo štátneho vzdelávacieho programu pre skupinu odborov 37 Doprava, pošty a telekomunikácie. Predmety spoločné s odborom Dopravná akadémia majú rovnaké spracované témy. Školský vzdelávací program sa môže líšiť – učiteľ ho prispôsobí podľa tematického plánu.",
  plan:{
    1:["dos","dog","drk","bcd","eko","adk","api","fgr"],
    2:["dog","drk","bcd","pap","log","eko","uct","adk","api","fgr"],
    3:["pap","ocd","log","uct","mm","adk","api","fgr"],
    4:["pap","ocd","log","uct","mm","api","fgr"]
  },
  hod:{"1|dos":2,"1|dog":2,"1|drk":2,"1|bcd":1,"1|eko":3,"1|adk":3,"1|api":2,"1|fgr":1,
       "2|dog":1,"2|drk":2,"2|bcd":1,"2|pap":2,"2|log":2,"2|eko":3,"2|uct":3,"2|adk":2,"2|api":2,"2|fgr":1,
       "3|pap":3,"3|ocd":3,"3|log":2,"3|uct":3,"3|mm":2,"3|adk":1,"3|api":2,"3|fgr":1,
       "4|pap":3,"4|ocd":3,"4|log":2,"4|uct":3,"4|mm":2,"4|api":2,"4|fgr":1},
  osnova:{
    "1|drk":["Nákladné vozidlá a nadstavby","Manipulačné prostriedky","Rozdelenie cestných vozidiel podľa kategórií","Autobusy a vozidlá mestskej hromadnej dopravy"],
    "2|drk":["Prepravné jednotky – palety a kontajnery","Údržba a technická kontrola prepravných prostriedkov","Ekologické a alternatívne pohony v doprave"],
    "2|pap":["Dopravný podnik a jeho prevádzka","Pravidelná autobusová doprava a cestovný poriadok","Ukazovatele prevádzky vozidiel"],
    "3|pap":["Medzinárodná cestná doprava a licencie","Mýto a poplatky za užívanie ciest","Plánovanie obehu vozidiel a pracovnej doby vodičov"],
    "3|ocd":["Prepravná zmluva a nákladný list CMR","Preprava nebezpečných vecí – ADR","Kúpna zmluva v medzinárodnom obchode"],
    "4|pap":["Dispečing a riadenie vozového parku","Kombinovaná doprava","Kvalita prepravných služieb"],
    "4|ocd":["Zasielateľstvo a špedícia","Dodacie podmienky Incoterms","Colné konanie a tranzit"]
  }
};
/* spoločné predmety preberajú osnovu odboru Dopravná akadémia */
(function(){const D=VZD.odbory.da,P=VZD.odbory.ped;if(!D)return;Object.keys(P.plan).forEach(r=>P.plan[r].forEach(s=>{const k=r+"|"+s;if(!P.osnova[k]&&D.osnova[k])P.osnova[k]=D.osnova[k]}))})();
