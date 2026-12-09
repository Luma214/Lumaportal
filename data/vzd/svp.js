/* Väzba tém na štátny vzdelávací program (ŠVP).
   Štruktúra ŠVP pre odborné vzdelávanie: vzdelávacie štandardy = výkonový štandard (čo žiak vie a dokáže)
   + obsahový štandard (učivo). Predmety a ich rozdelenie do ročníkov určuje školský vzdelávací program (ŠkVP).
   Výkonový štandard témy sa berie z poľa svp.vs pri téme, inak sa sformuluje z cieľa témy (t.ciel).
   Ak chce učiteľ tému priradiť presne, doplní do témy: svp:{vs:"…", os:"…", obl:"…"}. */
window.VZD_SVP={
  odbor:{
    da:{dok:"ŠVP pre skupinu študijných odborov 37 Doprava, pošty a telekomunikácie",zdroj:"siov"},
    ped:{dok:"ŠVP pre skupinu študijných odborov 37 Doprava, pošty a telekomunikácie",zdroj:"siov"},
    oom:{dok:"ŠVP pre študijný odbor 9245 M ochrana osôb a majetku",zdroj:"siovr"}
  },
  /* vzdelávacia oblasť ŠVP + zameranie predmetu (zoskupenie portálu pre prehľad) */
  subj:{
    dos:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"dopravné vzdelávanie"},
    dog:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"dopravné vzdelávanie"},
    cev:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"technické vzdelávanie"},
    bcd:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"dopravné vzdelávanie, bezpečnosť a ochrana zdravia"},
    cdo:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"dopravné vzdelávanie"},
    ptd:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"dopravné a prepravné technológie"},
    log:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"logistika a prepravné procesy"},
    eko:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"ekonomické vzdelávanie"},
    uct:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"ekonomické vzdelávanie"},
    pvd:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"ekonomické vzdelávanie, podnikanie"},
    mm:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"ekonomické vzdelávanie"},
    adk:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"komunikácia a administratíva"},
    api:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"informačné a komunikačné technológie"},
    drk:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"technické vzdelávanie"},
    pap:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"dopravné vzdelávanie, prevádzka"},
    ocd:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"dopravné a obchodné vzdelávanie"},
    oom:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"bezpečnostné vzdelávanie"},
    bzp:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"právne vzdelávanie"},
    kri:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"kriminalistika"},
    bit:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"bezpečnostné technológie"},
    bei:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"informačné technológie a kybernetická bezpečnosť"},
    psk:{obl:"Odborné vzdelávanie – teoretické vzdelávanie",zam:"psychológia a komunikácia"},
    stz:{obl:"Odborné vzdelávanie – teoretické a praktické vzdelávanie",zam:"zdravotná príprava, prvá pomoc"},
    sbp:{obl:"Odborné vzdelávanie – praktická príprava",zam:"špeciálna bezpečnostná príprava"},
    fgr:{obl:"Finančná gramotnosť (prierezovo podľa Národného štandardu finančnej gramotnosti)",zam:"finančné vzdelávanie"}
  }
};
