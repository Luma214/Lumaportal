/* Dopravné predmety */
Object.assign(UC_SUBJ, {

dos: { name:"Dopravná sústava", kod:"DOS", icon:"🛣️", area:"doprava", roc:"1. ročník",
  desc:"Doprava ako celok – druhy dopravy, infraštruktúra a ich prepojenie.",
  cats:[
  { name:"Doprava ako systém", topics:[
    T("Význam a delenie dopravy","Žiak vysvetlí, prečo je doprava kľúčová pre hospodárstvo, a rozdelí ju podľa rôznych hľadísk.",
      "doprava|preprava|osobná doprava|nákladná doprava|verejná doprava|individuálna doprava",
      ["Doprava = premiestňovanie osôb, vecí a informácií; preprava = doprava vykonávaná na základe zmluvy za odplatu.","Delenie podľa predmetu (osobná, nákladná), prostredia (pozemná, vodná, letecká), vzťahu k používateľom (verejná, neverejná, individuálna).","Doprava tvorí významnú časť HDP a zamestnanosti, bez nej nefunguje výroba ani obchod.","Doprava je služba – nedá sa skladovať, vyrába sa a spotrebúva súčasne."],
      "Skupiny vypíšu, aké dopravné prostriedky použili v posledný týždeň, a zaradia ich do kategórií.",
      [["Aký je rozdiel medzi dopravou a prepravou?","Preprava je doprava vykonávaná na základe zmluvy (napr. prepravnej zmluvy) za úhradu."],["Prečo sa doprava nedá skladovať?","Je to služba – výkon vzniká a spotrebúva sa v tom istom okamihu."]]),
    T("Dopravná infraštruktúra","Žiak rozlíši dopravnú cestu, dopravné prostriedky a dopravné zariadenia.",
      "dopravná cesta|dopravný prostriedok|dopravné zariadenie|terminál|uzol",
      ["Dopravná sústava = dopravné cesty + dopravné prostriedky + dopravné zariadenia + riadenie.","Dopravné cesty: cesty a diaľnice, železnice, vodné cesty, vzdušné koridory.","Dopravné zariadenia: stanice, terminály, sklady, čerpacie stanice, parkoviská.","Dopravné uzly spájajú viac druhov dopravy (napr. terminál kombinovanej dopravy)."],
      "Na mape okresu Michalovce nájdi príklady dopravných ciest a zariadení.",
      [["Vymenuj 3 časti dopravnej sústavy.","Dopravné cesty, dopravné prostriedky, dopravné zariadenia (a riadenie)."],["Čo je dopravný uzol?","Miesto, kde sa stretáva a prepája viac dopravných ciest alebo druhov dopravy."]]),
    T("Doprava a životné prostredie","Žiak opíše negatívne vplyvy dopravy a spôsoby ich znižovania.",
      "emisie|hluk|záber pôdy|uhlíková stopa|emisné normy Euro",
      ["Hlavné vplyvy: emisie CO₂ a škodlivín, hluk, vibrácie, záber pôdy, nehody.","Cestná doprava produkuje najviac emisií z pozemnej dopravy, železnica je ekologickejšia.","Riešenia: emisné normy Euro, alternatívne pohony, presun nákladu na železnicu, lepšie vyťaženie vozidiel.","Prázdne jazdy zbytočne zvyšujú náklady aj emisie."],
      "Porovnaj uhlíkovú stopu cesty Strážske – Košice autom, autobusom a vlakom (diskusia, odhad).",
      [["Ktorý druh pozemnej dopravy je najekologickejší pri preprave veľkého množstva tovaru?","Železničná doprava."],["Ako môže dopravca znížiť emisie bez kúpy nových vozidiel?","Lepším plánovaním trás, vyťažením vozidiel, menej prázdnymi jazdami a úspornou jazdou."]])
  ]},
  { name:"Druhy dopravy", topics:[
    T("Cestná doprava","Žiak opíše výhody a nevýhody cestnej dopravy.",
      "flexibilita|doprava „od dverí k dverám“|nákladná doprava|autobusová doprava",
      ["Najrozšírenejší druh dopravy v Európe v osobnej aj nákladnej doprave.","Výhody: flexibilita, rýchlosť na krátke a stredné vzdialenosti, doprava „od dverí k dverám“.","Nevýhody: vyššia nehodovosť, emisie, závislosť od počasia a dopravných zápch.","Na Slovensku tvorí cestná doprava väčšinu nákladnej dopravy."],
      "Diskusia: Prečo firmy aj napriek nevýhodám uprednostňujú kamióny?",
      [["Uveď 2 výhody cestnej dopravy.","Flexibilita a doprava od dverí k dverám (aj rýchlosť na krátke vzdialenosti)."],["Uveď 2 nevýhody.","Vyššia nehodovosť a emisie (zápchy, závislosť od počasia)."]]),
    T("Železničná doprava","Žiak vysvetlí úlohu železnice v osobnej a nákladnej doprave.",
      "ŽSR|ZSSK|Cargo|rozchod koľají|nákladný vlak",
      ["Infraštruktúru spravujú ŽSR, osobnú dopravu prevádzkuje najmä ZSSK, nákladnú napr. ZSSK Cargo a súkromní dopravcovia.","Vhodná na veľké objemy a dlhé vzdialenosti (uhlie, ruda, autá, kontajnery).","Normálny rozchod 1 435 mm; pri Čiernej nad Tisou sa stretáva so širokým rozchodom (1 520 mm).","Je energeticky úsporná a bezpečná, ale menej flexibilná."],
      "Vyhľadaj najbližšiu železničnú stanicu a trate, ktoré cez ňu vedú.",
      [["Kto spravuje železničnú infraštruktúru na Slovensku?","Železnice Slovenskej republiky (ŽSR)."],["Kde sa na východe Slovenska stretáva normálny a široký rozchod?","V oblasti Čiernej nad Tisou (prekladisko pri hranici s Ukrajinou)."]]),
    T("Letecká a vodná doprava","Žiak porovná leteckú a vodnú dopravu z hľadiska rýchlosti, ceny a nákladu.",
      "letisko|letecký náklad|vnútrozemská vodná doprava|námorná doprava|prístav",
      ["Letecká doprava: najrýchlejšia, najdrahšia, vhodná pre cenný a urgentný tovar.","Námorná doprava prepravuje väčšinu svetového obchodu, je pomalá, ale najlacnejšia na tonu.","Vnútrozemská vodná doprava na Slovensku: Dunaj, prístavy Bratislava a Komárno.","Hlavné letiská SR: Bratislava, Košice."],
      "Porovnaj v tabuľke rýchlosť, cenu a vhodný tovar pre 4 druhy dopravy.",
      [["Ktorým druhom dopravy sa prepravuje väčšina svetového obchodu?","Námornou dopravou."],["Ktoré sú prístavy na Dunaji na Slovensku?","Bratislava a Komárno."]]),
    T("Kombinovaná a intermodálna doprava","Žiak vysvetlí princíp kombinovanej dopravy a jej výhody.",
      "intermodálna jednotka|kontajner|výmenná nadstavba|terminál kombinovanej dopravy|RoLa",
      ["Kombinovaná doprava = náklad sa prepravuje v jednej jednotke viacerými druhmi dopravy bez prekládky samotného tovaru.","Hlavný úsek ide po železnici alebo vode, cestná doprava len na začiatku a na konci.","Intermodálne jednotky: kontajnery, výmenné nadstavby, návesy.","Výhody: menej emisií a kamiónov na cestách, nižšie náklady na dlhé vzdialenosti."],
      "Nakresli schému cesty kontajnera z prístavu Hamburg do firmy na východnom Slovensku.",
      [["Čo je podstatou kombinovanej dopravy?","Tovar ostáva v jednej prepravnej jednotke, mení sa len druh dopravy."],["Ktorý úsek prepravy má byť pri kombinovanej doprave čo najkratší?","Cestný (zvoz a rozvoz)."]]),
    T("Mestská hromadná doprava","Žiak opíše organizáciu MHD a jej význam pre mesto.",
      "MHD|integrovaný dopravný systém|cestovný poriadok|tarifa",
      ["MHD zabezpečuje prepravu v meste – autobusy, trolejbusy, električky.","Integrovaný dopravný systém prepája vlaky, regionálne autobusy a MHD jedným lístkom.","Výhody: menej áut, menej emisií a zápch.","Kvalitu ovplyvňuje interval, presnosť, cena a informovanosť cestujúcich."],
      "Navrhnite zlepšenie autobusovej dopravy pre študentov dochádzajúcich do Strážskeho.",
      [["Čo je integrovaný dopravný systém?","Systém, kde jeden cestovný lístok platí vo viacerých druhoch a u viacerých dopravcov."],["Uveď 2 faktory kvality MHD.","Interval a presnosť (cena, pohodlie, informovanosť)."]])
  ]}
]},

dog: { name:"Dopravná geografia", kod:"DOG", icon:"🗺️", area:"doprava", roc:"1.–2. ročník",
  desc:"Dopravné siete Slovenska, Európy a sveta.",
  cats:[
  { name:"Slovensko", topics:[
    T("Cestná sieť Slovenska","Žiak opíše hlavné diaľnice a rýchlostné cesty SR.",
      "diaľnica|rýchlostná cesta|cesta I. triedy|D1|R4",
      ["Diaľnice označené D (D1, D2, D3, D4), rýchlostné cesty R (R1, R2, R4…).","D1 spája Bratislavu so Žilinou, Prešovom a Košicami – hlavná os západ–východ.","Na východe Slovenska sú dôležité aj cesty I/18, I/19 a rýchlostná cesta R4.","Za používanie diaľnic platia vozidlá do 3,5 t diaľničnú známku, ťažšie vozidlá elektronické mýto."],
      "Na mape zakresli trasu kamiónu Strážske – Bratislava a vymenuj použité cesty.",
      [["Ktorá diaľnica spája západ a východ Slovenska?","D1."],["Čím platí za diaľnice vozidlo nad 3,5 t?","Elektronickým mýtom."]]),
    T("Železnice a hraničné prechody","Žiak vymenuje hlavné železničné trate a hraničné prechody SR.",
      "hlavná trať|hraničný priechod|prekladisko|koridor",
      ["Hlavná trať Bratislava – Žilina – Košice.","Na východe dôležité trate Košice – Čierna nad Tisou a Michalovce – Humenné.","Hraničné priechody s Ukrajinou majú význam pre obchod s Východom.","Prekladiská v oblasti Čiernej nad Tisou riešia zmenu rozchodu."],
      "Zisti, ktorá železničná trať prechádza cez Strážske.",
      [["Prečo sú dôležité prekladiská na hranici s Ukrajinou?","Ukrajina má široký rozchod koľají, tovar sa preto prekladá alebo menia podvozky."]]),
    T("Letiská a vodná doprava SR","Žiak pozná medzinárodné letiská a dunajské prístavy SR.",
      "letisko Bratislava|letisko Košice|Dunaj|prístav",
      ["Medzinárodné letiská: Bratislava, Košice, menšie aj Poprad, Žilina, Piešťany.","Dunaj je súčasťou vodnej cesty Rýn – Mohan – Dunaj (spojenie Severného a Čierneho mora).","Prístavy Bratislava a Komárno."],
      "Vyhľadaj, kam sa dá priamo letieť z letiska Košice.",
      [["Ktorá vodná cesta spája Severné a Čierne more?","Rýn – Mohan – Dunaj."]])
  ]},
  { name:"Európa a svet", topics:[
    T("Transeurópske dopravné siete TEN-T","Žiak vysvetlí účel siete TEN-T a koridory cez Slovensko.",
      "TEN-T|koridor|základná sieť|súhrnná sieť",
      ["TEN-T je európska sieť ciest, železníc, vodných ciest, prístavov a letísk.","Cieľ: prepojiť krajiny EÚ, odstrániť úzke miesta a podporiť kombinovanú dopravu.","Cez Slovensko vedú koridory spájajúce Baltské more, Čierne more a Rýn s Dunajom.","Projekty na sieti TEN-T môžu byť financované z fondov EÚ."],
      "Na mape Európy vyznač koridory prechádzajúce Slovenskom.",
      [["Čo je cieľom TEN-T?","Prepojiť dopravné siete štátov EÚ a odstrániť úzke miesta."]]),
    T("Svetové prístavy a námorné trasy","Žiak pozná najväčšie prístavy a kľúčové námorné trasy.",
      "Rotterdam|Hamburg|Šanghaj|Suezský prieplav|Panamský prieplav",
      ["Najväčšie európske prístavy: Rotterdam, Antverpy, Hamburg.","Najväčšie svetové prístavy sú v Ázii (Šanghaj, Singapur).","Suezský a Panamský prieplav skracujú námorné trasy o tisíce kilometrov.","Blokovanie prieplavu ovplyvní ceny a dodávky na celom svete."],
      "Nájdi trasu kontajnerovej lode z Číny do Európy a vysvetli úlohu Suezského prieplavu.",
      [["Ktorý je najväčší prístav v Európe?","Rotterdam."],["Čo by sa stalo, keby sa zablokoval Suezský prieplav?","Lode by obiehali Afriku – dlhšia doprava, vyššie ceny, meškanie dodávok."]])
  ]}
]},

cev: { name:"Cestné vozidlá", kod:"CEV", icon:"🔧", area:"doprava", roc:"1.–3. ročník",
  desc:"Konštrukcia vozidiel, moderné technológie a technická kontrola.",
  cats:[
  { name:"Konštrukcia vozidla", topics:[
    T("Kategórie vozidiel","Žiak zaradí vozidlo do kategórie L, M, N, O.",
      "kategória L|M|N|O|celková hmotnosť",
      ["L – motocykle a štvorkolky; M – vozidlá na prepravu osôb (M1 osobné auto, M2/M3 autobusy).","N – vozidlá na prepravu nákladu (N1 do 3,5 t, N2 do 12 t, N3 nad 12 t).","O – prípojné vozidlá (prívesy, návesy).","Kategória sa uvádza v osvedčení o evidencii a určuje napr. vodičské oprávnenie a kontroly."],
      "Fotografie vozidiel na parkovisku pri škole – žiaci určia kategórie.",
      [["Do ktorej kategórie patrí ťahač návesu s hmotnosťou 18 t?","N3."],["Čo je kategória O?","Prípojné vozidlá – prívesy a návesy."]]),
    T("Spaľovací motor","Žiak opíše princíp štvortaktného motora.",
      "zážihový motor|vznetový motor|štvortakt|turbodúchadlo",
      ["Takty: sanie – kompresia – expanzia (výbuch) – výfuk.","Zážihový motor (benzín) zapaľuje zmes sviečkou, vznetový (nafta) stlačením.","Nákladné vozidlá používajú takmer výhradne vznetové motory – vysoký krútiaci moment a nižšia spotreba.","Turbodúchadlo využíva výfukové plyny na zvýšenie výkonu."],
      "Pomocou animácie/videa popíšte jednotlivé takty.",
      [["Aký je rozdiel medzi zážihovým a vznetovým motorom?","Zážihový zapaľuje zmes iskrou zo sviečky, vznetový sa zapáli od stlačeného horúceho vzduchu."]]),
    T("Prevody, podvozok a brzdy","Žiak vysvetlí funkciu prevodového ústrojenstva a bŕzd.",
      "spojka|prevodovka|diferenciál|ABS|EBS|odľahčovacia brzda",
      ["Prevodové ústrojenstvo prenáša krútiaci moment z motora na kolesá (spojka, prevodovka, kardan, diferenciál).","Diferenciál umožňuje rôzne otáčky kolies v zákrute.","Nákladné vozidlá majú vzduchové brzdy, ABS/EBS a odľahčovaciu brzdu (retardér).","Správny stav pneumatík a bŕzd je kľúčový pre bezpečnosť."],
      "Žiaci vysvetlia spolužiakovi, prečo kamión potrebuje retardér pri zjazde z kopca.",
      [["Na čo slúži diferenciál?","Umožňuje kolesám na jednej náprave otáčať sa v zákrute rôznou rýchlosťou."],["Prečo má kamión odľahčovaciu brzdu?","Aby sa neprehrievali prevádzkové brzdy pri dlhom brzdení (zjazd z kopca)."]])
  ]},
  { name:"Moderné vozidlá", topics:[
    T("Elektromobily a alternatívne pohony","Žiak porovná elektrický, hybridný, CNG/LNG a vodíkový pohon.",
      "BEV|hybrid|CNG|LNG|vodík|dojazd|nabíjanie",
      ["BEV – čisto elektrické vozidlo, bez lokálnych emisií, obmedzený dojazd a čas nabíjania.","Hybrid kombinuje spaľovací motor a elektromotor.","V nákladnej doprave sa skúšajú elektrické kamióny, LNG a vodík.","Rozhoduje cena, infraštruktúra nabíjania a hmotnosť batérií (menšia užitočná hmotnosť)."],
      "Tabuľka: výhody a nevýhody 4 pohonov pre mestský autobus.",
      [["Prečo sa elektrické kamióny šíria pomalšie ako osobné elektromobily?","Ťažké batérie, obmedzený dojazd, chýbajúca nabíjacia infraštruktúra a vysoká cena."]]),
    T("Asistenčné systémy (ADAS)","Žiak opíše asistenčné systémy a ich vplyv na bezpečnosť.",
      "ADAS|adaptívny tempomat|núdzové brzdenie|asistent jazdného pruhu|mŕtvy uhol",
      ["Adaptívny tempomat udržiava odstup od vozidla vpredu.","Systém núdzového brzdenia zasiahne, ak hrozí zrážka.","Asistent jazdného pruhu a monitorovanie mŕtveho uhla.","Systémy používajú kamery, radary a umelú inteligenciu – vodič však zostáva zodpovedný."],
      "Diskusia: Môže asistenčný systém nahradiť pozorného vodiča? Prečo nie?",
      [["Kto je zodpovedný za vedenie vozidla s asistenčnými systémami?","Vodič."]]),
    T("Technická a emisná kontrola","Žiak vysvetlí účel a periodicitu kontrol vozidiel.",
      "STK|EK|kontrola originality|lehoty kontrol",
      ["Technická kontrola overuje bezpečnosť a technický stav vozidla, emisná kontrola emisie.","Lehoty závisia od kategórie a veku vozidla – nákladné vozidlá a autobusy chodia častejšie ako osobné.","Bez platnej STK a EK nesmie vozidlo jazdiť na pozemných komunikáciách.","Dopravca musí sledovať termíny kontrol celého vozového parku."],
      "Vytvor v Exceli tabuľku vozového parku s termínmi STK a podmieneným formátovaním.",
      [["Prečo musia nákladné vozidlá na technickú kontrolu častejšie?","Majú vysoký nájazd a pri poruche hrozí vážnejšia nehoda."]])
  ]}
]},

drk: { name:"Dopravné a prepravné prostriedky", kod:"DRK", icon:"🚚", area:"doprava", roc:"1.–2. ročník",
  desc:"Vozidlá, manipulačná technika a prepravné jednotky.",
  cats:[
  { name:"Prostriedky", topics:[
    T("Nákladné vozidlá a nadstavby","Žiak priradí vhodnú nadstavbu k druhu nákladu.",
      "plachta|skriňa|chladiarenská nadstavba|cisterna|sklápač|návesová súprava",
      ["Plachtová (tautliner) – univerzálna, rýchla bočná nakládka.","Chladiarenská – potraviny a lieky (ATP).","Cisterna – tekutiny a sypké hmoty; sklápač – stavebný materiál.","Návesová súprava (ťahač + náves) je najčastejšia v diaľkovej doprave."],
      "Priraď nadstavbu: mlieko, štrk, nábytok, zmrzlina, obilie.",
      [["Akú nadstavbu potrebuješ na prepravu mrazených potravín?","Chladiarenskú (mraziarenskú) nadstavbu."]]),
    T("Manipulačné prostriedky","Žiak vymenuje manipulačnú techniku v skladoch a terminái.",
      "vysokozdvižný vozík|paletový vozík|žeriav|regál",
      ["Paletový vozík – ručná manipulácia s paletami.","Vysokozdvižný vozík (VZV) – nakládka a zakladanie do regálov; obsluha musí mať preukaz.","Portálové žeriavy a reach stackery na kontajnerových termináloch.","Bezpečnosť: vyhradené trasy, dodržiavanie nosnosti."],
      "Navrhni rozloženie manipulačnej techniky v malom sklade.",
      [["Čo potrebuje pracovník na obsluhu VZV?","Platné oprávnenie (preukaz) na obsluhu motorového vozíka."]]),
    T("Prepravné jednotky","Žiak pozná rozmery palety a kontajnera.",
      "EUR paleta|kontajner 20'|kontajner 40'|TEU|výmenná nadstavba",
      ["EUR paleta: 1 200 × 800 mm.","Kontajnery ISO: 20-stopový (1 TEU) a 40-stopový (2 TEU).","Výmenná nadstavba sa dá oddeliť od vozidla a nechať na podperách.","Štandardné jednotky zrýchľujú manipuláciu a prekládku."],
      "Vypočítaj, koľko EUR paliet sa zmestí na bežný náves (13,6 m × 2,45 m).",
      [["Aké sú rozmery EUR palety?","1 200 × 800 mm."],["Čo je TEU?","Jednotka zodpovedajúca jednému 20-stopovému kontajneru."]])
  ]}
]},

bcd: { name:"Bezpečnosť v cestnej doprave", kod:"BCD", icon:"🚦", area:"doprava", roc:"1.–2. ročník",
  desc:"Pravidlá cestnej premávky, prevencia nehôd a bezpečný náklad.",
  cats:[
  { name:"Bezpečnosť", topics:[
    T("Pravidlá cestnej premávky","Žiak pozná základné povinnosti účastníka cestnej premávky.",
      "zákon o cestnej premávke|dopravné značky|prednosť v jazde|rýchlosť",
      ["Pravidlá upravuje zákon č. 8/2009 Z. z. o cestnej premávke (vždy pracuj s aktuálnym znením).","Povinnosti vodiča: plná pozornosť, primeraná rýchlosť, žiadny alkohol, používanie bezpečnostných pásov.","Telefón za volantom len cez hands-free.","Nákladné vozidlá majú nižšie povolené rýchlosti a obmedzenia jazdy v niektoré dni."],
      "Kvíz dopravných situácií – kto má prednosť?",
      [["Akým zákonom sa riadi cestná premávka na Slovensku?","Zákonom č. 8/2009 Z. z. o cestnej premávke."]]),
    T("Dopravné nehody a ich príčiny","Žiak analyzuje najčastejšie príčiny nehôd.",
      "nepozornosť|neprimeraná rýchlosť|alkohol|únava|mŕtvy uhol",
      ["Najčastejšie príčiny: nesprávny spôsob jazdy, nepozornosť, neprimeraná rýchlosť, nedanie prednosti.","Únava vodičov z povolania je nebezpečná – preto existujú pravidlá času jazdy a odpočinku.","Pri nehode: zastaviť, zabezpečiť miesto, poskytnúť prvú pomoc, privolať pomoc (112).","Prevencia: školenia, technológie, kontrola stavu vodiča."],
      "Rozbor reálnej správy o nehode (z médií) – určte príčinu a ako jej predísť.",
      [["Aké je jednotné európske číslo tiesňového volania?","112."]]),
    T("Upevnenie nákladu","Žiak vysvetlí, prečo a ako sa upevňuje náklad.",
      "upínacie popruhy|zábrany|rozloženie hmotnosti|preťaženie",
      ["Nezabezpečený náklad sa pri brzdení posúva dopredu a ohrozuje vodiča aj ostatných.","Spôsoby: upínacie popruhy, zábrany, protišmykové podložky, tvarové zaistenie.","Hmotnosť treba rozložiť rovnomerne a neprekročiť zaťaženie náprav.","Za upevnenie zodpovedá nakladač aj vodič, kontroluje ho polícia pri cestnej kontrole."],
      "Na modeli (krabička + gumičky) ukážte správne a nesprávne zaistenie.",
      [["Prečo je nebezpečný nezaistený náklad?","Pri brzdení alebo v zákrute sa posunie, môže prevrátiť vozidlo alebo zraniť ľudí."]])
  ]}
]},

cdo: { name:"Cestná doprava", kod:"CDO", icon:"🚛", area:"doprava", roc:"2.–4. ročník",
  desc:"Právne normy, organizácia prepravného procesu, kalkulácia ceny, medzinárodná doprava.",
  cats:[
  { name:"Legislatíva a vodiči", topics:[
    T("Právne predpisy v cestnej doprave","Žiak pozná hlavné predpisy pre podnikanie v cestnej doprave.",
      "zákon o cestnej doprave|licencia|eurolicencia|odborná spôsobilosť",
      ["Podnikanie upravuje zákon č. 56/2012 Z. z. o cestnej doprave.","Dopravca potrebuje povolenie na výkon povolania prevádzkovateľa cestnej dopravy (spoľahlivosť, finančná a odborná spôsobilosť, sídlo).","Pre medzinárodnú dopravu tovaru je potrebná licencia Spoločenstva (eurolicencia).","Predpisy sa menia – vždy pracuj s aktuálnym znením na slov-lex.sk."],
      "Vyhľadaj na slov-lex.sk aktuálne znenie zákona č. 56/2012 Z. z. a nájdi podmienky na získanie povolenia.",
      [["Aké 4 podmienky musí splniť dopravca na získanie povolenia?","Dobrá povesť (spoľahlivosť), finančná spoľahlivosť, odborná spôsobilosť a skutočné sídlo."]]),
    T("Čas jazdy a odpočinku vodičov","Žiak vysvetlí pravidlá jazdy a odpočinku podľa nariadenia (ES) č. 561/2006.",
      "denný čas jazdy|prestávka|denný odpočinok|týždenný odpočinok",
      ["Po 4,5 h jazdy musí nasledovať prestávka aspoň 45 min (dá sa rozdeliť na 15 + 30 min).","Denný čas jazdy max. 9 h, dvakrát týždenne až 10 h.","Týždenný čas jazdy max. 56 h, za dva po sebe idúce týždne max. 90 h.","Bežný denný odpočinok aspoň 11 h (môže sa skrátiť na 9 h najviac 3× medzi týždennými odpočinkami)."],
      "Naplánuj jazdu Strážske – Mníchov (cca 1 000 km, priemer 70 km/h) vrátane prestávok.",
      [["Kedy musí vodič najneskôr urobiť prestávku?","Po 4,5 hodinách jazdy."],["Aký je maximálny čas jazdy za dva týždne?","90 hodín."]]),
    T("Tachograf","Žiak vysvetlí funkciu digitálneho a inteligentného tachografu.",
      "digitálny tachograf|inteligentný tachograf|karta vodiča|kontrola",
      ["Tachograf zaznamenáva čas jazdy, prestávky, rýchlosť a prejdenú vzdialenosť.","Vodič používa kartu vodiča, firma podnikovú kartu na sťahovanie dát.","Inteligentný tachograf zaznamenáva aj polohu (GNSS) a prechody hraníc a umožňuje diaľkovú kontrolu.","Manipulácia s tachografom je vážne porušenie s vysokými pokutami."],
      "Prečítajte vzorový výpis z tachografu a nájdite porušenie.",
      [["Čo navyše zaznamenáva inteligentný tachograf?","Polohu vozidla (GNSS), prechody hraníc, umožňuje diaľkovú kontrolu."]])
  ]},
  { name:"Prepravný proces a ekonomika", topics:[
    T("Organizácia prepravy nákladu","Žiak opíše priebeh prepravy od objednávky po doručenie.",
      "objednávka|nakládka|prepravný doklad|vykládka|potvrdenie doručenia",
      ["Fázy: objednávka → plánovanie (vozidlo, vodič, trasa) → nakládka → preprava → vykládka → fakturácia.","Dispečer optimalizuje trasy a vyťaženie, aby bolo čo najmenej prázdnych jázd.","Pri preprave sprevádza tovar prepravný doklad (napr. nákladný list CMR).","Spokojnosť zákazníka: dochvíľnosť, nepoškodený tovar, informovanosť."],
      "Hra na dispečing: 3 vozidlá, 5 zákaziek – naplánuj, kto čo vezie.",
      [["Prečo sú prázdne jazdy problém?","Vznikajú náklady (palivo, mzda, mýto) bez tržby."]]),
    T("Kalkulácia ceny prepravy","Žiak vypočíta cenu prepravy na základe nákladov.",
      "priame náklady|nepriame náklady|cena za km|marža|DPH",
      ["Priame náklady: palivo, mýto, mzda vodiča, pneumatiky, opravy, odpisy vozidla.","Nepriame (réžia): kancelária, dispečing, poistenie, účtovníctvo.","Cena = náklady + zisk (marža); pri platiteľovi DPH sa pripočíta DPH (základná sadzba 23 %).","Kalkulácia sa často robí na 1 km alebo na 1 jazdu."],
      "Vypočítaj cenu prepravy 300 km: spotreba 30 l/100 km, nafta 1,55 €/l, mýto 0,20 €/km, mzda 15 €/h, 5 h, réžia 10 %, zisk 15 %.",
      [["Vymenuj 3 priame náklady prepravy.","Palivo, mýto, mzda vodiča (aj pneumatiky, opravy, odpisy)."],["Aká je základná sadzba DPH na Slovensku?","23 % (od roku 2025)."]]),
    T("Normovanie spotreby PHM","Žiak vysvetlí, ako dopravca sleduje a znižuje spotrebu paliva.",
      "norma spotreby|tankovacia karta|eco-driving|telematika",
      ["Norma spotreby = plánovaná spotreba vozidla v daných podmienkach.","Skutočná spotreba sa porovnáva s normou (tankovacie karty, telematika).","Úspora: plynulá jazda, správny tlak v pneumatikách, minimum voľnobehu.","Palivo tvorí jednu z najväčších nákladových položiek dopravcu."],
      "Porovnaj spotrebu dvoch vodičov na rovnakej trase a navrhni úsporné opatrenia.",
      [["Uveď 2 spôsoby zníženia spotreby paliva.","Plynulá jazda (eco-driving) a správny tlak v pneumatikách, menej voľnobehu."]]),
    T("Zasielateľstvo (špedícia)","Žiak vysvetlí úlohu zasielateľa.",
      "zasielateľ|špeditér|zasielateľská zmluva|dopravca",
      ["Zasielateľ (špeditér) organizuje prepravu pre zákazníka, ale sám ju nemusí vykonávať.","Vyberá dopravcu, vybavuje doklady, clo, poistenie.","Zasielateľská zmluva je upravená v Obchodnom zákonníku.","Výhoda pre zákazníka: jedna firma zariadi celý proces."],
      "Rolová hra: zákazník – špeditér – dopravca.",
      [["Aký je rozdiel medzi dopravcom a zasielateľom?","Dopravca prepravu vykonáva svojimi vozidlami, zasielateľ ju organizuje."]])
  ]},
  { name:"Medzinárodná doprava", topics:[
    T("Dohovor CMR a nákladný list","Žiak vyplní nákladný list CMR.",
      "CMR|nákladný list|odosielateľ|príjemca|výhrady",
      ["CMR je dohovor o prepravnej zmluve v medzinárodnej cestnej nákladnej doprave.","Nákladný list CMR sa vystavuje spravidla v 3 origináloch (odosielateľ, príjemca, dopravca).","Obsahuje odosielateľa, príjemcu, miesto nakládky a vykládky, opis tovaru, hmotnosť.","Upravuje aj zodpovednosť dopravcu za stratu alebo poškodenie tovaru."],
      "Vyplnenie cvičného CMR: preprava paliet z Michaloviec do Viedne.",
      [["Koľko originálov CMR sa vystavuje?","Spravidla 3 – pre odosielateľa, príjemcu a dopravcu."]]),
    T("Preprava nebezpečných vecí – ADR","Žiak vysvetlí základné pravidlá ADR.",
      "ADR|trieda nebezpečnosti|oranžová tabuľa|bezpečnostný poradca",
      ["ADR je európska dohoda o medzinárodnej cestnej preprave nebezpečných vecí.","Nebezpečné veci sa delia do tried (napr. trieda 3 – horľavé kvapaliny).","Vozidlo označujú oranžové tabule s identifikačnými číslami.","Vodič potrebuje osvedčenie ADR, firma bezpečnostného poradcu."],
      "Nájdi príklady vecí z domácnosti, ktoré by pri preprave vo veľkom spadali pod ADR.",
      [["Čo označuje oranžová tabuľa na vozidle?","Prepravu nebezpečných vecí podľa ADR."]]),
    T("Mýto a kabotáž","Žiak vysvetlí spoplatnenie ciest a pravidlá kabotáže.",
      "elektronické mýto|diaľničná známka|kabotáž|vysielacie pravidlá",
      ["Na Slovensku platia vozidlá nad 3,5 t elektronické mýto podľa prejdených km, vozidlá do 3,5 t diaľničnú známku.","Výška mýta závisí od kategórie vozidla, emisnej triedy a typu cesty.","Kabotáž = vnútroštátna preprava zahraničným dopravcom v inom štáte; je obmedzená počtom jázd a dní.","Mýto je významná položka v kalkulácii ceny."],
      "Vyhľadaj na oficiálnej stránke mýta aktuálnu sadzbu pre 5-nápravové vozidlo Euro VI.",
      [["Čo je kabotáž?","Vnútroštátna preprava v inom štáte, ktorú vykonáva zahraničný dopravca."]])
  ]}
]},

ptd: { name:"Prepravné technológie v doprave", kod:"PTD", icon:"🏭", area:"doprava", roc:"2. a 4. ročník",
  desc:"Technológia prepravy rôznych druhov tovaru.",
  cats:[
  { name:"Technológie", topics:[
    T("Prepravný proces a jeho fázy","Žiak opíše technologické fázy prepravy.",
      "príprava prepravy|nakládka|prekládka|vykládka|technológia",
      ["Technológia určuje postup, prostriedky a čas jednotlivých operácií.","Fázy: príprava, nakládka, preprava, prekládka, vykládka, ukončenie.","Cieľ: rýchlosť, bezpečnosť, nízke náklady a nepoškodený tovar."],
      "Zostav technologický postup pre prepravu 10 paliet nápojov.",
      [["Čo určuje technológia prepravy?","Postup, potrebné prostriedky a čas jednotlivých operácií."]]),
    T("Kusové zásielky a zberná služba","Žiak vysvetlí princíp zbernej (LTL) dopravy.",
      "FTL|LTL|kusová zásielka|depo|hub",
      ["FTL – celovozová preprava jedného zákazníka; LTL – vozidlo zdieľa viac zákazníkov.","Kusové zásielky sa zvážajú do depa, triedia a rozvážajú.","Kuriérske siete fungujú na princípe hub-and-spoke."],
      "Porovnajte cenu poslania 1 palety cez zbernú službu a celé auto.",
      [["Čo znamená LTL?","Less than truckload – preprava menšieho množstva, vozidlo zdieľajú viacerí zákazníci."]]),
    T("Sypké, tekuté a chladené substráty","Žiak priradí technológiu k druhu tovaru.",
      "sypký substrát|cisterna|silo|chladiaci reťazec|ATP",
      ["Sypké hmoty (obilie, cement) – sklápače, silá, pneumatická vykládka.","Tekutiny – cisterny, dôležitá čistota a sanitácia.","Chladený tovar – neprerušený chladiaci reťazec, dohoda ATP.","Každý druh tovaru má iné požiadavky na vozidlo a manipuláciu."],
      "Navrhnite technológiu prepravy mlieka z farmy do mliekarne.",
      [["Čo je chladiaci reťazec?","Nepretržité udržiavanie predpísanej teploty od výroby po spotrebiteľa."]])
  ]}
]},

pap: { name:"Prevádzka a preprava v doprave", kod:"PAP", icon:"🗂️", area:"doprava", roc:"2.–4. ročník",
  desc:"Riadenie prevádzky dopravného podniku a dispečing.",
  cats:[
  { name:"Prevádzka", topics:[
    T("Dopravný podnik a jeho prevádzka","Žiak opíše organizáciu dopravného podniku.",
      "vozový park|dispečing|údržba|ukazovatele výkonu",
      ["Hlavné útvary: dispečing, údržba, obchod, ekonomika, personálne oddelenie.","Ukazovatele: počet km, vyťaženie, prázdne jazdy, náklady na km, tržby na vozidlo.","Prevádzka musí byť bezpečná, hospodárna a spoľahlivá."],
      "Nakresli organizačnú štruktúru fiktívnej dopravnej firmy s 15 vozidlami.",
      [["Uveď 2 ukazovatele výkonu vozidla.","Počet km a vyťaženie (náklady na km, tržby)."]]),
    T("Dispečing a plánovanie","Žiak naplánuje nasadenie vozidiel a vodičov.",
      "dispečer|plánovanie trás|telematika|zmenový plán",
      ["Dispečer prideľuje zákazky vozidlám a vodičom, sleduje polohu a rieši problémy.","Musí rešpektovať čas jazdy vodičov a technický stav vozidiel.","Využíva telematiku (GPS) a plánovací softvér."],
      "Simulácia: nehoda na D1 – ako preplánuješ zákazky?",
      [["Čo musí dispečer pri plánovaní rešpektovať?","Pravidlá času jazdy a odpočinku vodičov, technický stav vozidiel, požiadavky zákazníkov."]]),
    T("Cestovné poriadky v osobnej doprave","Žiak zostaví jednoduchý cestovný poriadok.",
      "cestovný poriadok|interval|obeh vozidiel|dopravná obslužnosť",
      ["Cestovný poriadok určuje trasy, zastávky a časy spojov.","Musí nadväzovať na vlaky, začiatok vyučovania a zmeny vo firmách.","Obeh vozidiel = plán, ktoré vozidlo obsluhuje ktoré spoje."],
      "Zostav cestovný poriadok linky Michalovce – Strážske – Humenné pre ranné spoje.",
      [["Čo je dopravná obslužnosť?","Zabezpečenie dostatočnej dopravy obyvateľov do práce, škôl a za službami."]])
  ]}
]},

ocd: { name:"Obchod a preprava v cestnej doprave", kod:"OCD", icon:"🤝", area:"doprava", roc:"3.–4. ročník",
  desc:"Zmluvy, dodacie podmienky a colné konanie.",
  cats:[
  { name:"Obchod", topics:[
    T("Zmluva o preprave veci","Žiak pozná náležitosti prepravnej zmluvy.",
      "prepravná zmluva|odosielateľ|dopravca|zodpovednosť za škodu",
      ["Zmluvou sa dopravca zaväzuje prepraviť vec z miesta odoslania do miesta určenia a odosielateľ zaplatiť prepravné.","Vnútroštátne ju upravuje Obchodný zákonník, medzinárodne dohovor CMR.","Dopravca zodpovedá za stratu, poškodenie a oneskorenie v rozsahu podľa zmluvy a predpisov."],
      "Napíšte jednoduchú objednávku prepravy so všetkými náležitosťami.",
      [["Ktorý predpis upravuje medzinárodnú prepravnú zmluvu v cestnej doprave?","Dohovor CMR."]]),
    T("Dodacie podmienky Incoterms","Žiak vysvetlí, kto platí prepravu podľa Incoterms.",
      "Incoterms 2020|EXW|FCA|DAP|DDP|prechod rizika",
      ["Incoterms (aktuálne verzia 2020) určujú, kto platí prepravu, poistenie, clo a kedy prechádza riziko.","EXW – kupujúci si všetko zariadi sám od skladu predávajúceho.","DAP – predávajúci doručí na miesto určenia, kupujúci platí clo.","DDP – predávajúci zabezpečí všetko vrátane cla."],
      "Priraď parametre (kto platí prepravu, clo) k 4 doložkám Incoterms.",
      [["Ktorá doložka je najvýhodnejšia pre kupujúceho?","DDP – predávajúci zabezpečí a zaplatí všetko vrátane cla."]]),
    T("Clo a colné konanie","Žiak vysvetlí, kedy sa platí clo.",
      "colná únia|dovoz|vývoz|colné vyhlásenie|tranzit",
      ["Medzi štátmi EÚ sa clo neplatí – EÚ je colná únia.","Pri dovoze z tretích krajín (napr. Ukrajina, Čína) sa podáva colné vyhlásenie a platí clo a DPH.","Tranzit umožňuje prepravu tovaru cez územie bez zaplatenia cla."],
      "Zisti, aké poplatky zaplatí slovenský e-shop pri dovoze tovaru z Číny.",
      [["Platí sa clo pri preprave tovaru zo Slovenska do Rakúska?","Nie, obe krajiny sú v colnej únii EÚ."]])
  ]}
]},

log: { name:"Logistika", kod:"LOG / ZKG", icon:"📦", area:"doprava", roc:"2.–4. ročník",
  desc:"Tok materiálu a informácií od dodávateľa k zákazníkovi.",
  cats:[
  { name:"Základy logistiky", topics:[
    T("Logistika a logistický reťazec","Žiak vysvetlí pojem logistika a zložky reťazca.",
      "logistika|dodávateľský reťazec|7S logistiky|tok materiálu|tok informácií",
      ["Logistika = správny tovar, v správnom množstve, kvalite, čase, mieste, za správnu cenu pre správneho zákazníka.","Reťazec: dodávateľ → výroba → sklad → distribúcia → zákazník.","Popri toku materiálu ide tok informácií a financií."],
      "Zakreslite logistický reťazec mlieka od farmára do obchodu.",
      [["Aké 2 toky okrem materiálu prebiehajú v reťazci?","Tok informácií a tok financií."]]),
    T("Just-in-time a automotive","Žiak vysvetlí princíp JIT a JIS na príklade automobilky.",
      "just-in-time|just-in-sequence|Kanban|zásoba",
      ["JIT: materiál prichádza presne vtedy, keď je potrebný – minimálne zásoby.","JIS: diely prichádzajú aj v presnom poradí, v akom sa montujú (napr. sedačky, káblové zväzky).","Výhoda: nižšie náklady na sklad; riziko: výpadok dopravy zastaví výrobu.","Na Slovensku tento systém využívajú automobilky a ich dodávatelia."],
      "Diskusia: Čo sa stane v automobilke, ak kamión s dielmi mešká 3 hodiny?",
      [["Aký je rozdiel medzi JIT a JIS?","JIS navyše dodáva diely v presnom poradí montáže."]]),
    T("Skladovanie a zásoby","Žiak opíše druhy skladov a metódy riadenia zásob.",
      "sklad|FIFO|LIFO|inventúra|WMS|čiarový kód",
      ["Sklady: výrobné, distribučné, cross-dock (tovar sa len prekladá).","FIFO – čo prišlo prvé, ide prvé von (dôležité pri potravinách).","Skladový systém (WMS) sleduje polohu a pohyb tovaru, používajú sa čiarové kódy a RFID.","Inventúra overuje skutočný stav zásob."],
      "V Exceli si vytvor jednoduchú skladovú kartu s príjmom a výdajom.",
      [["Kedy je dôležitá metóda FIFO?","Pri tovare s dátumom spotreby (potraviny, lieky)."]]),
    T("Distribúcia a e-commerce","Žiak opíše distribúciu tovaru k zákazníkom e-shopov.",
      "distribúcia|posledná míľa|výdajné miesto|box|reverzná logistika",
      ["Posledná míľa = doručenie ku konečnému zákazníkovi, najdrahšia časť prepravy.","Riešenia: výdajné miesta, boxy, sústredené rozvozy.","Reverzná logistika rieši vrátenie tovaru a recykláciu."],
      "Porovnaj doručenie domov a do boxu z pohľadu zákazníka a dopravcu.",
      [["Prečo je posledná míľa najdrahšia?","Veľa malých zásielok na rôzne adresy, opakované doručenie, mestská premávka."]])
  ]}
]}
});
