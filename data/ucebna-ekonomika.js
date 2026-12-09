/* Ekonomické predmety, informatika a komunikácia */
Object.assign(UC_SUBJ, {

eko: { name:"Ekonomika", kod:"EKO", icon:"💶", area:"ekonomika", roc:"1.–2. ročník",
  desc:"Základy ekonómie, podnik a národné hospodárstvo.",
  cats:[
  { name:"Základy ekonómie", topics:[
    T("Potreby, statky a služby","Žiak vysvetlí vzťah medzi potrebami a vzácnosťou zdrojov.",
      "potreba|statok|služba|vzácnosť|ekonomická otázka",
      ["Ľudské potreby sú neobmedzené, zdroje na ich uspokojenie obmedzené (vzácnosť).","Statky sú hmotné (auto), služby nehmotné (preprava, oprava).","Každá ekonomika rieši: čo vyrábať, ako a pre koho."],
      "Žiaci rozdelia svoje výdavky za mesiac na statky a služby.",
      [["Je preprava statok alebo služba?","Služba – je nehmotná a spotrebúva sa pri vzniku."]]),
    T("Trh, dopyt a ponuka","Žiak vysvetlí, ako vzniká trhová cena.",
      "trh|dopyt|ponuka|rovnovážna cena|konkurencia",
      ["Dopyt: s rastúcou cenou kupujúci kupujú menej.","Ponuka: s rastúcou cenou predávajúci ponúkajú viac.","Rovnovážna cena vzniká tam, kde sa dopyt rovná ponuke.","Príklad: cena nafty, ceny pamätí RAM v roku 2026 (veľký dopyt AI centier)."],
      "Nakresli graf dopytu a ponuky a ukáž, čo sa stane s cenou, keď vzrastie dopyt.",
      [["Čo sa stane s cenou, ak dopyt vzrastie a ponuka sa nezmení?","Cena stúpne."]]),
    T("Výrobné faktory","Žiak vymenuje výrobné faktory a ich odmeny.",
      "práca|pôda|kapitál|podnikateľské schopnosti|mzda|renta|úrok|zisk",
      ["Práca → mzda; pôda (prírodné zdroje) → renta; kapitál → úrok.","Podnikateľské schopnosti → zisk.","V dopravnej firme: vodiči (práca), vozidlá (kapitál), pozemok a garáže (pôda)."],
      "Vymenuj výrobné faktory dopravnej firmy z okolia.",
      [["Aká je odmena za kapitál?","Úrok."]])
  ]},
  { name:"Podnik", topics:[
    T("Podnik a právne formy","Žiak porovná živnosť, s. r. o. a a. s.",
      "živnosť|s. r. o.|a. s.|ručenie|základné imanie",
      ["Živnostník ručí celým svojím majetkom.","S. r. o.: ručí do výšky nesplateného vkladu, základné imanie min. 5 000 €.","A. s.: základné imanie min. 25 000 €, vhodná pre veľké firmy.","Výber formy závisí od rizika, kapitálu a počtu spoločníkov."],
      "Akú právnu formu odporučíš kamarátovi, ktorý chce začať s 1 dodávkou? Zdôvodni.",
      [["Aké je minimálne základné imanie s. r. o.?","5 000 €."]]),
    T("Majetok podniku a jeho financovanie","Žiak rozlíši dlhodobý a krátkodobý majetok a zdroje financovania.",
      "dlhodobý majetok|obežný majetok|vlastné zdroje|cudzie zdroje|úver|lízing",
      ["Dlhodobý majetok slúži viac ako rok (vozidlá, budovy).","Obežný majetok: zásoby, peniaze, pohľadávky.","Vlastné zdroje: vklad, zisk; cudzie: úvery, lízing, záväzky.","Dopravcovia často kupujú vozidlá na lízing."],
      "Roztrieď 10 položiek majetku dopravnej firmy.",
      [["Je kamión dlhodobý alebo obežný majetok?","Dlhodobý majetok."]]),
    T("Náklady, výnosy a výsledok hospodárenia","Žiak vypočíta zisk alebo stratu.",
      "náklady|výnosy|zisk|strata|fixné náklady|variabilné náklady",
      ["Výsledok hospodárenia = výnosy − náklady.","Fixné náklady sa nemenia s výkonom (nájom, poistenie), variabilné áno (palivo).","Bod zvratu = objem výkonov, pri ktorom firma nemá zisk ani stratu."],
      "Vypočítaj bod zvratu pre dopravcu: fixné náklady 4 000 €/mes., zisk na km 0,40 €.",
      [["Je palivo fixný alebo variabilný náklad?","Variabilný."],["Koľko km treba najazdiť v úlohe na bod zvratu?","10 000 km (4 000 / 0,40)."]])
  ]},
  { name:"Národné hospodárstvo", topics:[
    T("HDP, inflácia a nezamestnanosť","Žiak vysvetlí základné makroekonomické ukazovatele.",
      "HDP|inflácia|nezamestnanosť|hospodársky cyklus",
      ["HDP = hodnota všetkých tovarov a služieb vyrobených v krajine za rok.","Inflácia = rast cenovej hladiny, znižuje kúpnu silu peňazí.","Nezamestnanosť sa líši podľa regiónov – na východe Slovenska býva vyššia."],
      "Vyhľadaj na stránke Štatistického úradu SR aktuálnu mieru inflácie a nezamestnanosti v okrese Michalovce.",
      [["Čo spôsobuje inflácia?","Za rovnaké peniaze si kúpime menej."]]),
    T("Štátny rozpočet a dane","Žiak rozlíši priame a nepriame dane.",
      "štátny rozpočet|priama daň|nepriama daň|DPH|spotrebná daň",
      ["Priame dane: daň z príjmov, daň z nehnuteľností.","Nepriame dane: DPH (základná sadzba 23 %), spotrebné dane (napr. z minerálnych olejov – nafta).","Z rozpočtu sa financuje školstvo, cesty, zdravotníctvo, obrana."],
      "Vypočítaj, koľko DPH je v cene 61,50 € s DPH (23 %).",
      [["Je DPH priama alebo nepriama daň?","Nepriama."],["Koľko DPH je v 61,50 € s DPH?","11,50 € (základ 50 €)."]]),
    T("Peniaze a banky","Žiak opíše úlohu NBS, ECB a komerčných bánk.",
      "euro|ECB|NBS|komerčná banka|úroková sadzba",
      ["Slovensko platí eurom od roku 2009.","Menovú politiku eurozóny riadi ECB, NBS je jej súčasťou a dohliada na finančný trh v SR.","Komerčné banky prijímajú vklady a poskytujú úvery."],
      "Porovnaj úrokovú sadzbu spotrebného úveru v 3 bankách.",
      [["Od ktorého roku platí Slovensko eurom?","Od 1. januára 2009."]])
  ]}
]},

uct: { name:"Účtovníctvo", kod:"UCT", icon:"🧾", area:"ekonomika", roc:"2.–4. ročník",
  desc:"Podvojné účtovníctvo od súvahy po účtovnú závierku.",
  cats:[
  { name:"Základy účtovníctva", topics:[
    T("Účtovníctvo a jeho úloha","Žiak vysvetlí, prečo firmy vedú účtovníctvo.",
      "zákon o účtovníctve|účtovná jednotka|podvojné účtovníctvo|jednoduché účtovníctvo",
      ["Účtovníctvo upravuje zákon č. 431/2002 Z. z. o účtovníctve.","Zachytáva majetok, záväzky, náklady, výnosy a výsledok hospodárenia.","S. r. o. a a. s. účtujú podvojne."],
      "Diskusia: Kto všetko potrebuje informácie z účtovníctva? (majiteľ, banka, štát…)",
      [["Ktorý zákon upravuje účtovníctvo v SR?","Zákon č. 431/2002 Z. z. o účtovníctve."]]),
    T("Súvaha","Žiak zostaví jednoduchú súvahu.",
      "súvaha|aktíva|pasíva|bilančná rovnica",
      ["Aktíva = majetok (čo firma má), pasíva = zdroje (odkiaľ ho má).","Aktíva sa vždy rovnajú pasívam.","Súvaha sa zostavuje k určitému dňu."],
      "Zostav súvahu malej dopravnej firmy z 8 zadaných položiek.",
      [["Platí vždy rovnosť aktív a pasív?","Áno – aktíva = pasíva."]]),
    T("Účet a účtová osnova","Žiak zaúčtuje jednoduchý účtovný prípad podvojne.",
      "účet|MD|D|predkontácia|účtová osnova",
      ["Účet má stranu Má dať (MD) a Dal (D).","Každý prípad sa zapisuje na MD jedného účtu a D druhého účtu v rovnakej sume.","Účtová osnova je zoznam účtov (napr. 211 Pokladnica, 221 Bankové účty, 321 Dodávatelia)."],
      "Zaúčtuj: výber z banky do pokladnice 500 €.",
      [["Aká je predkontácia výberu z banky do pokladnice?","MD 211 Pokladnica / D 221 Bankové účty."]])
  ]},
  { name:"Účtovné prípady", topics:[
    T("Dlhodobý majetok a odpisy","Žiak vypočíta rovnomerný odpis vozidla.",
      "obstarávacia cena|odpis|zostatková cena|doba odpisovania",
      ["Majetok sa postupne „opotrebúva“ – odpisom sa jeho cena rozpočíta do nákladov.","Rovnomerný odpis = obstarávacia cena / doba odpisovania.","Daňové odpisové skupiny určuje zákon o dani z príjmov."],
      "Vypočítaj ročný odpis dodávky za 40 000 € odpisovanej 4 roky.",
      [["Aký je ročný odpis v úlohe?","10 000 € ročne."]]),
    T("Dodávatelia, odberatelia a DPH","Žiak zaúčtuje faktúry s DPH.",
      "faktúra|321 Dodávatelia|311 Odberatelia|343 DPH",
      ["Prijatá faktúra: náklad alebo majetok na MD, 321 Dodávatelia na D; DPH na vstupe na MD 343.","Vystavená faktúra: 311 Odberatelia na MD, výnos na D; DPH na výstupe na D 343.","Platiteľ DPH odvádza rozdiel DPH na výstupe a na vstupe."],
      "Zaúčtuj vystavenú faktúru za prepravu 1 000 € + 23 % DPH.",
      [["Koľko je DPH pri faktúre 1 000 € bez DPH?","230 € (spolu 1 230 €)."]]),
    T("Účtovná závierka","Žiak vysvetlí postup účtovnej závierky.",
      "účtovná závierka|výkaz ziskov a strát|uzávierkové operácie|inventarizácia",
      ["Pred závierkou sa robí inventarizácia majetku a záväzkov.","Zostavuje sa súvaha, výkaz ziskov a strát a poznámky.","Zo zisku sa platí daň z príjmov."],
      "Z obratov nákladových a výnosových účtov zisti výsledok hospodárenia.",
      [["Ktoré dva hlavné výkazy tvoria účtovnú závierku?","Súvaha a výkaz ziskov a strát (plus poznámky)."]])
  ]}
]},

pvd: { name:"Podnikanie v doprave", kod:"PVD / POD", icon:"🚀", area:"ekonomika", roc:"3.–4. ročník",
  desc:"Od nápadu po podnikateľský plán – súčasť praktickej maturity.",
  cats:[
  { name:"Podnikateľský plán", topics:[
    T("Podnikateľský zámer a plán","Žiak pozná štruktúru podnikateľského plánu.",
      "podnikateľský plán|zhrnutie|analýza trhu|finančný plán|SWOT",
      ["Časti: zhrnutie, opis firmy, produkt/služba, analýza trhu a konkurencie, marketing, organizácia, finančný plán, riziká.","Podnikateľský plán je súčasťou praktickej časti maturity – žiak ho vypracúva sám.","Plán musí byť reálny – podložený číslami a prieskumom."],
      "Brainstorming nápadov na dopravnú firmu v regióne Michalovce.",
      [["Vymenuj 4 časti podnikateľského plánu.","Zhrnutie, analýza trhu, marketing, finančný plán (aj organizácia, riziká)."]]),
    T("SWOT analýza","Žiak vypracuje SWOT analýzu.",
      "silné stránky|slabé stránky|príležitosti|hrozby",
      ["S a W sú vnútorné (firma ich ovplyvní), O a T vonkajšie.","Príklad príležitosti: nový priemyselný park; hrozby: rast cien nafty a mýta."],
      "SWOT pre taxislužbu v Strážskom.",
      [["Je rast ceny nafty príležitosť alebo hrozba?","Hrozba (vonkajší faktor)."]]),
    T("Financovanie a cenová ponuka","Žiak zostaví cenovú ponuku zákazníkovi.",
      "štartovací kapitál|úver|lízing|cenová ponuka|platobné podmienky",
      ["Zdroje: vlastné úspory, úver, lízing, podpora (napr. príspevok na samostatnú zárobkovú činnosť z úradu práce – podmienky over na úrade).","Cenová ponuka obsahuje službu, cenu bez DPH a s DPH, platnosť a platobné podmienky.","Splatnosť faktúr ovplyvňuje cash-flow firmy."],
      "Vytvor cenovú ponuku na pravidelný rozvoz pre miestny e-shop.",
      [["Prečo môže mať firma zisk, a napriek tomu jej chýbajú peniaze?","Odberatelia platia neskoro (dlhá splatnosť), peniaze sú viazané v pohľadávkach."]])
  ]}
]},

mm: { name:"Marketing a manažment", kod:"MNM / MAR / MAN", icon:"📈", area:"ekonomika", roc:"2.–4. ročník",
  desc:"Ako firma získava zákazníkov a ako sa riadi.",
  cats:[
  { name:"Marketing", topics:[
    T("Marketingový mix 4P","Žiak aplikuje 4P na dopravnú službu.",
      "produkt|cena|distribúcia|propagácia|cieľová skupina",
      ["Product – služba (preprava, kuriér, sťahovanie).","Price – cenník, zľavy, platobné podmienky.","Place – kde a ako sa služba poskytuje.","Promotion – web, sociálne siete, reklama, osobný predaj."],
      "Navrhni 4P pre novú sťahovaciu službu v okrese.",
      [["Čo znamená P „Place“?","Distribúcia – kde a ako sa produkt/služba dostane k zákazníkovi."]]),
    T("Online marketing","Žiak navrhne jednoduchú online propagáciu firmy.",
      "web|SEO|sociálne siete|recenzie|Google profil firmy",
      ["Základ: web s kontaktom a cenníkom a firemný profil v mapách.","Sociálne siete: krátke videá z prevádzky budujú dôveru.","Zákazníci sa rozhodujú podľa recenzií – nikdy ich nefalšovať."],
      "Napíšte text príspevku na Facebook pre dopravnú firmu.",
      [["Prečo sa nesmú písať falošné recenzie?","Je to klamanie zákazníkov, nekalá súťaž a poškodzuje dôveryhodnosť firmy."]])
  ]},
  { name:"Manažment", topics:[
    T("Manažérske funkcie","Žiak vymenuje a opíše funkcie manažéra.",
      "plánovanie|organizovanie|vedenie ľudí|kontrola|rozhodovanie",
      ["Plánovanie – určenie cieľov a postupov.","Organizovanie – rozdelenie úloh a právomocí.","Vedenie ľudí – motivácia a komunikácia.","Kontrola – porovnanie plánu so skutočnosťou."],
      "Priraď konkrétne činnosti vedúceho dispečingu k manažérskym funkciám.",
      [["Ktorá funkcia porovnáva plán so skutočnosťou?","Kontrola."]]),
    T("Vedenie ľudí a komunikácia","Žiak rozlíši štýly vedenia.",
      "autoritatívny štýl|demokratický štýl|motivácia|spätná väzba",
      ["Autoritatívny štýl – rýchle rozhodnutia, málo priestoru pre ľudí.","Demokratický – zapája zamestnancov, vyššia motivácia.","Dobrá spätná väzba je konkrétna, včasná a zameraná na správanie."],
      "Rolová hra: vedúci rieši s vodičom opakované meškanie.",
      [["Aká má byť dobrá spätná väzba?","Konkrétna, včasná, zameraná na správanie, nie na osobu."]])
  ]}
]},

adk: { name:"Administratíva a korešpondencia", kod:"ADK", icon:"✉️", area:"it", roc:"1.–3. ročník",
  desc:"Úradné písomnosti a obchodná komunikácia.",
  cats:[
  { name:"Písomnosti", topics:[
    T("Úprava obchodného listu","Žiak napíše obchodný list podľa normy.",
      "STN 01 6910|úprava písomností|vec|oslovenie|záver",
      ["Úpravu písomností určuje norma STN 01 6910.","Časti: odosielateľ, adresát, údaje o liste, vec, oslovenie, text, pozdrav, podpis, prílohy.","Text je stručný, vecný a bez chýb."],
      "Napíš objednávku prepravy podľa STN 01 6910.",
      [["Ktorá norma upravuje písomnosti?","STN 01 6910."]]),
    T("Objednávka, faktúra, reklamácia","Žiak vypracuje základné obchodné doklady.",
      "objednávka|faktúra|dodací list|reklamácia|splatnosť",
      ["Faktúra obsahuje identifikáciu strán, IČO, DIČ/IČ DPH, číslo, dátumy, sumu bez DPH, DPH a spolu.","Reklamácia opisuje vadu, dátum zistenia a požadované riešenie.","Všetky doklady sa archivujú."],
      "Vystav faktúru za prepravu podľa vzoru.",
      [["Aké dátumy musí obsahovať faktúra?","Dátum vystavenia, dodania a splatnosti."]]),
    T("Životopis a pracovný pohovor","Žiak pripraví životopis a pripraví sa na pohovor.",
      "životopis|Europass|motivačný list|pohovor",
      ["Životopis: kontakt, vzdelanie, prax, zručnosti (vodičský preukaz, jazyky, PC).","Motivačný list vysvetľuje, prečo chcem pracovať práve v tejto firme.","Na pohovore: dochvíľnosť, úprava, príprava otázok."],
      "Simulovaný pohovor na pozíciu dispečer / pracovník SBS.",
      [["Čo patrí do motivačného listu?","Dôvod záujmu o pozíciu a firmu a čím môžem byť prínosom."]])
  ]}
]},

api: { name:"Aplikovaná informatika", kod:"API / IND", icon:"💻", area:"it", roc:"1.–4. ročník",
  desc:"Kancelárske programy, IT v doprave a kapitola o AI v praxi.",
  cats:[
  { name:"Kancelárske programy", topics:[
    T("Excel – vzorce a funkcie","Žiak použije základné funkcie na výpočty.",
      "SUM|AVERAGE|IF|absolútny odkaz|graf",
      ["Vzorec začína znakom =.","Základné funkcie: SUM, AVERAGE, MIN, MAX, IF, VLOOKUP/XLOOKUP.","Absolútny odkaz ($A$1) sa pri kopírovaní nemení.","Grafy zobrazia vývoj (napr. spotreba paliva po mesiacoch)."],
      "Tabuľka nákladov vozidla za rok + graf spotreby.",
      [["Čo robí $ v odkaze $A$1?","Pri kopírovaní vzorca ostane odkaz na rovnakú bunku."]]),
    T("Excel v doprave – kalkulácia","Žiak vytvorí kalkulačku ceny prepravy.",
      "kalkulácia|vstupné údaje|vzorec|ochrana hárku",
      ["Vstupy: km, spotreba, cena nafty, mýto, mzda, réžia, zisk.","Výstup: cena bez DPH, DPH, cena s DPH.","Vstupné bunky farebne odlíšiť, výpočty uzamknúť."],
      "Vytvorte kalkulačku a otestujte ju na trase Strážske – Bratislava.",
      [["Prečo uzamknúť bunky so vzorcami?","Aby ich používateľ omylom neprepísal."]]),
    T("Word a prezentácie","Žiak vytvorí upravený dokument a prezentáciu.",
      "štýly|obsah|hlavička|prezentácia|pravidlo 6×6",
      ["Štýly nadpisov umožnia automatický obsah (dôležité pri seminárnej práci).","Prezentácia: málo textu, veľké obrázky, max. ~6 riadkov na snímku.","Zdroje treba vždy citovať."],
      "Prezentácia na 3 minúty: Môj vysnívaný dopravný prostriedok.",
      [["Ako vytvoriť automatický obsah vo Worde?","Použitím štýlov Nadpis 1, 2… a vložením obsahu."]])
  ]},
  { name:"IT v doprave", topics:[
    T("GPS, telematika a navigácia","Žiak vysvetlí, ako funguje sledovanie vozidiel.",
      "GNSS|GPS|telematika|kniha jázd|geofencing",
      ["GNSS (GPS, Galileo) určuje polohu pomocou satelitov.","Telematika posiela polohu, rýchlosť, spotrebu a údaje z tachografu do kancelárie.","Využitie: dispečing, elektronická kniha jázd, informovanie zákazníka."],
      "Diskusia: Kde je hranica medzi sledovaním vozidla a súkromím vodiča?",
      [["Aký je európsky satelitný navigačný systém?","Galileo."]]),
    T("Bezpečnosť na internete","Žiak rozpozná phishing a chráni svoje účty.",
      "phishing|silné heslo|dvojfaktorové overenie|aktualizácie",
      ["Podvodníci sa vydávajú za banku, kuriéra či úrad a chcú údaje alebo platbu.","Varovné znaky: naliehavosť, chyby, podivná adresa odosielateľa, odkaz na cudziu stránku.","Ochrana: dlhé heslá, správca hesiel, dvojfaktorové overenie, aktualizácie."],
      "Kvíz: 6 správ – ktoré sú podvodné?",
      [["Čo je dvojfaktorové overenie?","Prihlásenie heslom plus ďalší faktor (kód v mobile, aplikácia)."]])
  ]},
  { name:"AI v praxi", topics:[
    T("Umelá inteligencia v doprave a logistike","Žiak opíše, kde sa AI používa vo firmách a aké má limity.",
      "umelá inteligencia|optimalizácia trás|prediktívna údržba|limity AI|zodpovednosť",
      ["Firmy používajú AI napr. na plánovanie trás, predpoveď porúch vozidiel, odhad dopytu a triedenie zásielok.","AI sa mýli – výsledky musí vždy skontrolovať človek, ktorý problematike rozumie.","Preto sa v škole najprv učíme odbornosť: bez nej nevieme posúdiť, či AI odpovedala správne.","Písomky, maturita a školské projekty sú práca žiaka – AI ich nenahrádza."],
      "Učiteľ ukáže odpoveď AI na odbornú otázku s chybou – žiaci ju nájdu a opravia.",
      [["Prečo nestačí spoľahnúť sa na odpoveď AI?","AI sa môže mýliť alebo si vymýšľať; overiť ju vie len človek s odbornými znalosťami."],["Uveď 2 využitia AI v doprave.","Optimalizácia trás a prediktívna údržba vozidiel (aj odhad dopytu)."]])
  ]}
]},

fgr: { name:"Finančná gramotnosť", kod:"FGR", icon:"💳", area:"ekonomika", roc:"1.–4. ročník",
  desc:"Hospodárenie s vlastnými peniazmi.",
  cats:[
  { name:"Osobné financie", topics:[
    T("Rozpočet a prvá výplata","Žiak zostaví osobný rozpočet.",
      "hrubá mzda|čistá mzda|odvody|rozpočet|rezerva",
      ["Z hrubej mzdy sa strhávajú odvody (zdravotné, sociálne) a daň → čistá mzda.","Rozpočet: príjmy, pevné výdavky, premenlivé výdavky, sporenie.","Odporúča sa finančná rezerva na 3–6 mesiacov výdavkov."],
      "Zostav rozpočet absolventa s prvou výplatou (fiktívna suma).",
      [["Aký je rozdiel medzi hrubou a čistou mzdou?","Čistá mzda je hrubá mzda po odpočítaní odvodov a dane."]]),
    T("Úvery a dlhy","Žiak porovná úvery podľa RPMN.",
      "úver|úrok|RPMN|splátka|exekúcia",
      ["RPMN zahŕňa všetky náklady úveru – podľa nej sa úvery porovnávajú.","Pozor na pôžičky „bez registra“ a rýchle pôžičky – vysoké náklady.","Neplatenie vedie k pokutám, upomienkam až exekúcii."],
      "Porovnaj 2 ponuky úveru na auto podľa RPMN a celkovej sumy.",
      [["Podľa čoho porovnávať úvery?","Podľa RPMN a celkovej sumy, ktorú zaplatím."]]),
    T("Ochrana pred finančnými podvodmi","Žiak rozpozná podvodné ponuky.",
      "investičný podvod|pyramídová hra|falošný predajca|podvodné SMS",
      ["Sľub vysokého a istého zisku = varovný signál.","Podvodníci využívajú falošné reklamy so známymi osobnosťami.","Nikdy nikomu nedávaj údaje z karty, PIN ani kódy z SMS."],
      "Analyzujte 3 reklamy na „zaručený“ zárobok.",
      [["Čo je najčastejší znak investičného podvodu?","Sľub vysokého a istého zisku bez rizika."]])
  ]}
]}
});
