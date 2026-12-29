/* All copy lives here. cs and en must keep the same keys. */
const CONTENT = {
cs: {
  title: 'Kombucha doma',
  desc: 'Interaktivní návod na domácí kombuchu. Začít můžeš s houbou, nebo jen s lahví nepasterizované kombuchy z obchodu.',
  nav: { effects: 'Účinky', history: 'Historie', facts: 'Víš, že…', brew: 'Návod', help: 'Pomoc' },
  langLabel: 'Switch to English',
  hero: {
    h: 'Kombucha je čaj, který necháš týden na pokoji.',
    p: 'Potřebuješ čaj, cukr, sklenici a trochu živé kultury. Houbu kupovat nemusíš, stačí láhev nepasterizované kombuchy z obchodu.',
    cta: 'Pustit se do toho', resume: 'Pokračovat, den {d}', slider: 'Den kvašení', day: 'Den {d}',
    sweet: 'Sladkost', sour: 'Kyselost', note: 'Orientační průběh při 24 °C. V chladnější kuchyni to trvá déle.',
    phases: [
      [0, 'Sladký čaj', 'Zatím jen oslazený čaj se startérem. Kvasinky se teprve pouštějí do cukru.'],
      [2, 'Nic není vidět', 'To je v pořádku. Kvasinky štěpí cukr a bakterie z něj začínají dělat kyseliny.'],
      [4, 'První blanka', 'Na hladině se objeví tenký průsvitný film. Tak vzniká nová houba.'],
      [6, 'Čas ochutnávat', 'Sladkost ustupuje, přichází kyselost. Od pátého dne ochutnávej každý den.'],
      [8, 'Akorát pro většinu lidí', 'Sladké a kyselé jsou v rovnováze. Jakmile ti chutná, stoč ji do lahví.'],
      [11, 'Výrazně kyselá', 'Pořád se dá pít. A výborně poslouží jako silný startér.'],
      [14, 'Skoro ocet', 'Na pití už moc ostrá. Použij ji jako startér nebo do salátové zálivky.']
    ]
  },
  effects: {
    h: 'Co ti kombucha může dát',
    p: 'Studií na lidech je zatím málo a jsou malé. Tady jsou ty, které stojí za pozornost, i s tím, kolik lidí se jich účastnilo.',
    gi: { h: 'Mírnější skok cukru po jídle', p: 'Jedenáct zdravých dospělých jedlo stejné jídlo s vysokým glykemickým indexem. S perlivou vodou vyšel index 86, s nepasterizovanou kombuchou 68.', a: 'Jídlo a perlivá voda', b: 'Jídlo a kombucha', src: 'Atkinson a kol., 2023. 11 lidí, náhodné pořadí nápojů.' },
    glu: { h: 'Nadějný výsledek u cukrovky 2. typu', p: 'Po čtyřech týdnech s 240 ml denně klesl průměrný cukr nalačno z 9,1 na 6,4 mmol/l. U placeba klesl z 9,0 na 7,8, což autoři nepovažují za průkazné. Je to pilotní pokus, ne léčba.', src: 'Mendelson a kol., 2023. 12 lidí.' },
    gut: { h: 'Drobný posun ve střevech', p: 'Po čtyřech týdnech přibylo ve střevech lidí, kteří pili kombuchu, několik druhů bakterií tvořících mastné kyseliny s krátkým řetězcem. Ukazatele zánětu se nezměnily.', src: 'Ecklu-Mensah a kol., 2024. 24 lidí, studii zaplatil výrobce kombuchy.' },
    sug: { h: 'Méně cukru než v limonádě', p: 'Náš recept má na začátku asi 5,7 g cukru na 100 ml a část z něj kultura sní. Kola mívá kolem 10 až 11 g.', src: 'Spočítáno z receptu na této stránce.' },
    no: { h: 'Co kombucha neumí', p: 'Nečistí tělo od toxinů a neléčí rakovinu. Přehled z roku 2019 prošel 310 článků a našel mezi nimi jedinou studii na lidech. Od té doby jich přibylo jen pár.' },
    skip: { h: 'Kdo by ji měl vynechat', p: 'Těhotné a kojící ženy, lidé s oslabenou imunitou a kdo má sklony k překyselení organismu. Domácí kombucha obsahuje i trochu alkoholu, takže není pro děti ani pro toho, kdo alkohol nesmí. Pokud bereš léky nebo se s něčím léčíš, zeptej se lékaře. Začni sklenkou kolem 120 ml denně.' }
  },
  history: {
    h: 'Krátká historie s dlouhou legendou',
    p: 'O původu kombuchy se traduje hodně příběhů a málokterý má doklad. Proto je u každého bodu napsáno, jestli je to legenda, nebo záznam.',
    legend: 'Legenda', record: 'Záznam', trad: 'Tradice',
    items: [
      ['asi 220 př. n. l.', 'legend', 'Čaj nesmrtelnosti', 'Kombuchu prý pil už čínský císař. Příběh se opakuje v každé druhé knize, dobový doklad k němu ale nikdo neukázal.'],
      ['414', 'legend', 'Doktor Kombu', 'Korejský lékař Kombu měl nápojem vyléčit japonského císaře a dát mu jméno. Jazykovědci spíš soudí, že si někdo spletl slovo pro čaj z mořské řasy.'],
      ['1913', 'record', 'Omyl s houbou', 'Německý botanik Gustav Lindau popíše kulturu z Kuronska v dnešním Lotyšsku a považuje ji za houbu. Jeho kolega Lindner ho opraví: je to směs několika mikroorganismů.'],
      ['po roce 1918', 'trad', 'Kombuča v Československu', 'Přivezli ji prý legionáři a diplomaté. Pěstuje se v domácnostech, dokud se nerozšíří fáma, že houba roste i v těle. V roce 1928 o ní píše Časopis československých houbařů pod titulkem „Co jest kombuča?“'],
      ['2010', 'record', 'Stažená z regálů', 'Americké obchody včetně Whole Foods kombuchu dočasně stáhnou, protože v lahvích dál kvasila a měla víc alkoholu, než dovoluje etiketa nealko nápoje.']
    ]
  },
  facts: {
    h: 'Víš, že…',
    items: [
      ['sea', 'v Japonsku ti pod tímhle jménem přinesou slaný čaj z řasy?', 'Kombu je mořská řasa a ča znamená čaj. Našemu nápoji Japonci říkají kóča kinoko, tedy houba z černého čaje.'],
      ['disc', 'houba není houba?', 'Gumový kotouč je celulóza, kterou upředly bakterie. Žijí v něm spolu s kvasinkami, ale stejně dobře jim je i v tekutině pod ním.'],
      ['sat', 'kombucha strávila 18 měsíců ve vesmíru?', 'Evropská kosmická agentura připevnila usušenou kulturu zvenku na ISS. Společenstvo to těžce poškodilo, jeden druh bakterií tvořících celulózu ale přežil.'],
      ['jacket', 'se z ní dá ušít bunda?', 'Návrhářka Suzanne Lee nechává blánu narůst ve sladkém zeleném čaji a pak ji suší. Vypadá jako kůže, jen v dešti nasákne vodou.'],
      ['duo', 'za ni skoro vždy může stejná dvojice?', 'Vědci porovnali 103 kultur, většinou od severoamerických výrobců. Nejčastěji v nich našli bakterii Komagataeibacter a kvasinku Brettanomyces, kterou znají i milovníci kyselých belgických piv.'],
      ['abv', 'i kupovaná může mít přes procento alkoholu?', 'V kanadské Britské Kolumbii změřili skoro 700 vzorků a zhruba třetina překročila 1 %. Nejvíc ho přibývá v uzavřené lahvi, která stojí v teple.']
    ]
  },
  brew: {
    h: 'Udělej si vlastní',
    p: 'Vyber, z čeho začínáš a jak velkou máš sklenici. Množství i postup se podle toho přepočítají a stránka si pamatuje, u kterého kroku jsi.',
    pathQ: 'Co máš doma?',
    paths: {
      bottle: ['Jen láhev z obchodu', 'Nepasterizovaná kombucha bez příchuti. Houba si naroste sama, na začátku si přidáš deset dní až čtyři týdny.'],
      scoby: ['Houbu a startér', 'Od kamaráda, z e-shopu nebo ze sady. Můžeš rovnou vařit první várku.']
    },
    volQ: 'Velikost sklenice', teaQ: 'Čaj', teas: { black: 'Černý', green: 'Zelený', mix: 'Půl na půl' },
    makes: 'Vyjde asi {v} hotové kombuchy.',
    needH: 'Co budeš potřebovat', needCount: '{a} z {b} připraveno', needIng: 'Suroviny', needGear: 'Vybavení', needNot: 'Bez čeho se obejdeš',
    label: { h: 'Jak poznat správnou láhev', items: ['Na etiketě stojí nepasterizovaná, živá nebo raw.', 'Je bez příchuti a bez přidaných šťáv.', 'V obchodě stojí v lednici.', 'Na dně je kal nebo v ní plavou vlákna. Přesně ty chceš.'], note: 'Ideálně sáhni po bio. Rozhodující ale je, že kultura žije.' },
    not: { bottle: ['Koupená houba. Naroste ti vlastní.', 'Startovací sada.', 'Rukavice. Stačí dobře umyté ruce.'], scoby: ['Další houba. Jedna vydrží na mnoho várek.', 'Rukavice. Stačí dobře umyté ruce.', 'Ocet místo startéru. Nepřidá živou kulturu.'] },
    ing: {
      raw: ['Nepasterizovaná kombucha bez příchuti', '500 ml'],
      starterTea: ['Navíc na rozběh: voda, cukr, čaj', '250 ml, 20 g, 2 g'],
      starter: ['Startér, tedy hotová kyselá kombucha', '{x}'],
      disc: ['Houba (SCOBY)', '1 ks'],
      water: ['Voda, filtrovaná nebo převařená', '{x}'],
      tea: { black: ['Černý čaj bez aroma', '{x}'], green: ['Zelený čaj bez aroma', '{x}'], mix: ['Černý a zelený čaj bez aroma', '{x}'] },
      sugar: ['Cukr, bílý nebo třtinový', '{x}'],
      fruit: ['Ovoce, bylinky nebo koření na dochucení', 'podle chuti']
    },
    gear: [['jar', 'Sklenice o objemu {j} l se širokým hrdlem'], ['cloth', 'Hustě tkaná látka nebo kávový filtr a gumička'], ['pot', 'Hrnec a sítko'], ['thermo', 'Teploměr'], ['bottles', 'Lahve s patentním uzávěrem, určené na perlivé nápoje'], ['funnel', 'Trychtýř'], ['ph', 'pH papírky (nejsou nutné, ale dodají jistotu)']],
    stepsNav: 'Kroky', prev: 'Zpět', next: 'Další krok', done: 'Hotovo, na začátek', stepOf: 'Krok {a} z {b}', reset: 'Začít novou várku',
    steps: {
      wake: { s: 'Rozběh', h: 'Probuď kulturu z lahve', time: '10 dní až 4 týdny', li: ['Uvař 250 ml čaje z 2 g listů nebo jednoho sáčku a rozmíchej v něm 20 g cukru.', 'Nech ho vychladnout pod 26 °C.', 'Přilij 500 ml nepasterizované kombuchy i s kalem ode dna.', 'Zakryj látkou, zajisti gumičkou a postav do stínu, kde je 22 až 27 °C.', 'Deset dní s tím nehýbej. Hotovo je, až tekutina ostře voní a chutná spíš jako ocet než jako pití.'], why: 'Na hladině se přitom udělá blána. Může být tenká, hrbolatá i děravá, na kráse nezáleží. Motorem je kyselá tekutina pod ní, a to je tvůj nový startér. Co na várku nespotřebuješ, nech si v záloze.' },
      clean: { s: 'Čistota', h: 'Umyj všechno, čeho se kombucha dotkne', time: '10 minut', li: ['Sklenici, sítko i lžíci umyj horkou vodou a saponátem.', 'Pořádně opláchni, ať nezůstane ani stopa po saponátu.', 'Umyj si ruce.'], why: 'Kvas ve skle. Kombucha je kyselá a z glazované keramiky nebo z obyčejného kovu může uvolňovat látky, které v pití nechceš.' },
      brew: { s: 'Čaj', h: 'Uvař silný sladký čaj', time: '15 minut', li: { black: ['Přiveď k varu asi {hot} vody.', 'Zalij {tea} černého čaje a nech 10 minut louhovat.', 'Čaj sceď a rozmíchej v něm {sugar} cukru.'], green: ['Přiveď k varu asi {hot} vody a nech ji pár minut stát, ať má kolem 80 °C.', 'Zalij {tea} zeleného čaje a nech 10 minut louhovat.', 'Čaj sceď a rozmíchej v něm {sugar} cukru.'], mix: ['Přiveď k varu asi {hot} vody a nech ji pár minut stát.', 'Zalij {tea} čaje, půl černého a půl zeleného, a nech 10 minut louhovat.', 'Čaj sceď a rozmíchej v něm {sugar} cukru.'] }, why: 'Cukr neubírej ani nenahrazuj sladidlem. Je to potrava pro kulturu, ne pro tebe. Funguje i oolong. Vyhni se earl greyi a dalším aromatizovaným čajům, oleje v nich kultuře nesvědčí.', timer: 'Spustit 10 minut', timerRun: 'Zbývá {t}, zastavit', timerDone: 'Čaj je vylouhovaný. Spustit znovu' },
      cool: { s: 'Chlazení', h: 'Počkej, až čaj vychladne', time: '1 až 3 hodiny', li: ['Čaj přelij do sklenice a dolij {cold} studené vody.', 'Změř teplotu. Směs bude mít pořád kolem 40 °C.', 'Pokračuj, až klesne na 26 °C nebo níž.'], why: 'Tady se vyplatí být trpělivý. Nad 32 °C kultura trpí a horký čaj ji zabije. Bez ní se do sklenice pustí plíseň.' },
      join: { s: 'Kultura', h: 'Přidej živou kulturu', time: '5 minut', li: { bottle: ['Do vychladlého čaje vlij {starter} startéru z rozběhu.', 'Čistou rukou přesuň i narostlou blánu. Když se potrhá, nic se neděje.', 'Zlehka zamíchej.'], scoby: ['Do vychladlého čaje vlij {starter} startéru.', 'Čistou rukou vlož houbu. Může plavat, klesnout i stát na boku.', 'Zlehka zamíchej.'] }, why: 'Startér čaj hned okyselí, a tím ho chrání před plísní. Proto ho nešiď. Pokud máš pH papírky, startér má mít nejvýš 4,0.' },
      cover: { s: 'Zakrytí', h: 'Zakryj, postav do stínu a spusť odpočet', time: '2 minuty', li: ['Zakryj hrdlo látkou a zajisti gumičkou. Víčko ne, kultura potřebuje vzduch.', 'Postav sklenici mimo přímé slunce, kde je 22 až 27 °C.', 'Nedávej ji do lednice. Chlad kulturu uspí.'], why: 'Řídká gáza nestačí, octomilky jí prolezou. V teplejší kuchyni, zhruba do 30 °C, kvasí kombucha rychleji, tak ji začni ochutnávat dřív.', start: 'Zakryto, dnes je den 0', started: 'Kvasí od {d}', cal: 'Přidat připomínky do kalendáře', undo: 'Změnit datum' },
      wait: { s: 'Kvašení', h: 'Čekej a od pátého dne ochutnávej', time: '5 až 10 dní', li: ['Prvních pět dní sklenici nech být.', 'Pak každý den naber čistým brčkem trochu zpod blány a ochutnej.', 'Až je příjemně nakyslá a jen lehce sladká, je hotovo.'], why: 'Pokud měříš pH, má spadnout na 4,2 nebo níž, ale ne pod 2,5. Když se ani po deseti dnech nepohne a čaj je stejně sladký jako na začátku, várku vylij.', today: 'Dnes je den {d}.', noStart: 'Odpočet ještě neběží. Spustíš ho v předchozím kroku, tady si zatím můžeš průběh jen projít.' },
      save: { s: 'Startér', h: 'Nejdřív odlož startér na příště', time: '5 minut', li: ['Do čisté sklenice odlij {starter} hotové kombuchy a vlož do ní houbu.', 'Zakryj látkou. Z tohohle uvaříš další várku.', 'Teprve zbytek je na pití.'], why: 'Houba vydrží ve startéru při pokojové teplotě několik týdnů. Do měsíce ji ale použij, nebo jí dopřej čerstvý sladký čaj. Když houby přibývají, založ jim vlastní sklenici se startérem a sladkým čajem. Budeš mít zálohu, i kdyby se várka nepovedla.' },
      second: { s: 'Bublinky', h: 'Dochuť ji a nech zperlivět', time: '2 až 4 dny', li: ['Na dno půllitrové lahve dej asi dvě lžíce ovoce nebo tři lžíce šťávy.', 'Dolij kombuchu a nech nahoře aspoň 2 cm volné.', 'Zavři a nech 2 až 4 dny při pokojové teplotě.', 'Jednou denně láhev nad dřezem opatrně pootevři. Když silně syčí, dej ji hned do lednice.'], why: 'Tlak je jediná opravdu nebezpečná část. Používej jen lahve na perlivé nápoje, hranaté ozdobné sklo může prasknout. Jednu láhev klidně nahraď PETkou: až ztvrdne, jsou hotové i ostatní.', pick: 'Vyber příchuť' },
      chill: { s: 'Pití', h: 'Vychlaď, otevři nad dřezem a na zdraví', time: 'aspoň 4 hodiny', li: ['Dej lahve do lednice. Chlad kvašení zbrzdí a bublinky se usadí v tekutině.', 'Otevírej pomalu, nad dřezem a hrdlem od obličeje.', 'Přeceď a pij. Zbytek nech v lednici a vypij zhruba do měsíce.'], why: 'V lahvi vzniká i trochu alkoholu, někdy přes jedno procento. Počítej s tím, když pak řídíš.' }
    },
    flavours: [['mango', 'Mango, limetka, máta', 'Šťavnaté a nejvíc bublinek'], ['rasp', 'Malina, růže', 'Jemná a květinová'], ['pine', 'Ananas, zázvor', 'Tropická a pálivá'], ['peach', 'Broskev, bazalka', 'Letní a voňavá'], ['pear', 'Hruška, kardamom', 'Měkká a kořeněná'], ['blue', 'Borůvka, levandule', 'Tmavá a výrazná'], ['ging', 'Malina, zázvor', 'Svěží, perlí pomaleji'], ['melon', 'Meloun, jalapeño', 'Sladká a ostrá']],
    ics: ['Kombucha: dnes poprvé ochutnat', 'Kombucha: den 10, nejvyšší čas stočit do lahví']
  },
  help: {
    h: 'Co vidíš ve sklenici?',
    p: 'Klepni na to, co tě trápí.',
    v: { ok: 'V pořádku', fix: 'Dá se napravit', bin: 'Vyhodit' },
    items: [
      ['film', 'ok', 'Hladká blána na hladině', 'To je nová houba. Může být průsvitná, béžová, hrbolatá i děravá. Důležité je, že je mokrá a lesklá.'],
      ['mould', 'bin', 'Suché chlupaté fleky', 'Plíseň. Bývá zelená, modrá, černá nebo jasně bílá, suchá a drží se nahoře. Neochutnávej, vylij všechno včetně houby a nádobí pořádně umyj. Začni s novou kulturou.'],
      ['yeast', 'ok', 'Hnědá vlákna', 'Kvasinky. Visí pod blánou nebo leží na dně a jsou známkou, že kultura pracuje. Jestli ti vadí, přeceď je.'],
      ['sunk', 'ok', 'Houba klesla ke dnu', 'Nevadí. Může plavat, stát na boku i ležet dole. Nová blána vyroste na hladině tak jako tak.'],
      ['sweet', 'fix', 'Pořád je moc sladká', 'Dej jí víc času a každý den ochutnej. Zkontroluj teplotu, pod 20 °C se kvašení hodně vleče.'],
      ['sour', 'fix', 'Je kyselá jako ocet', 'Kvasila moc dlouho nebo v teple. Použij ji jako silný startér a příště stoč o pár dní dřív.'],
      ['flat', 'fix', 'Nemá bublinky', 'Přidej do lahve sladší ovoce nebo trochu šťávy, zkontroluj těsnění a nech ji o den déle v teple.']
    ]
  },
  src: {
    h: 'Z čeho vycházíme',
    p: 'Základem byl tištěný manuál k sadě Oppio Kombucha Kit PRO a video youtubera LifebyMikeG, ze kterého je i tip s lahví z obchodu. Obojí jsme porovnali s doporučeními amerických univerzit a s dalšími recepty. V něčem radíme jinak:',
    diff: [
      ['Méně čaje, delší louhování.', 'Manuál louhuje 20 g čaje v 70 °C jen 3 minuty. Většina receptů bere 5 až 8 g na litr a 10 až 15 minut, tak to děláme i my.'],
      ['Méně cukru na rozběh.', 'Video dává do dvou hrnků čaje půl hrnku cukru. Jiné návody si vystačí s lžící až dvěma na hrnek a s větším podílem hotové kombuchy, takže směs je od začátku kyselejší.'],
      ['Bio není podmínka.', 'Video ho má za nutnost. Ostatní návody chtějí hlavně nepasterizovanou kombuchu bez příchuti.'],
      ['Teplejší druhé kvašení.', 'Manuál posílá lahve na chladnější místo. Většina zdrojů radí pokojovou teplotu a do lednice až potom.'],
      ['Alkohol není jen stopový.', 'Měření ukazují, že i kupovaná kombucha mívá přes 1 %.'],
      ['Houba není podmínka.', 'Kultura žije i v tekutině. V laboratoři narostla nová blána jen z hotové kombuchy a sladkého čaje.']
    ],
    listH: 'Zdroje', foot: 'Stránka nenahrazuje radu lékaře. Barvy vycházejí ze vzorníku Pantone TCX: Eden, Green Tea, Sylvan Green, Black Coffee a Raspberry.'
  }
},

en: {
  title: 'Kombucha at home',
  desc: 'An interactive guide to homemade kombucha. Start with a SCOBY, or with nothing but a bottle of unpasteurised kombucha from the shop.',
  nav: { effects: 'Benefits', history: 'History', facts: 'Did you know?', brew: 'Guide', help: 'Help' },
  langLabel: 'Přepnout do češtiny',
  hero: {
    h: 'Kombucha is tea you leave alone for a week.',
    p: 'You need tea, sugar, a jar and a little live culture. You don’t have to buy a SCOBY: a bottle of unpasteurised kombucha from the shop will do.',
    cta: 'Start brewing', resume: 'Continue, day {d}', slider: 'Day of fermentation', day: 'Day {d}',
    sweet: 'Sweetness', sour: 'Acidity', note: 'A rough guide at 24 °C. A cooler kitchen takes longer.',
    phases: [
      [0, 'Sweet tea', 'So far it’s just sweetened tea with starter. The yeasts are only getting going on the sugar.'],
      [2, 'Nothing to see', 'That’s normal. Yeasts are splitting the sugar and bacteria are starting to turn it into acids.'],
      [4, 'The first film', 'A thin, see-through skin appears on the surface. This is a new SCOBY forming.'],
      [6, 'Time to taste', 'Sweetness fades and acidity moves in. From day five, taste it daily.'],
      [8, 'Right for most people', 'Sweet and sour are in balance. Once you like it, bottle it.'],
      [11, 'Properly sour', 'Still drinkable. It also makes a great strong starter.'],
      [14, 'Nearly vinegar', 'Too sharp to drink. Use it as starter or in a salad dressing.']
    ]
  },
  effects: {
    h: 'What kombucha may do for you',
    p: 'There are few human studies so far, and they are small. These are the ones worth knowing, with the number of people who took part.',
    gi: { h: 'A gentler sugar spike after a meal', p: 'Eleven healthy adults ate the same high-GI meal. With soda water it scored a glycaemic index of 86, with unpasteurised kombucha 68.', a: 'Meal and soda water', b: 'Meal and kombucha', src: 'Atkinson et al., 2023. 11 people, drinks in random order.' },
    glu: { h: 'A promising result in type 2 diabetes', p: 'After four weeks of 240 ml a day, average fasting glucose fell from 9.1 to 6.4 mmol/l. On placebo it went from 9.0 to 7.8, which was not statistically significant. This was a pilot, not a treatment.', src: 'Mendelson et al., 2023. 12 people.' },
    gut: { h: 'A small shift in the gut', p: 'After four weeks, kombucha drinkers had more of several gut bacteria that make short-chain fatty acids. Markers of inflammation did not change.', src: 'Ecklu-Mensah et al., 2024. 24 people, funded by a kombucha maker.' },
    sug: { h: 'Less sugar than a soft drink', p: 'Our recipe starts at about 5.7 g of sugar per 100 ml, and the culture eats part of that. Cola usually has around 10 to 11 g.', src: 'Calculated from the recipe on this page.' },
    no: { h: 'What kombucha can’t do', p: 'It doesn’t flush out toxins and it doesn’t cure cancer. A 2019 review went through 310 articles and found a single human study. Only a handful have been added since.' },
    skip: { h: 'Who should skip it', p: 'Anyone pregnant or breastfeeding, people with a weakened immune system, and those prone to acidosis. Home-brewed kombucha also contains some alcohol, so it isn’t for children or anyone avoiding alcohol. If you take medication or have a health condition, ask your doctor. Start with a glass of about 120 ml a day.' }
  },
  history: {
    h: 'A short history with a long legend',
    p: 'Plenty of stories are told about where kombucha comes from, and few have any proof. So each entry says whether it’s a legend or a record.',
    legend: 'Legend', record: 'Record', trad: 'Tradition',
    items: [
      ['about 220 BC', 'legend', 'The tea of immortality', 'A Chinese emperor is said to have drunk it. The story turns up in every other book, but nobody has produced a source from the time.'],
      ['414', 'legend', 'Doctor Kombu', 'A Korean physician named Kombu supposedly cured the Japanese emperor and gave the drink his name. Dictionaries think someone mixed up the word for seaweed tea.'],
      ['1913', 'record', 'Mistaken for a mushroom', 'German botanist Gustav Lindau describes a culture from Courland, in today’s Latvia, and takes it for a fungus. His colleague Lindner corrects him: it’s a mix of several microbes.'],
      ['after 1918', 'trad', 'Kombuča in Czechoslovakia', 'Legionnaires and diplomats are said to have brought it home. Households grow it until a rumour spreads that the mushroom also grows inside you. In 1928 the Czechoslovak mushroom hunters’ journal runs a piece titled “What is kombuča?”'],
      ['2010', 'record', 'Pulled from the shelves', 'US shops including Whole Foods temporarily withdraw kombucha. It had kept fermenting in the bottle and held more alcohol than a soft drink is allowed.']
    ]
  },
  facts: {
    h: 'Did you know that…',
    items: [
      ['sea', 'in Japan this name gets you a salty seaweed tea?', 'Kombu is kelp and cha means tea. The Japanese call our drink kōcha kinoko, or black tea mushroom.'],
      ['disc', 'the mushroom isn’t a mushroom?', 'The rubbery disc is cellulose spun by bacteria. They live in it together with yeasts, but they do just as well in the liquid underneath.'],
      ['sat', 'kombucha has spent 18 months in space?', 'The European Space Agency fixed dried culture to the outside of the ISS. The community was badly damaged, yet one cellulose-making species survived.'],
      ['jacket', 'you can make a jacket out of it?', 'Designer Suzanne Lee grows the film in sweet green tea, then dries it. It looks like leather, except that it soaks up rain.'],
      ['duo', 'the same pair is almost always behind it?', 'Scientists compared 103 cultures, mostly from North American brewers. The most common finds were the bacterium Komagataeibacter and the yeast Brettanomyces, which fans of sour Belgian beer also know.'],
      ['abv', 'even shop kombucha can top one per cent alcohol?', 'Nearly 700 samples were tested in Canada’s British Columbia and about a third were over 1%. It rises fastest in a sealed bottle left somewhere warm.']
    ]
  },
  brew: {
    h: 'Make your own',
    p: 'Choose what you’re starting from and how big your jar is. Amounts and steps adjust to match, and the page remembers where you left off.',
    pathQ: 'What do you have?',
    paths: {
      bottle: ['Just a bottle from the shop', 'Unpasteurised and unflavoured. The SCOBY grows by itself, which adds ten days to four weeks at the start.'],
      scoby: ['A SCOBY and starter', 'From a friend, a web shop or a kit. You can brew your first batch right away.']
    },
    volQ: 'Jar size', teaQ: 'Tea', teas: { black: 'Black', green: 'Green', mix: 'Half and half' },
    makes: 'Makes about {v} of finished kombucha.',
    needH: 'What you’ll need', needCount: '{a} of {b} ready', needIng: 'Ingredients', needGear: 'Equipment', needNot: 'What you can do without',
    label: { h: 'How to spot the right bottle', items: ['The label says unpasteurised, live or raw.', 'It’s unflavoured, with no added juice.', 'The shop keeps it in the fridge.', 'There’s sediment at the bottom or strands floating in it. That’s exactly what you want.'], note: 'Go for organic if you can. What decides it, though, is that the culture is alive.' },
    not: { bottle: ['A bought SCOBY. You’ll grow your own.', 'A starter kit.', 'Gloves. Well-washed hands are enough.'], scoby: ['Another SCOBY. One lasts for many batches.', 'Gloves. Well-washed hands are enough.', 'Vinegar instead of starter. It adds no live culture.'] },
    ing: {
      raw: ['Unpasteurised, unflavoured kombucha', '500 ml'],
      starterTea: ['Extra for waking it up: water, sugar, tea', '250 ml, 20 g, 2 g'],
      starter: ['Starter, meaning finished sour kombucha', '{x}'],
      disc: ['SCOBY', '1'],
      water: ['Water, filtered or boiled', '{x}'],
      tea: { black: ['Black tea, unflavoured', '{x}'], green: ['Green tea, unflavoured', '{x}'], mix: ['Black and green tea, unflavoured', '{x}'] },
      sugar: ['Sugar, white or cane', '{x}'],
      fruit: ['Fruit, herbs or spices for flavour', 'to taste']
    },
    gear: [['jar', 'A wide-mouthed {j} l glass jar'], ['cloth', 'Tightly woven cloth or a coffee filter, and a rubber band'], ['pot', 'A pot and a strainer'], ['thermo', 'A thermometer'], ['bottles', 'Swing-top bottles made for fizzy drinks'], ['funnel', 'A funnel'], ['ph', 'pH strips (optional, but reassuring)']],
    stepsNav: 'Steps', prev: 'Back', next: 'Next step', done: 'Done, back to the start', stepOf: 'Step {a} of {b}', reset: 'Start a new batch',
    steps: {
      wake: { s: 'Wake up', h: 'Wake the culture from the bottle', time: '10 days to 4 weeks', li: ['Brew 250 ml of tea from 2 g of leaves or one bag, and stir in 20 g of sugar.', 'Let it cool below 26 °C.', 'Pour in 500 ml of unpasteurised kombucha, sediment included.', 'Cover with cloth, secure with a rubber band and keep out of the sun at 22 to 27 °C.', 'Leave it still for ten days. It’s ready when the liquid smells sharp and tastes more like vinegar than a drink.'], why: 'A film forms on top meanwhile. It can be thin, lumpy or full of holes, and looks don’t matter. The engine is the sour liquid underneath, and that’s your new starter. Keep whatever the batch doesn’t use as a backup.' },
      clean: { s: 'Clean', h: 'Wash everything the kombucha will touch', time: '10 minutes', li: ['Wash the jar, strainer and spoon in hot water with washing-up liquid.', 'Rinse well, so no trace of soap is left.', 'Wash your hands.'], why: 'Ferment in glass. Kombucha is acidic and can draw things you don’t want to drink out of glazed ceramics or plain metal.' },
      brew: { s: 'Tea', h: 'Brew strong, sweet tea', time: '15 minutes', li: { black: ['Bring about {hot} of water to the boil.', 'Pour it over {tea} of black tea and steep for 10 minutes.', 'Strain, then stir in {sugar} of sugar.'], green: ['Bring about {hot} of water to the boil and let it stand for a few minutes, down to about 80 °C.', 'Pour it over {tea} of green tea and steep for 10 minutes.', 'Strain, then stir in {sugar} of sugar.'], mix: ['Bring about {hot} of water to the boil and let it stand for a few minutes.', 'Pour it over {tea} of tea, half black and half green, and steep for 10 minutes.', 'Strain, then stir in {sugar} of sugar.'] }, why: 'Don’t cut the sugar or swap in a sweetener. It’s food for the culture, not for you. Oolong works too. Avoid Earl Grey and other flavoured teas, whose oils don’t suit the culture.', timer: 'Start 10 minutes', timerRun: '{t} left, stop', timerDone: 'The tea is ready. Start again' },
      cool: { s: 'Cool', h: 'Wait for the tea to cool', time: '1 to 3 hours', li: ['Pour the tea into the jar and top up with {cold} of cold water.', 'Check the temperature. The mix will still be around 40 °C.', 'Carry on once it’s down to 26 °C or below.'], why: 'Patience pays here. Above 32 °C the culture suffers, and hot tea kills it. Without it, mould moves in.' },
      join: { s: 'Culture', h: 'Add the live culture', time: '5 minutes', li: { bottle: ['Pour {starter} of your new starter into the cooled tea.', 'With a clean hand, move the film across too. If it tears, that’s fine.', 'Stir gently.'], scoby: ['Pour {starter} of starter into the cooled tea.', 'With a clean hand, add the SCOBY. It can float, sink or stand on its side.', 'Stir gently.'] }, why: 'Starter makes the tea acidic straight away, which protects it from mould, so don’t skimp on it. If you have pH strips, the starter should read 4.0 or lower.' },
      cover: { s: 'Cover', h: 'Cover it, find some shade and start the clock', time: '2 minutes', li: ['Cover the mouth with cloth and secure it with a rubber band. No lid: the culture needs air.', 'Keep the jar out of direct sun at 22 to 27 °C.', 'Don’t put it in the fridge. Cold sends the culture to sleep.'], why: 'Loose gauze won’t do, as fruit flies crawl through it. In a warmer kitchen, up to about 30 °C, kombucha ferments faster, so start tasting sooner.', start: 'Covered, today is day 0', started: 'Fermenting since {d}', cal: 'Add reminders to calendar', undo: 'Change the date' },
      wait: { s: 'Ferment', h: 'Wait, and taste from day five', time: '5 to 10 days', li: ['Leave the jar alone for the first five days.', 'Then each day, draw a little from under the film with a clean straw and taste it.', 'When it’s pleasantly tart and only slightly sweet, it’s done.'], why: 'If you measure pH, it should drop to 4.2 or below, but not under 2.5. If nothing has moved after ten days and the tea is as sweet as at the start, pour it away.', today: 'Today is day {d}.', noStart: 'The clock isn’t running yet. Start it in the previous step. Until then you can preview the days here.' },
      save: { s: 'Starter', h: 'First, set aside starter for next time', time: '5 minutes', li: ['Pour {starter} of finished kombucha into a clean jar and put the SCOBY in it.', 'Cover with cloth. This makes your next batch.', 'Only the rest is for drinking.'], why: 'A SCOBY keeps in starter at room temperature for several weeks. Use it within a month, or give it fresh sweet tea. As SCOBYs pile up, give them a jar of their own with starter and sweet tea. You’ll have a backup if a batch goes wrong.' },
      second: { s: 'Fizz', h: 'Flavour it and let it turn fizzy', time: '2 to 4 days', li: ['Put about two tablespoons of fruit or three of juice into a half-litre bottle.', 'Top up with kombucha, leaving at least 2 cm free.', 'Close it and leave for 2 to 4 days at room temperature.', 'Once a day, ease the bottle open over the sink. If it hisses hard, put it straight in the fridge.'], why: 'Pressure is the one truly dangerous part. Only use bottles made for fizzy drinks, since square decorative glass can burst. Fill one plastic soda bottle too: when it feels hard, they’re all ready.', pick: 'Pick a flavour' },
      chill: { s: 'Drink', h: 'Chill, open over the sink and enjoy', time: 'at least 4 hours', li: ['Put the bottles in the fridge. Cold slows fermentation and settles the bubbles into the drink.', 'Open slowly, over the sink, pointing away from your face.', 'Strain and drink. Keep the rest chilled and finish it within about a month.'], why: 'Some alcohol forms in the bottle too, occasionally more than one per cent. Bear that in mind if you’re driving.' }
    },
    flavours: [['mango', 'Mango, lime, mint', 'Juicy, with the most fizz'], ['rasp', 'Raspberry, rose', 'Soft and floral'], ['pine', 'Pineapple, ginger', 'Tropical and hot'], ['peach', 'Peach, basil', 'Summery and fragrant'], ['pear', 'Pear, cardamom', 'Mellow and spiced'], ['blue', 'Blueberry, lavender', 'Dark and bold'], ['ging', 'Raspberry, ginger', 'Fresh, slower to fizz'], ['melon', 'Cantaloupe, jalapeño', 'Sweet and fiery']],
    ics: ['Kombucha: first tasting today', 'Kombucha: day 10, time to bottle it']
  },
  help: {
    h: 'What do you see in the jar?',
    p: 'Tap whatever is worrying you.',
    v: { ok: 'All fine', fix: 'Can be fixed', bin: 'Throw it out' },
    items: [
      ['film', 'ok', 'A smooth film on top', 'That’s a new SCOBY. It can be see-through, beige, lumpy or full of holes. What matters is that it’s wet and shiny.'],
      ['mould', 'bin', 'Dry, fuzzy patches', 'Mould. It’s green, blue, black or bright white, dry, and sits on top. Don’t taste it. Throw out everything including the SCOBY, wash your kit thoroughly and start with a new culture.'],
      ['yeast', 'ok', 'Brown strands', 'Yeast. It hangs under the film or settles at the bottom, and shows the culture is working. Strain it out if it bothers you.'],
      ['sunk', 'ok', 'The SCOBY sank', 'No problem. It can float, stand on its side or lie at the bottom. A new film will grow on the surface anyway.'],
      ['sweet', 'fix', 'Still too sweet', 'Give it more time and taste daily. Check the temperature: below 20 °C fermentation really drags.'],
      ['sour', 'fix', 'As sour as vinegar', 'It fermented too long or too warm. Use it as a strong starter and bottle a few days earlier next time.'],
      ['flat', 'fix', 'No bubbles', 'Add sweeter fruit or a little juice to the bottle, check the seal and give it another day in the warm.']
    ]
  },
  src: {
    h: 'What this is based on',
    p: 'We started from the printed manual of the Oppio Kombucha Kit PRO and a video by LifebyMikeG, which is also where the shop-bottle tip comes from. We compared both with US university extension advice and other recipes. In a few places we suggest something different:',
    diff: [
      ['Less tea, steeped longer.', 'The manual steeps 20 g at 70 °C for just 3 minutes. Most recipes use 5 to 8 g per litre for 10 to 15 minutes, so we do too.'],
      ['Less sugar to wake the culture.', 'The video puts half a cup of sugar in two cups of tea. Other guides manage with one or two tablespoons per cup and a larger share of finished kombucha, so the mix is more acidic from the start.'],
      ['Organic is optional.', 'The video treats it as a must. Other guides mainly ask for unpasteurised and unflavoured.'],
      ['A warmer second fermentation.', 'The manual sends bottles somewhere cooler. Most sources say room temperature first, fridge after.'],
      ['Alcohol isn’t just a trace.', 'Measurements show that even shop kombucha can exceed 1%.'],
      ['The SCOBY is optional.', 'The culture lives in the liquid too. In the lab, a new film grew from nothing but finished kombucha and sweet tea.']
    ],
    listH: 'Sources', foot: 'This page doesn’t replace medical advice. Colours are based on Pantone TCX: Eden, Green Tea, Sylvan Green, Black Coffee and Raspberry.'
  }
}
};

