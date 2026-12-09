/* Predmety odboru 9245 M ochrana osôb a majetku */
Object.assign(UC_SUBJ, {

oom: { name:"Ochrana osôb a majetku", kod:"OOM / OMP", icon:"🛡️", area:"bezp", roc:"1.–4. ročník",
  desc:"Súkromná bezpečnosť, strážna služba a ochrana objektov.",
  cats:[
  { name:"Súkromná bezpečnosť", topics:[
    T("Systém bezpečnosti v SR","Žiak opíše štátne a súkromné bezpečnostné zložky.",
      "Policajný zbor|obecná polícia|SBS|Hasičský a záchranný zbor|integrovaný záchranný systém",
      ["Štátne zložky: Policajný zbor, Hasičský a záchranný zbor, ozbrojené sily, colná správa.","Obce môžu zriadiť obecnú (mestskú) políciu.","Súkromné bezpečnostné služby (SBS) chránia majetok a osoby na základe zmluvy.","Integrovaný záchranný systém koordinuje pomoc cez číslo 112."],
      "Myšlienková mapa: kto je zodpovedný za bezpečnosť na futbalovom zápase?",
      [["Akým číslom sa volá integrovaný záchranný systém?","112."],["Na akom základe pracuje SBS?","Na základe zmluvy s klientom."]]),
    T("Zákon o súkromnej bezpečnosti","Žiak pozná základný rámec činnosti SBS.",
      "zákon č. 473/2005 Z. z.|licencia|preukaz odbornej spôsobilosti|strážnik|spoľahlivosť",
      ["Činnosť SBS upravuje zákon č. 473/2005 Z. z. o poskytovaní služieb v oblasti súkromnej bezpečnosti (pracuj s aktuálnym znením).","Prevádzkovateľ potrebuje licenciu, pracovník odbornú spôsobilosť, bezúhonnosť a spoľahlivosť.","Pracovník SBS nemá oprávnenia policajta – koná ako každý občan v rámci zákona.","Kontrolu nad SBS vykonáva Policajný zbor."],
      "Vyhľadaj na slov-lex.sk zákon č. 473/2005 Z. z. a nájdi, aké podmienky musí spĺňať pracovník SBS.",
      [["Má pracovník SBS rovnaké oprávnenia ako policajt?","Nie – nemá policajné oprávnenia, koná v medziach zákona ako občan."]]),
    T("Strážna služba a ochrana objektu","Žiak opíše povinnosti strážnika na objekte.",
      "strážna služba|obchôdzka|vstupný režim|kniha služby|odovzdanie služby",
      ["Činnosti: kontrola vstupu osôb a vozidiel, obchôdzky, monitorovanie kamier, reakcia na poplach.","Všetko sa zapisuje do knihy služby (elektronickej alebo papierovej).","Pri odovzdaní služby sa odovzdávajú informácie, kľúče a zistené udalosti.","Profesionalita: upravený zjav, slušnosť, dôslednosť."],
      "Rolová hra: kontrola vstupu návštevy do firmy.",
      [["Čo sa zapisuje do knihy služby?","Priebeh služby, obchôdzky, udalosti, odovzdanie a prevzatie služby."]]),
    T("Ochrana osôb","Žiak vysvetlí zásady osobnej ochrany.",
      "osobná ochrana|riziková analýza|trasa|bezpečnostný plán",
      ["Ochrana osôb začína analýzou rizík a plánovaním trás a miest.","Dôležitá je diskrétnosť a predvídanie situácií, nie sila.","Komunikácia v tíme a s chránenou osobou."],
      "Naplánujte bezpečný príchod hosťa na podujatie v škole (trasa, riziká, únikové cesty).",
      [["Čím začína príprava ochrany osoby?","Analýzou rizík a plánovaním."]])
  ]},
  { name:"Prax a služba", topics:[
    T("Postup pri bezpečnostnej udalosti","Žiak opíše správny postup pri incidente.",
      "incident|vyhodnotenie situácie|privolanie pomoci|zabezpečenie miesta|záznam o udalosti",
      ["1. Zhodnotiť situáciu a vlastnú bezpečnosť. 2. Privolať pomoc (112, nadriadený). 3. Poskytnúť prvú pomoc. 4. Zabezpečiť miesto a stopy. 5. Spísať záznam.","Nevstupovať zbytočne do miesta činu – zachovať stopy pre políciu.","Svedkov požiadať o kontakt."],
      "Scenár: v obchodnom centre spustí alarm – žiaci postupne rozhodujú, čo urobia.",
      [["Prečo nevstupovať zbytočne na miesto činu?","Aby sa nezničili stopy dôležité pre vyšetrovanie."]]),
    T("Záznam o udalosti","Žiak napíše vecný a presný záznam.",
      "záznam|kto, čo, kde, kedy, ako|svedok|objektivita",
      ["Záznam odpovedá na otázky: kto, čo, kde, kedy, ako, prečo a čo sa urobilo.","Píše sa vecne, bez domnienok, s presnými časmi.","Pri popise osôb sa uvádzajú výrazné znaky (výška, oblečenie, smer odchodu)."],
      "Podľa krátkeho videa (učiteľ pripraví) napíšte záznam o udalosti.",
      [["Na aké otázky musí odpovedať záznam?","Kto, čo, kde, kedy, ako (prečo) a aké opatrenia sa prijali."]])
  ]}
]},

bzp: { name:"Bezpečnostné právo", kod:"BZP", icon:"⚖️", area:"pravo", roc:"1.–4. ročník",
  desc:"Ústava, trestné právo, priestupky a ochrana osobných údajov.",
  cats:[
  { name:"Základy práva", topics:[
    T("Právny poriadok a Ústava SR","Žiak vysvetlí hierarchiu právnych predpisov.",
      "Ústava SR|zákon|nariadenie vlády|vyhláška|Zbierka zákonov|slov-lex",
      ["Najvyšší predpis je Ústava SR, nasledujú ústavné zákony, zákony, nariadenia vlády, vyhlášky.","Predpisy sa vyhlasujú v Zbierke zákonov, aktuálne znenia sú na slov-lex.sk.","Ústava zaručuje základné práva – napr. osobnú slobodu, nedotknuteľnosť obydlia, ochranu súkromia."],
      "Nájdi na slov-lex.sk článok Ústavy o osobnej slobode.",
      [["Kde nájdeš aktuálne znenie zákonov?","Na portáli slov-lex.sk."]]),
    T("Trestný čin a priestupok","Žiak rozlíši trestný čin a priestupok.",
      "trestný čin|priestupok|Trestný zákon|zákon o priestupkoch|sankcia",
      ["Trestné činy upravuje Trestný zákon (č. 300/2005 Z. z.), priestupky zákon o priestupkoch (č. 372/1990 Zb.).","Trestný čin je závažnejší, rozhoduje o ňom súd.","Pri krádeži sa hranica medzi priestupkom a trestným činom určuje výškou škody (over aktuálnu hranicu v Trestnom zákone)."],
      "Roztrieď 8 situácií na priestupok a trestný čin.",
      [["Kto rozhoduje o vine za trestný čin?","Súd."]]),
    T("Nutná obrana a krajná núdza","Žiak vysvetlí podmienky okolností vylučujúcich protiprávnosť.",
      "nutná obrana|krajná núdza|primeranosť|bezprostredne hroziaci útok",
      ["Nutná obrana (§ 25 Trestného zákona): odvrátenie bezprostredne hroziaceho alebo trvajúceho útoku na chránený záujem.","Obrana nesmie byť celkom zjavne neprimeraná spôsobu útoku.","Krajná núdza (§ 24): odvrátenie nebezpečenstva, ktoré sa nedalo odvrátiť inak; spôsobený následok nesmie byť rovnako závažný alebo závažnejší.","Pracovník SBS sa riadi rovnakými pravidlami ako každý občan."],
      "Rozbor 4 modelových situácií – ide o nutnú obranu, alebo nie?",
      [["Čo je podmienkou nutnej obrany?","Bezprostredne hroziaci alebo trvajúci útok a obrana, ktorá nie je celkom zjavne neprimeraná."]]),
    T("Obmedzenie osobnej slobody","Žiak vysvetlí, kedy môže občan obmedziť osobnú slobodu páchateľa.",
      "Trestný poriadok|osobná sloboda|pristihnutie pri čine|odovzdanie polícii",
      ["Trestný poriadok umožňuje každému obmedziť osobnú slobodu osoby pristihnutej pri trestnom čine alebo bezprostredne potom, ak je to potrebné na zistenie totožnosti, zabránenie úteku alebo zabezpečenie dôkazov.","Osobu treba bezodkladne odovzdať Policajnému zboru.","Zákrok musí byť primeraný – neoprávnené obmedzenie slobody je samo trestným činom."],
      "Modelová situácia v obchode – správny a nesprávny postup.",
      [["Čo musí strážnik urobiť po obmedzení osobnej slobody páchateľa?","Bezodkladne ho odovzdať polícii."]])
  ]},
  { name:"Ochrana údajov", topics:[
    T("GDPR a kamerové systémy","Žiak pozná pravidlá monitorovania priestorov kamerami.",
      "GDPR|zákon č. 18/2018 Z. z.|prevádzkovateľ|označenie monitorovania|doba uchovávania",
      ["Ochranu osobných údajov upravuje nariadenie GDPR a zákon č. 18/2018 Z. z.","Monitorovaný priestor musí byť zreteľne označený.","Záznam sa uchováva len nevyhnutný čas a prístup k nemu majú len poverené osoby.","Kamerou sa nesmie zasahovať do súkromia (napr. toalety, šatne)."],
      "Navrhnite umiestnenie kamier v malom obchode tak, aby spĺňalo pravidlá.",
      [["Musí byť monitorovanie priestoru označené?","Áno, zreteľne."],["Kto smie pozerať záznamy?","Len poverené osoby prevádzkovateľa (a orgány činné v trestnom konaní)."]])
  ]}
]},

kri: { name:"Kriminalistika", kod:"KRI", icon:"🔍", area:"pravo", roc:"2.–4. ročník",
  desc:"Stopy, ohliadka a identifikácia osôb.",
  cats:[
  { name:"Kriminalistické stopy", topics:[
    T("Kriminalistika a stopy","Žiak vysvetlí, čo je stopa, a pozná Locardov princíp.",
      "kriminalistika|stopa|Locardov princíp výmeny|daktyloskopia|biologické stopy",
      ["Kriminalistika je veda o metódach odhaľovania a vyšetrovania trestnej činnosti.","Locardov princíp: každý kontakt zanecháva stopu.","Druhy stôp: daktyloskopické (odtlačky prstov), biologické (DNA), trasologické (stopy obuvi), mikrostopy.","Stopy zaisťujú policajní technici – úlohou strážnika je ich nepoškodiť."],
      "Hľadanie „stôp“ v pripravenej triede – žiaci opíšu, čo našli, a nič nepremiestnia.",
      [["Čo hovorí Locardov princíp?","Pri každom kontakte dochádza k výmene stôp."]]),
    T("Ohliadka miesta činu","Žiak opíše zásady ohliadky a úlohu prvého na mieste.",
      "ohliadka|zabezpečenie miesta|prvý zakročujúci|dokumentácia",
      ["Prvý na mieste: poskytne pomoc, zabezpečí miesto proti vstupu, zapamätá si situáciu.","Ohliadku vykonáva polícia – fotodokumentácia, náčrt, zaistenie stôp.","Zmeny na mieste treba oznámiť (napr. otvorené dvere kvôli prvej pomoci)."],
      "Nakresli náčrt miesta udalosti podľa opisu.",
      [["Čo je hlavnou úlohou pracovníka SBS na mieste činu?","Pomoc zraneným, zabezpečenie miesta a nezničenie stôp."]]),
    T("Opis a identifikácia osôb","Žiak presne opíše osobu metódou slovného portrétu.",
      "slovný portrét|všeobecné znaky|osobitné znaky|výpoveď svedka",
      ["Všeobecné znaky: pohlavie, vek, výška, postava.","Osobitné znaky: tetovania, jazvy, chôdza, hlas, oblečenie.","Pamäť svedka je nespoľahlivá – treba si znaky zapísať čo najskôr."],
      "Žiak 10 s pozoruje fotografiu osoby a potom ju opíše.",
      [["Prečo zapísať opis osoby čo najskôr?","Pamäť sa rýchlo skresľuje."]])
  ]}
]},

bit: { name:"Bezpečnostné technológie a ochrana objektov", kod:"BIT", icon:"📹", area:"bezp", roc:"2.–4. ročník",
  desc:"Mechanické zábranné prostriedky, poplachové systémy a kamery.",
  cats:[
  { name:"Technické prostriedky", topics:[
    T("Mechanické zábranné prostriedky","Žiak vymenuje prostriedky mechanickej ochrany.",
      "plot|bezpečnostné dvere|mreže|zámky|trezor|bezpečnostná trieda",
      ["Mechanická ochrana je prvá vrstva – sťažuje a spomaľuje vniknutie.","Plot, brány, bezpečnostné dvere a okná, mreže, zámky, trezory.","Odolnosť sa označuje bezpečnostnými triedami."],
      "Zhodnoťte mechanickú ochranu vchodu do školy (bez zverejňovania slabín).",
      [["Aká je úloha mechanických zábranných prostriedkov?","Zastaviť alebo čo najviac spomaliť narušiteľa."]]),
    T("Poplachové systémy","Žiak opíše časti poplachového zabezpečovacieho systému.",
      "PZTS|ústredňa|detektor pohybu|magnetický kontakt|PCO",
      ["Poplachový zabezpečovací a tiesňový systém: ústredňa, detektory, klávesnica, siréna.","Detektory: pohybové (PIR), magnetické kontakty na dvere a okná, detektory rozbitia skla.","Poplach sa prenáša na pult centralizovanej ochrany (PCO), odkiaľ vyráža zásahová jednotka."],
      "Nakreslite pôdorys bytu a umiestnite detektory.",
      [["Čo je PCO?","Pult centralizovanej ochrany – prijíma poplachy z objektov."]]),
    T("Kamerové systémy (CCTV)","Žiak vypočíta potrebnú kapacitu úložiska kamier.",
      "IP kamera|rozlíšenie|dátový tok|NVR|kapacita disku",
      ["Kamera posiela dátový tok, napr. 4 Mbit/s pri Full HD.","Kapacita za deň: 4 Mbit/s × 86 400 s ÷ 8 ≈ 43 GB na 1 kameru.","Záznam sa ukladá na NVR rekordér; kompresia H.265 šetrí miesto.","Dĺžka uchovávania musí byť v súlade s pravidlami ochrany údajov."],
      "Vypočítaj kapacitu disku pre 8 kamier × 4 Mbit/s × 7 dní (riešenie ≈ 2,4 TB).",
      [["Koľko GB zaberie 1 kamera s tokom 4 Mbit/s za deň?","Približne 43 GB."]]),
    T("Prístupové a požiarne systémy","Žiak vysvetlí prístupový systém a úlohu EPS.",
      "prístupový systém|karta|čip|turniket|EPS|únikové cesty",
      ["Prístupové systémy riadia, kto a kedy smie vstúpiť (karty, čipy, kódy, biometria).","Elektrická požiarna signalizácia (EPS) včas zistí požiar.","Únikové cesty musia byť vždy priechodné – bezpečnosť osôb má prednosť pred ochranou majetku."],
      "Navrhni prístupové zóny pre firmu (recepcia, kancelárie, sklad, serverovňa).",
      [["Čo má prednosť – ochrana majetku alebo priechodnosť únikových ciest?","Bezpečnosť osôb – únikové cesty musia byť priechodné."]])
  ]}
]},

bei: { name:"Bezpečnostná informatika", kod:"BEI", icon:"🔐", area:"it", roc:"1.–4. ročník",
  desc:"Kybernetická bezpečnosť, ochrana dát a AI v bezpečnosti.",
  cats:[
  { name:"Kybernetická bezpečnosť", topics:[
    T("Základy kybernetickej bezpečnosti","Žiak vysvetlí triádu dôvernosť – integrita – dostupnosť.",
      "dôvernosť|integrita|dostupnosť|kybernetický útok|zálohovanie 3-2-1",
      ["Dôvernosť: údaje vidí len oprávnený. Integrita: údaje nikto nezmenil. Dostupnosť: údaje sú k dispozícii, keď treba.","Zálohovanie 3-2-1: 3 kópie, 2 rôzne médiá, 1 mimo firmy.","Aktualizácie opravujú bezpečnostné chyby."],
      "Navrhni zálohovanie záznamov z kamier a dokumentov malej SBS.",
      [["Čo znamená pravidlo 3-2-1?","3 kópie dát, na 2 rôznych médiách, 1 mimo pracoviska."]]),
    T("Sociálne inžinierstvo a phishing","Žiak rozpozná manipuláciu a podvodné správy.",
      "sociálne inžinierstvo|phishing|vishing|tailgating|pretexting",
      ["Útočníci zneužívajú dôveru, strach a naliehavosť.","Phishing (e-mail), vishing (telefonát), smishing (SMS).","Tailgating – vstup do budovy „za niekým“ cez kontrolovaný vchod – úloha pre strážnika!"],
      "Kvíz: rozpoznaj 6 podvodných správ a 2 situácie pri vstupe do budovy.",
      [["Čo je tailgating?","Neoprávnený vstup do chráneného priestoru tesne za oprávnenou osobou."]])
  ]},
  { name:"AI v praxi", topics:[
    T("Umelá inteligencia v bezpečnostných službách","Žiak opíše využitie AI v bezpečnosti a jej limity.",
      "inteligentná videoanalytika|falošný poplach|deepfake|zodpovednosť človeka",
      ["Kamerové systémy dnes využívajú videoanalytiku – rozpoznajú pohyb osoby v zóne, opustenú batožinu či vozidlo.","AI znižuje počet falošných poplachov, ale môže sa mýliť – rozhoduje vždy človek.","Deepfake (falošné video, hlas) môže byť zneužitý na podvod – treba si overovať identitu.","Odbornosť strážnika, úsudok a zákonnosť postupu AI nenahradí."],
      "Diskusia: Kedy by ste kamerovému systému neverili a čo by ste overili?",
      [["Kto rozhoduje o zásahu pri poplachu z inteligentnej kamery?","Človek – pracovník, ktorý situáciu overí."],["Čo je deepfake?","Falošné video alebo hlas vytvorený pomocou AI."]])
  ]}
]},

psk: { name:"Psychológia a sociálna komunikácia", kod:"PSK", icon:"🗣️", area:"clovek", roc:"1.–3. ročník",
  desc:"Komunikácia s ľuďmi, riešenie konfliktov a zvládanie stresu.",
  cats:[
  { name:"Komunikácia", topics:[
    T("Verbálna a neverbálna komunikácia","Žiak vysvetlí význam neverbálnych signálov.",
      "verbálna komunikácia|neverbálna komunikácia|gestá|osobná zóna|aktívne počúvanie",
      ["Veľkú časť dojmu tvorí neverbálna komunikácia – postoj, mimika, tón hlasu.","Rešpektovanie osobnej zóny znižuje napätie.","Aktívne počúvanie: očný kontakt, parafrázovanie, otázky."],
      "Cvičenie vo dvojiciach: rovnaká veta s rôznym tónom a postojom.",
      [["Čo je aktívne počúvanie?","Plné sústredenie na hovoriaceho, parafrázovanie a dopĺňajúce otázky."]]),
    T("Riešenie konfliktov a deeskalácia","Žiak použije techniky upokojenia konfliktnej situácie.",
      "konflikt|deeskalácia|asertivita|pokojný tón|ponuka riešenia",
      ["Cieľ: upokojiť situáciu bez použitia sily.","Pokojný a rozhodný tón, bezpečná vzdialenosť, oslovenie, vypočutie druhej strany.","Asertivita = jasne povedať, čo chcem, bez agresivity aj bez ustupovania.","Ak hrozí násilie, privolať pomoc."],
      "Rolová hra: nahnevaný návštevník bez vstupnej karty.",
      [["Čo je asertivita?","Jasné a slušné presadenie svojho stanoviska bez agresie a bez podriadenia sa."]]),
    T("Stres a psychická odolnosť","Žiak pozná príznaky stresu a spôsoby, ako ho zvládať.",
      "stres|syndróm vyhorenia|regenerácia|dýchacie techniky",
      ["Stres ovplyvňuje rozhodovanie, vnímanie a reakcie.","Pomáha spánok, pohyb, plánovanie, dýchacie techniky.","Po náročnej udalosti je normálne vyhľadať pomoc a hovoriť o nej."],
      "Nácvik pokojného dýchania (4 s nádych, 4 s výdych) pred modelovou situáciou.",
      [["Uveď 2 spôsoby, ako znížiť stres.","Dostatok spánku a pohybu, dýchacie techniky, rozhovor s niekým blízkym."]])
  ]}
]},

stz: { name:"Starostlivosť o zdravie a prvá pomoc", kod:"STZ", icon:"🩹", area:"clovek", roc:"1.–2. ročník",
  desc:"Prvá pomoc pri bežných aj kritických situáciách.",
  cats:[
  { name:"Prvá pomoc", topics:[
    T("Postup pri poskytovaní prvej pomoci","Žiak opíše postup od zhodnotenia situácie po privolanie pomoci.",
      "bezpečnosť záchrancu|vedomie|dýchanie|155|112",
      ["Najprv vlastná bezpečnosť, potom zhodnotenie vedomia a dýchania.","Privolať záchrannú službu – 155 alebo 112, hovoriť pokojne, odpovedať na otázky operátora.","Poskytnutie prvej pomoci je zákonná povinnosť každého, ak tým neohrozí seba."],
      "Simulácia tiesňového hovoru – žiak „volá“ 155, učiteľ je operátor.",
      [["Aké je číslo záchrannej zdravotnej služby?","155 (alebo 112)."]]),
    T("Kardiopulmonálna resuscitácia a AED","Žiak vykoná KPR na figuríne.",
      "KPR|stlačenie hrudníka|30 : 2|AED|frekvencia",
      ["Pri bezvedomí a nenormálnom dýchaní: volať 155 a začať stláčať hrudník.","Stlačenia do hĺbky 5–6 cm, frekvencia 100–120/min, pomer 30 stlačení : 2 vdychy (ak záchranca vie a chce dýchať).","AED (automatický externý defibrilátor) dáva hlasové pokyny – treba ho priniesť čo najskôr.","Pokračovať do príchodu záchranárov."],
      "Nácvik KPR na figuríne v dvojiciach (striedanie po 2 minútach).",
      [["Aký je pomer stlačení a vdychov u dospelého?","30 : 2."],["Akou frekvenciou sa stláča hrudník?","100–120 stlačení za minútu."]]),
    T("Krvácanie, zlomeniny a stabilizovaná poloha","Žiak ošetrí krvácanie a uloží postihnutého do stabilizovanej polohy.",
      "tlakový obväz|priamy tlak|zlomenina|stabilizovaná poloha|šok",
      ["Silné krvácanie: priamy tlak na ranu, tlakový obväz.","Zlomeninu znehybniť v polohe, v akej je, a nehýbať zranením zbytočne.","Človeka v bezvedomí, ktorý normálne dýcha, uložiť do stabilizovanej polohy a sledovať dýchanie."],
      "Nácvik tlakového obväzu a stabilizovanej polohy.",
      [["Kedy použiť stabilizovanú polohu?","Pri bezvedomí s normálnym dýchaním."]])
  ]}
]},

sbp: { name:"Špeciálna bezpečnostná príprava", kod:"ŠBP / PPR / ŠTV", icon:"🎖️", area:"bezp", roc:"1.–4. ročník",
  desc:"Teória k praktickej príprave – zásady, disciplína a fyzická pripravenosť. Praktický výcvik vedie výhradne odborný učiteľ.",
  cats:[
  { name:"Zásady a príprava", topics:[
    T("Poradová príprava a disciplína","Žiak vysvetlí význam poradovej prípravy.",
      "poradová príprava|nástup|hlásenie|disciplína|tímová práca",
      ["Poradová príprava učí disciplínu, presnosť a súhru tímu.","Základy: nástup, pozor, pohov, hlásenie.","Rovnaké princípy platia pri zmenách služby a nástupoch v SBS."],
      "Nácvik nástupu a hlásenia pod vedením učiteľa.",
      [["Prečo je dôležitá poradová príprava?","Učí disciplínu, presnosť a spoluprácu v tíme."]]),
    T("Fyzická pripravenosť","Žiak zostaví vlastný tréningový plán.",
      "kondícia|sila|vytrvalosť|regenerácia|talentové skúšky",
      ["Pracovníci bezpečnostných zložiek musia byť fyzicky zdatní – pri prijímaní do PZ a OS SR sa robia testy.","Tréning: vytrvalosť, sila, rýchlosť, obratnosť + regenerácia a strava.","Pravidelnosť je dôležitejšia ako intenzita."],
      "Žiak si vytvorí 4-týždňový plán prípravy na fyzické testy.",
      [["Prečo je dôležitá regenerácia?","Telo sa adaptuje a silnie práve počas oddychu; bez neho hrozí zranenie."]]),
    T("Zákonnosť a primeranosť zákroku","Žiak vysvetlí, prečo musí byť každý zákrok zákonný a primeraný.",
      "zákonnosť|primeranosť|nevyhnutnosť|zodpovednosť|deeskalácia",
      ["Prednosť má vždy riešenie bez sily – komunikácia a privolanie polície.","Akýkoľvek zákrok musí mať oporu v zákone a byť primeraný situácii.","Prekročenie hraníc nutnej obrany alebo neoprávnené obmedzenie slobody má trestnoprávne následky.","Praktický nácvik techník patrí výlučne pod vedenie kvalifikovaného inštruktora."],
      "Rozbor modelových situácií: kedy volať políciu, kedy deeskalovať.",
      [["Čo má pri riešení konfliktu prednosť?","Riešenie bez použitia sily – komunikácia a privolanie polície."]])
  ]}
]}
});
