/* 3767 M Dopravná akadémia – učebný plán po ročníkoch a osnova predmetov.
   Podklad: ŠVP pre skupinu odborov 37 Doprava (ŠIOV) a zoznam predmetov SOŠ dopravy a služieb Strážske.
   Počty hodín sú orientačné – presné hodnoty určuje ŠkVP školy. */
window.VZD=window.VZD||{};VZD.odbory=VZD.odbory||{};VZD.ver=1;
VZD.odbory.da={
  plan:{
    1:["dos","dog","cev","bcd","eko","adk","api","fgr"],
    2:["dog","cev","bcd","cdo","ptd","log","eko","uct","adk","api","fgr"],
    3:["cev","cdo","log","uct","pvd","mm","adk","api","fgr"],
    4:["cdo","ptd","log","uct","pvd","mm","api","fgr"]
  },
  hod:{"1|dos":2,"1|dog":2,"1|cev":2,"1|bcd":1,"1|eko":3,"1|adk":3,"1|api":2,"1|fgr":1,
       "2|dog":1,"2|cev":2,"2|bcd":1,"2|cdo":2,"2|ptd":2,"2|log":2,"2|eko":3,"2|uct":3,"2|adk":2,"2|api":2,"2|fgr":1,
       "3|cev":1,"3|cdo":3,"3|log":2,"3|uct":3,"3|pvd":2,"3|mm":2,"3|adk":1,"3|api":2,"3|fgr":1,
       "4|cdo":3,"4|ptd":2,"4|log":2,"4|uct":3,"4|pvd":3,"4|mm":2,"4|api":2,"4|fgr":1},
  osnova:{
    "1|dos":["Doprava a jej význam v národnom hospodárstve","Dopravná sústava a jej prvky","Druhy dopravy a ich porovnanie","Doprava a životné prostredie","Dopravná politika SR a EÚ","Mestská hromadná doprava a integrované dopravné systémy","Úvod do kombinovanej dopravy"],
    "1|dog":["Dopravná sieť Slovenska – cesty a diaľnice","Železničná, vodná a letecká sieť SR","Transeurópska dopravná sieť TEN-T","Práca s mapou – mierka, súradnice, orientácia","Hospodárske regióny SR a ich dopravné väzby","Hraničné priechody SR"],
    "1|cev":["Rozdelenie cestných vozidiel podľa kategórií","Hlavné časti motorového vozidla","Spaľovacie motory – princíp štvortaktu","Palivá a alternatívne pohony","Prevodové ústrojenstvo – spojka, prevodovka"],
    "1|bcd":["Základné pojmy zákona o cestnej premávke","Dopravné značky a dopravné zariadenia","Dopravná nehoda a povinnosti účastníka","Prvá pomoc pri dopravnej nehode","Rýchlosť jazdy a bezpečná vzdialenosť","Faktory ovplyvňujúce vodiča – únava, alkohol, mobil"],
    "1|eko":["Potreby, statky a služby","Výrobné faktory","Trh, dopyt a ponuka","Podnik a podnikanie – právne formy","Ekonomické systémy","Peniaze a ich funkcie","Cena a tvorba ceny"],
    "1|adk":["Úprava písomností podľa normy STN 01 6910","Obchodný list – štruktúra a náležitosti","Životopis a žiadosť o prijatie do zamestnania","Desaťprstová hmatová metóda","Dopyt, ponuka a objednávka","Elektronická pošta – pravidlá"],
    "1|api":["Textový editor – profesionálny dokument","Tabuľkový procesor – vzorce a funkcie","Bezpečnosť na internete a heslá","Prezentácia – zásady tvorby","Súbory, priečinky a cloud"],
    "1|fgr":["Osobný rozpočet","Bankový účet a platobné karty","Hrubá a čistá mzda – úvod","Finančné podvody a phishing"],
    "2|dog":["Dopravná geografia Európy – hlavné koridory","Svetová doprava – námorné a letecké uzly","Plánovanie trasy podľa mapy","Geografia cestovného ruchu"],
    "2|cev":["Podvozok – brzdy, riadenie, náprava","Pravidelné technické a emisné kontroly","Elektrická výbava vozidla","Údržba a servis vozidla"],
    "2|bcd":["Tachograf a doba jazdy vodiča","Prevádzka vozidiel podľa zákona 106/2018","Zaistenie nákladu","Kontroly v cestnej doprave"],
    "2|cdo":["Podmienky podnikania v cestnej doprave","Pravidelná autobusová doprava a cestovný poriadok","Nákladná cestná doprava – organizácia","Taxislužba","Vnútroštátna a medzinárodná doprava – rozdiely"],
    "2|ptd":["Prepravný proces a jeho fázy","Manipulačné jednotky – palety a kontajnery","Ložné operácie a ložný priestor","Obaly a značenie zásielok"],
    "2|log":["Logistika – pojem, ciele, 7S","Zásobovacia logistika a zásoby","Nákup a výber dodávateľa","Logistický reťazec – úvod"],
    "2|eko":["Majetok podniku – štruktúra","Náklady, výnosy a výsledok hospodárenia","Personálna činnosť – mzdy","Odpisy majetku","Odbytová činnosť","Daňová sústava SR"],
    "2|uct":["Účtovníctvo – pojem, zásady, účtovné doklady","Súvaha a účet","Účtovanie peňažných prostriedkov","Účtová osnova a účtový rozvrh","Podvojný zápis a predkontácia"],
    "2|adk":["Písomnosti pri kúpnej zmluve","Reklamácia a upomienka","Personálne písomnosti","Zápisnica a správa"],
    "2|api":["Tabuľky – grafy a vyhodnotenie dát","Relatívne a absolútne odkazy","Základy databáz"],
    "2|fgr":["Úvery a pôžičky – RPMN","Sporenie a vklady"],
    "3|cev":["Moderné technológie a asistenčné systémy vozidiel","Diagnostika vozidiel","Elektromobilita a nabíjanie"],
    "3|cdo":["Medzinárodná cestná doprava a licencie","Prepravná zmluva a nákladný list CMR","Preprava nebezpečných vecí – ADR","Mýto a poplatky za užívanie ciest","Preprava potravín – dohoda ATP","Nadrozmerná a nadmerná preprava"],
    "3|log":["Distribučná logistika a sklady","Logistické technológie – JIT, Kanban, čiarové kódy","Reverzná logistika","Logistické náklady"],
    "3|uct":["Účtovanie zásob","Účtovanie dlhodobého majetku a odpisov","Zúčtovanie miezd","Pohľadávky a záväzky","DPH v účtovníctve"],
    "3|pvd":["Podnikateľský plán dopravnej firmy","Kalkulácia ceny prepravy","Financovanie podniku","Poistenie v doprave"],
    "3|mm":["Marketing a marketingový mix 4P","Manažment – plánovanie, organizovanie, vedenie, kontrola","Prieskum trhu","Marketingová komunikácia a reklama"],
    "3|adk":["Elektronická komunikácia a ochrana osobných údajov","Vnútropodnikové písomnosti"],
    "3|api":["Kancelárske aplikácie v doprave – plánovanie trás a dispečing","Online formuláre a zdieľané dokumenty"],
    "3|fgr":["Dane a odvody zamestnanca","Poistenie osôb a majetku"],
    "4|cdo":["Colné konanie a tranzit","Dispečing a riadenie vozového parku","Kombinovaná doprava","Bezpečnostný poradca a manažér dopravy"],
    "4|ptd":["Zasielateľstvo a špedícia","Dodacie podmienky Incoterms","Tarify a ceny v preprave"],
    "4|log":["Logistický reťazec a riadenie dodávateľského reťazca","Dopravná logistika – optimalizácia trás","Logistický controlling"],
    "4|uct":["Účtovná závierka a výkazy","Daň z príjmov a DPH v praxi","Analýza účtovných výkazov"],
    "4|pvd":["Hodnotenie hospodárenia – ukazovatele","Zánik podniku a riešenie krízy","Etika v podnikaní"],
    "4|mm":["Personálny manažment a motivácia","Krízový manažment a riadenie zmien","Manažérske rozhodovanie"],
    "4|api":["Práca s dátami – kontingenčné tabuľky","Príprava maturitnej prezentácie"],
    "4|fgr":["Investovanie a dôchodkový systém","Finančné plánovanie domácnosti"]
  }
};