/* [label, url] */
const SOURCES = [
  ['LifebyMikeG: Brewing 10 Bottles of Kombucha for the Price of One?', 'https://www.youtube.com/watch?v=lq-yNxMB8Do'],
  ['Oppio Kombucha Kit PRO, tištěný manuál / printed manual', ''],
  ['Virginia Tech Extension: Kombucha, FST-297', 'https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/FST/FST-297/FST-297.html'],
  ['University of Georgia Extension: What’s the Word on Homemade Kombucha?', 'https://fieldreport.caes.uga.edu/publications/C1312/whats-the-word-on-homemade-kombucha/'],
  ['University of Maine: NCHFP Kombucha Recipe', 'https://extension.umaine.edu/food-health/resource/national-center-for-home-food-preservation-kombucha-recipe'],
  ['Michigan State University: Food safety aspects of kombucha', 'https://www.canr.msu.edu/news/food-safety-aspects-of-kombucha'],
  ['American Homebrewers Association: Basic Kombucha', 'https://homebrewersassociation.org/homebrew-recipe/basic-kombucha/'],
  ['Healthline: Kombucha SCOBY', 'https://www.healthline.com/nutrition/kombucha-scoby'],
  ['Atkinson 2023, Frontiers in Nutrition', 'https://www.frontiersin.org/articles/10.3389/fnut.2023.1036717/full'],
  ['Mendelson 2023, Frontiers in Nutrition', 'https://www.frontiersin.org/articles/10.3389/fnut.2023.1190248/full'],
  ['Ecklu-Mensah 2024, Scientific Reports', 'https://escholarship.org/uc/item/3bc9455b'],
  ['Kapp & Sumner 2019, Annals of Epidemiology', 'https://pubmed.ncbi.nlm.nih.gov/30527803/'],
  ['Frontiers in Microbiology 2021: kombucha biofilm', 'https://www.frontiersin.org/journals/microbiology/articles/10.3389/fmicb.2021.725379/pdf'],
  ['103 SCOBY (PMC)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8156240'],
  ['Smithsonian Folklife: The Cloudy Origins of Kombucha', 'https://folklife.si.edu/magazine/cloudy-origins-of-kombucha'],
  ['Merriam-Webster: kombucha', 'https://www.merriam-webster.com/dictionary/kombucha'],
  ['Reflex: Kombucha je zpátky', 'https://www.reflex.cz/clanek/jidlo-a-piti/84522/kombucha-je-zpatky-tajemna-houba-co-neni-houba-a-je-skvela-na-kocovinu.html'],
  ['ESA: Kombucha, ally for Moon and Mars', 'https://esa.int/Science_Exploration/Human_and_Robotic_Exploration/Kombucha_Ally_for_Moon_and_Mars'],
  ['CU Boulder: Kombucha chic', 'https://www.colorado.edu/today/2023/05/04/kombucha-chic-how-one-student-uses-microbes-and-time-grow-her-own-clothes'],
  ['Ethanol Concentration of Kombucha Teas in British Columbia, 2021', 'https://pubmed.ncbi.nlm.nih.gov/34143179/']
];
