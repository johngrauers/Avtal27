import { useState, useEffect } from "react";

// ─── PHASES ───────────────────────────────────────────────────────────
const PHASES = [
  { id: "krav",        title: "Fas 1: Kravväxling",              date: "December 2026",    emoji: "📋", description: "Parterna lämnar in sina formella yrkanden. Tonen sätts för hela förhandlingen." },
  { id: "analys",      title: "Fas 2: Konjunkturanalys",          date: "Januari 2027",     emoji: "📊", description: "KI presenterar sin rapport. Vem tolkar siffrorna till sin fördel?" },
  { id: "forhandling1",title: "Fas 3: Första förhandlingsrundan", date: "Februari 2027",    emoji: "🗣️", description: "Parterna möts vid förhandlingsbordet. Positionerna prövas." },
  { id: "mediakrig",   title: "Fas 4: Opinionsbildning",          date: "Tidig mars 2027",  emoji: "📺", description: "Förhandlingarna läcker till pressen. Vem vinner opinionen?" },
  { id: "forhandling2",title: "Fas 5: Förhandlingsoffensiv",      date: "10–20 mars 2027",  emoji: "⚡", description: "Intensifierade förhandlingar. Kompromisser prövas och förkastas." },
  { id: "krismote",    title: "Fas 6: Kris och medling",          date: "21–30 mars 2027",  emoji: "⚖️", description: "Riksmediationsinstitutet kallas in. Allt hänger på en tråd." },
  { id: "slutspurt",   title: "Fas 7: Slutspurten",               date: "31 mars 2027",     emoji: "🚨", description: "Kl 23.00. Deadline om en timme. Sista budet avgör allt." },
  { id: "resultat",    title: "Avtal klart!",                     date: "1 april 2027",     emoji: "🤝", description: "Förhandlingarna är avslutade. Märket är satt." },
];

// ─── UNION CHOICES ────────────────────────────────────────────────────
const UNION_CHOICES = {
  krav: {
    question: "Vilka krav lägger du på bordet?",
    context: "Det senaste märket (2025) landade på 6,4% på två år. Inflationen har sjunkit men medlemmarna vill se reallöneökning. Arbetsgivarna hävdar att global osäkerhet kräver återhållsamhet.",
    options: [
      {
        id:"a", label:"Maximalt tryck", emoji:"🔥",
        text:"Kräv 4,5% år 1, 4% år 2, två dagars arbetstidsförkortning och utökat medbestämmande",
        effect:{ wage:2, hours:2, influence:2, trust:-2 },
        consequence:"Lön +2 · Arbetstid +2 · Inflytande +2 · Förtroende −2",
        result:"Facket visar muskler och medierna jublar. Men arbetsgivarna kallar kraven 'verklighetsfrämmande' och förhandlingsklimatet kyls direkt. Höga startkrav ger dig förhandlingsutrymme — men kostar förtroende du kan behöva senare.",
      },
      {
        id:"b", label:"Realistiska krav", emoji:"⚖️",
        text:"Kräv 3,6% år 1, 3,2% år 2 och en dags arbetstidsförkortning",
        effect:{ wage:1, hours:1, influence:1, trust:1 },
        consequence:"Lön +1 · Arbetstid +1 · Inflytande +1 · Förtroende +1",
        result:"Klokt och professionellt. Arbetsgivarsidan nickar och säger att 'det finns något att arbeta med'. Du bygger förtroende men ger dig lite förhandlingsutrymme — varje sänkning framöver syns tydligt.",
      },
      {
        id:"c", label:"Strategisk prioritering", emoji:"🧠",
        text:"Lägg lönen på 3,2%, men förklara att arbetstidsförkortning är ett absolut, icke-förhandlingsbart krav",
        effect:{ wage:0, hours:3, influence:1, trust:1 },
        consequence:"Lön +0 · Arbetstid +3 · Inflytande +1 · Förtroende +1",
        result:"Arbetsgivarsidan tolkar de låga lönekraven som svaghet — men arbetstidsfrågan hamnar omedelbart i centrum. En riskabel strategi som kan ge stor utdelning på just den frågan, men lämnar lönen exponerad.",
      },
    ],
  },
  analys: {
    question: "KI:s rapport är tvetydig. Hur använder du den?",
    context: "Konjunkturinstitutet visar: exportindustrin stabil med god lönsamhet, men geopolitisk oro och svagare europeisk tillväxt skapar osäkerhet. Arbetsgivarna väljer att betona riskerna.",
    options: [
      {
        id:"a", label:"Lyft lönsamhetssiffrorna", emoji:"📈",
        text:"Presentera industrins rekordhöga vinster och visa att löntagarnas andel av produktivitetsökningen faktiskt minskat",
        effect:{ wage:2, hours:0, influence:1, trust:0 },
        consequence:"Lön +2 · Arbetstid +0 · Inflytande +1 · Förtroende +0",
        result:"Arbetsgivarsidan tvingas byta argument och kan inte längre gömma sig bakom 'bristande utrymme'. Din trovärdighet i lönefrågan stärks. Däremot tar du inte ställning till arbetstidsfrågan — den halkar ner på agendan.",
      },
      {
        id:"b", label:"Erkänn osäkerheten, håll linjen", emoji:"🌍",
        text:"Säg att du förstår att omvärlden är osäker — men att det inte kan vara löntagarna som alltid ska bära den risken",
        effect:{ wage:1, hours:1, influence:0, trust:2 },
        consequence:"Lön +1 · Arbetstid +1 · Inflytande +0 · Förtroende +2",
        result:"Du vinner respekt för ärligheten och bygger förtroende. Arbetsgivarna är inte fientliga. Nackdelen: du sänker inte motståndet lika effektivt som om du hade attackerat deras siffror direkt.",
      },
      {
        id:"c", label:"Mobilisera på golvet", emoji:"✊",
        text:"Strunta i rapporten — håll möten på arbetsplatserna och samla namnlistor som stöd för era krav",
        effect:{ wage:1, hours:2, influence:2, trust:-1 },
        consequence:"Lön +1 · Arbetstid +2 · Inflytande +2 · Förtroende −1",
        result:"Mobiliseringen skapar tryck underifrån och stärker din förhandlingsposition. Arbetsgivarna ser ett enat fack och nervositeten ökar. Men det uppfattas som konfrontativt — förtroendet tar en törn du måste reparera.",
      },
    ],
  },
  forhandling1: {
    question: "Arbetsgivarna erbjuder 2,8% och avfärdar arbetstidsförkortning. Hur svarar du?",
    context: "Tredje mötet. Arbetsgivarna hänvisar till konkurrens och pressade marginaler. Du vet att tre av fyra stora bolag redovisade rekordvinster senaste kvartalet. Motparten vet att du vet.",
    options: [
      {
        id:"a", label:"Konfrontera med fakta", emoji:"📰",
        text:"Lägg kvartalsrapporterna på bordet och fråga rakt ut hur 'pressade marginaler' rimmar med rekordvinster",
        effect:{ wage:2, hours:1, influence:1, trust:-1 },
        consequence:"Lön +2 · Arbetstid +1 · Inflytande +1 · Förtroende −1",
        result:"Arbetsgivarsidan tvingas byta argumentation och tappar mark. Ditt lönebud stärks. Men stämningen kyls märkbart — du har gjort motparten obekväm, och det minns de när samarbetet behövs.",
      },
      {
        id:"b", label:"Förhandla konstruktivt", emoji:"🤝",
        text:"Acceptera 3,2% som diskussionsgrund om arbetstidsförkortning läggs in som ett villkorat tillval",
        effect:{ wage:1, hours:2, influence:0, trust:2 },
        consequence:"Lön +1 · Arbetstid +2 · Inflytande +0 · Förtroende +2",
        result:"Förhandlingen börjar röra sig. Arbetsgivarsidan verkar genuint intresserade av att diskutera ett paket. Du tappar lite på lönen men öppnar dörren för arbetstidsförkortning — och bygger det förtroende du behöver i slutspurten.",
      },
      {
        id:"c", label:"Varsla om stridsåtgärder", emoji:"⚡",
        text:"Meddela att förbundsstyrelsen bemyndigat dig att varsla om strejk om inte budet höjs väsentligt",
        effect:{ wage:3, hours:1, influence:2, trust:-3 },
        consequence:"Lön +3 · Arbetstid +1 · Inflytande +2 · Förtroende −3",
        result:"Chockverkan! Arbetsgivarsidan bleknar och kallar krissamtal. Du får snabbt ett förbättrat bud. Men förtroendet rasar kraftigt — du har bränt broar och varje kommande fas blir svårare att navigera.",
      },
    ],
  },
  mediakrig: {
    question: "Förhandlingarna har läckt till pressen. Hur hanterar du medierna?",
    context: "Aftonbladets rubrik: 'Facket kräver arbetstidsförkortning — företagen varnar för varsel.' Du måste ta ställning till hur du kommunicerar utåt. Det påverkar opinionen och trycket på motparten.",
    options: [
      {
        id:"a", label:"Gå ut offensivt", emoji:"📢",
        text:"Håll presskonferens och berätta att löntagarna förtjänar sin del av tillväxten — med konkreta siffror",
        effect:{ wage:1, hours:1, influence:2, trust:0 },
        consequence:"Lön +1 · Arbetstid +1 · Inflytande +2 · Förtroende +0",
        result:"Opinionen svänger till fackets fördel. Politiker börjar kommentera och arbetsgivarna känner trycket. Ditt inflytande i förhandlingen ökar. Men du binder upp dig offentligt — det blir svårare att göra eftergifter utan att det syns.",
      },
      {
        id:"b", label:"Håll tyst om detaljerna", emoji:"🤫",
        text:"Kommentera kort att 'förhandlingarna pågår konstruktivt' och avslöja ingenting om positionerna",
        effect:{ wage:0, hours:0, influence:0, trust:2 },
        consequence:"Lön +0 · Arbetstid +0 · Inflytande +0 · Förtroende +2",
        result:"Arbetsgivarsidan uppskattar diskretion och förtroendet stärks påtagligt. Förhandlingsrummet förblir tryggt. Nackdel: du missar chansen att forma opinionen till din fördel.",
      },
      {
        id:"c", label:"Rikta kritik mot arbetsgivarna", emoji:"😤",
        text:"Låt intervjuer och sociala medier fyllas av berättelser om utbränd personal och orimliga arbetsvillkor",
        effect:{ wage:0, hours:2, influence:1, trust:-2 },
        consequence:"Lön +0 · Arbetstid +2 · Inflytande +1 · Förtroende −2",
        result:"Arbetstidsfrågan dominerar nyhetsflödet och arbetsgivarna pressas. Men kampanjen upplevs som ett angrepp snarare än en förhandling — förtroendet faller och motparten svarar med hårdare positioner.",
      },
    ],
  },
  forhandling2: {
    question: "Arbetsgivarna lägger ett paketbud. Hur reagerar du?",
    context: "Paketbudet: 3,1% år 1 + 2,8% år 2, arbetstidsförkortning om 0,5 dag men med full arbetsgivarstyrning av när den tas ut. Det är mer än det första budet — men långt från dina krav.",
    options: [
      {
        id:"a", label:"Avvisa och kräv mer", emoji:"👎",
        text:"Förklara att budet är otillräckligt och kräv minst 3,4% år 1 och självbestämmande i arbetstidsförkortningen",
        effect:{ wage:2, hours:1, influence:1, trust:-1 },
        consequence:"Lön +2 · Arbetstid +1 · Inflytande +1 · Förtroende −1",
        result:"Arbetsgivarsidan biter ihop men lägger ett nytt, marginellt förbättrat bud. Du håller trycket uppe men riskerar att förhandlingarna låser sig — och du förbrukar lite av det förtroende du kan behöva i slutspurten.",
      },
      {
        id:"b", label:"Motbud med prioriteringar", emoji:"🎯",
        text:"Acceptera lönenivån som bas men kräv att arbetstidsförkortningen förvaltas av de anställda, inte arbetsgivaren",
        effect:{ wage:0, hours:3, influence:2, trust:1 },
        consequence:"Lön +0 · Arbetstid +3 · Inflytande +2 · Förtroende +1",
        result:"Klokt val. Arbetsgivarna accepterar lönenivån och arbetstidsfrågan hamnar i fokus. Du stärker både arbetstid och inflytande markant. Löneutrymmet utnyttjas inte fullt ut — men du kan reparera det i slutspurten.",
      },
      {
        id:"c", label:"Acceptera som grund", emoji:"✅",
        text:"Signalera att paketet kan ligga till grund för ett avtal om ett par justeringar görs",
        effect:{ wage:0, hours:0, influence:0, trust:2 },
        consequence:"Lön +0 · Arbetstid +0 · Inflytande +0 · Förtroende +2",
        result:"Arbetsgivarsidan andas ut och förtroendet ökar starkt. Förhandlingarna lutar mot ett snabbt avslut. Men du har gett bort ditt förhandlingsutrymme utan att kräva tillräckligt i gengäld — slutresultatet riskerar att bli svagt.",
      },
    ],
  },
  krismote: {
    question: "Medlarna lägger ett förslag. Vad väljer du?",
    context: "Riksmediationsinstitutet har kallats in. Förslaget: 3,2% år 1 + 2,9% år 2, en halv dags arbetstidsförkortning i tidbank per år, partsgemensam förvaltning. Arbetsgivarna har accepterat. Nu är det din tur.",
    options: [
      {
        id:"a", label:"Acceptera med förstärkning", emoji:"📋",
        text:"Ja till ramen, men kräv att tidbanken utökas till en hel dag och förvaltas lokalt av de anställda",
        effect:{ wage:1, hours:2, influence:2, trust:1 },
        consequence:"Lön +1 · Arbetstid +2 · Inflytande +2 · Förtroende +1",
        result:"Medlarna välkomnar konstruktiviteten. Arbetsgivarna suckar men accepterar utökningen efter en timmes paus. Du lyfter både arbetstid och inflytande och behåller förtroendet inför slutspurten.",
      },
      {
        id:"b", label:"Kräv mer på lönen", emoji:"💰",
        text:"Acceptera arbetstidsförkortningen men kräv att löneökningen höjs till 3,4% år 1 innan du skriver på",
        effect:{ wage:2, hours:1, influence:0, trust:-1 },
        consequence:"Lön +2 · Arbetstid +1 · Inflytande +0 · Förtroende −1",
        result:"Riskabelt men möjligt. Medlarna trycker på arbetsgivarna som till slut går med på 3,3%. Du stärker lönen men förtroendet tar stryk — motparten uppfattar det som att du omförhandlar ett accepterat förslag.",
      },
      {
        id:"c", label:"Avvisa förslaget", emoji:"🚫",
        text:"Medlarnas förslag är otillräckligt — du kräver att förhandlingarna återupptas från grunden",
        effect:{ wage:0, hours:0, influence:0, trust:-3 },
        consequence:"Lön +0 · Arbetstid +0 · Inflytande +0 · Förtroende −3",
        result:"Kris! Medlarna är chockade. Arbetsgivarna varslar om lock-out. Medierna rapporterar om ett kollaps i förhandlingarna. Förtroendet raserar. Du har allt att vinna — och allt att förlora — i fas 7.",
      },
    ],
  },
  slutspurt: {
    question: "Kl 23.00 den 31 mars. Deadline om en timme.",
    context: "Arbetsgivarna har lagt ett slutbud: 3,2% + 3,0%, en dags arbetstidsförkortning i tidbank (varav 0,5 dag möjlig löneväxling), partsgemensam förvaltning. Ta det eller lämna det — medlarna ser på.",
    options: [
      {
        id:"a", label:"Skriv på", emoji:"✅",
        text:"Acceptera slutbudet — ett avtal i natt är bättre än strejk och förlorad goodwill",
        effect:{ wage:1, hours:1, influence:1, trust:2 },
        consequence:"Lön +1 · Arbetstid +1 · Inflytande +1 · Förtroende +2",
        result:"Kl 00:47 signeras avtalet. Industrins märke är satt för nästa period. Du levererar ett balanserat resultat med löneökning, arbetstidsförkortning och bevarat förtroende. Inte perfekt — men ett riktigt avtal.",
      },
      {
        id:"b", label:"Pressa ett sista krav", emoji:"🎲",
        text:"Skriv under om arbetstidsförkortningen höjs till 1,5 dagar — annars ingenting",
        effect:{ wage:0, hours:2, influence:1, trust:-2 },
        consequence:"Lön +0 · Arbetstid +2 · Inflytande +1 · Förtroende −2",
        result:"Högt spel på upploppet. Medlarna trycker på och arbetsgivarna ger motvilligt efter kl 01:30. Du vinner på arbetstiden — men förtroendet tar en ordentlig smäll. Motparten minns det till nästa avtal.",
      },
      {
        id:"c", label:"Gå ut i strejk", emoji:"✊",
        text:"Förkasta budet — ut i strejk och visa att facket inte nöjer sig med halvmesyrer",
        effect:{ wage:-2, hours:-2, influence:-1, trust:-3 },
        consequence:"Lön −2 · Arbetstid −2 · Inflytande −1 · Förtroende −3",
        result:"Strejk! Produktionen stannar. Politiken ingriper med tvångslag. Avtalet som till slut tecknas är sämre än slutbudet. Konflikten kostar facket både i poäng och i relation till arbetsgivarsidan — under lång tid framöver.",
      },
    ],
  },
};

// ─── EMPLOYER CHOICES ─────────────────────────────────────────────────
const EMPLOYER_CHOICES = {
  krav: {
    question: "Hur lägger du arbetsgivarnas yrkanden?",
    context: "Facken förväntas kräva minst 3,5% och arbetstidsförkortning. Styrelsen vill hålla kostnaderna nere. Det senaste märket (2025) var 6,4% på två år — det är referenspunkten alla jämför med.",
    options: [
      {
        id:"a", label:"Hård öppning", emoji:"🛡️",
        text:"Sätt taket på 2,0%, säg nej till all arbetstidsförkortning och kräv total frihet att förlägga arbetstiden",
        effect:{ wage:3, hours:3, flex:2, trust:-2 },
        consequence:"Lönekontroll +3 · Arbetstid +3 · Flexibilitet +2 · Förtroende −2",
        result:"Tydlig signal till styrelsen och marknaden. Facken reagerar med bestörtning och medierna skriver om 'arroganta arbetsgivare'. Du har maximalt förhandlingsutrymme — men klimatet blir fientligt från start.",
      },
      {
        id:"b", label:"Realistisk position", emoji:"📐",
        text:"Signalera att 3% är rimligt men att arbetstidsförkortning måste rymmas inom märket utan extra kostnad",
        effect:{ wage:1, hours:2, flex:2, trust:1 },
        consequence:"Lönekontroll +1 · Arbetstid +2 · Flexibilitet +2 · Förtroende +1",
        result:"Professionellt. Facken förstår att du menar allvar med kostnadsfrågan utan att vara konfrontativ. Du ger upp lite förhandlingsutrymme men bygger förtroende som gynnar dig i de tuffa faserna.",
      },
      {
        id:"c", label:"Öppna med flexerbjudandet", emoji:"🔄",
        text:"Signalera tidigt villighet att diskutera förkortning — om arbetsgivaren får full kontroll över förläggningen",
        effect:{ wage:0, hours:1, flex:3, trust:2 },
        consequence:"Lönekontroll +0 · Arbetstid +1 · Flexibilitet +3 · Förtroende +2",
        result:"Oväntat och klokt drag! Facket är förvånat men intresserat. Du stärker flexibiliteten markant och bygger förtroende. Nackdelen: du har signalerat att du accepterar förkortning i princip — det är svårt att backa från.",
      },
    ],
  },
  analys: {
    question: "KI:s rapport landar. Hur tolkar du den?",
    context: "Rapporten: god lönsamhet i exportindustrin men ökade kostnader och hårdnad konkurrens. Facket tänker lyfta vinstsiffrorna. Du måste ha ett svar redo.",
    options: [
      {
        id:"a", label:"Betona framtidsriskerna", emoji:"🌧️",
        text:"Lyft de geopolitiska riskerna, tullar och energikostnader — utrymmet kan se bra ut idag men inte imorgon",
        effect:{ wage:2, hours:1, flex:0, trust:0 },
        consequence:"Lönekontroll +2 · Arbetstid +1 · Flexibilitet +0 · Förtroende +0",
        result:"Facket ifrågasätter rimligheten men kan inte avfärda argumenten helt. Du etablerar ett narrativ om försiktighet. Nackdel: om ekonomin fortsätter bra ser du ut som en som överdrev riskerna.",
      },
      {
        id:"b", label:"Visa kostnadsmodellen", emoji:"📊",
        text:"Presentera en detaljerad beräkning av vad varje procentenhet löneökning kostar i konkurrenskraft och sysselsättning på fem års sikt",
        effect:{ wage:2, hours:2, flex:1, trust:1 },
        consequence:"Lönekontroll +2 · Arbetstid +2 · Flexibilitet +1 · Förtroende +1",
        result:"Siffror talar. Facket kan inte avfärda analysen och förhandlingen förankras i faktabaserad diskussion. Du stärker din position på både lön och arbetstid. Förtroendet ökar.",
      },
      {
        id:"c", label:"Fokusera på jobbtrygghet", emoji:"👷",
        text:"Argumentera för att höga avtalsnivåer skapar risk för varsel vid nästa konjunktursvacka",
        effect:{ wage:1, hours:1, flex:0, trust:-1 },
        consequence:"Lönekontroll +1 · Arbetstid +1 · Flexibilitet +0 · Förtroende −1",
        result:"Starkt argument i teorin — men facket har hört det förr och svarar att det 'alltid sägs och aldrig stämmer'. Förtroendet tar en törn och du vinner inte tillräckligt på argumentet.",
      },
    ],
  },
  forhandling1: {
    question: "Facket avvisar ditt bud och lägger ett motbud. Hur svarar du?",
    context: "Fjärde mötet. Facket hänvisar till rekordvinster och hävdar att 2,8% 'inte ens håller för inflationen'. De kräver 3,6% och ensidig kontroll över arbetstidsförkortningen.",
    options: [
      {
        id:"a", label:"Kompromissa strategiskt", emoji:"🤝",
        text:"Lyft budet till 3,1% men koppla det till att arbetstidsförkortning förläggs efter produktionsbehov",
        effect:{ wage:-1, hours:2, flex:2, trust:1 },
        consequence:"Lönekontroll −1 · Arbetstid +2 · Flexibilitet +2 · Förtroende +1",
        result:"Förhandlingen rör sig framåt. Du ger på lönen men knyter en viktig princip till arbetstidsförkortningen. Facket är inte nöjt — men de förhandlar vidare. Förtroendet stärks.",
      },
      {
        id:"b", label:"Ifrågasätt vinstsiffrorna", emoji:"🔍",
        text:"Visa att vinsterna är ojämnt fördelade och att exportmarginaler under press gör bilden mer komplex",
        effect:{ wage:2, hours:1, flex:1, trust:0 },
        consequence:"Lönekontroll +2 · Arbetstid +1 · Flexibilitet +1 · Förtroende +0",
        result:"Facket tvingas nyansera sin argumentation. Du vinner retoriskt och håller bättre kontroll på löneutvecklingen. Förtroendet påverkas inte — men du har inte rört dig mot ett avtal heller.",
      },
      {
        id:"c", label:"Håll linjen hårt", emoji:"🗿",
        text:"Upprepa budet oförändrat och vänta på att facket sänker sina krav",
        effect:{ wage:2, hours:2, flex:1, trust:-2 },
        consequence:"Lönekontroll +2 · Arbetstid +2 · Flexibilitet +1 · Förtroende −2",
        result:"Stonewalling. Klimatet kyls kraftigt och fackets förhandlare lämnar mötet i protest. Du håller positionerna — men riskerar en fullständig låsning som kan kosta mer i slutändan.",
      },
    ],
  },
  mediakrig: {
    question: "Facket driver en mediekampanj. Hur svarar du?",
    context: "Fackliga företrädare fyller sociala medier med berättelser om utbränd personal. Politiker börjar kommentera. Stämningen i opinionen är otvetydigt på fackets sida. Du måste agera.",
    options: [
      {
        id:"a", label:"Motoffensiv med fakta", emoji:"📊",
        text:"Publicera en rapport om industrins bidrag till välfärden och varför konkurrenskraften måste värnas",
        effect:{ wage:1, hours:1, flex:1, trust:0 },
        consequence:"Lönekontroll +1 · Arbetstid +1 · Flexibilitet +1 · Förtroende +0",
        result:"Rapporten får visst genomslag i affärsmedia. Du skapar en motberättelse men når inte ut lika brett som fackets kampanj. Positionerna stärks marginellt och förtroendet påverkas inte.",
      },
      {
        id:"b", label:"Håll låg profil", emoji:"🤐",
        text:"Kommentera medialt att 'förhandlingarna pågår och att ni respekterar processen'",
        effect:{ wage:0, hours:0, flex:0, trust:2 },
        consequence:"Lönekontroll +0 · Arbetstid +0 · Flexibilitet +0 · Förtroende +2",
        result:"Fackets kampanj tappar delvis luft när den inte möts av moteld. Förtroendet i förhandlingsrummet ökar. Du förlorar medialt men bevarar förhandlingsutrymmet.",
      },
      {
        id:"c", label:"Varna för konsekvenser", emoji:"⚠️",
        text:"Låt VD:ar i branschen gå ut och säga att 'för höga avtal riskerar jobb'",
        effect:{ wage:2, hours:1, flex:0, trust:-2 },
        consequence:"Lönekontroll +2 · Arbetstid +1 · Flexibilitet +0 · Förtroende −2",
        result:"Medierna rubricerar det som 'hot mot anställda' och facket svarar med ännu högre krav. Du stärker lönepositionen på pappret men förtroendet rasar — och situationen spär på konflikten.",
      },
    ],
  },
  forhandling2: {
    question: "Facket lägger ett nytt paketbud. Hur hanterar du det?",
    context: "Fackets paket: 3,4% år 1, 3,0% år 2, en dag förkortning med självbestämmande. Det är en sänkning från deras startkrav — men fortfarande för högt för din styrelse.",
    options: [
      {
        id:"a", label:"Koppla ihop paketet", emoji:"📦",
        text:"Acceptera 3,2% + 2,9% och erbjud arbetstidsförkortning om arbetsgivaren styr förläggningen vid produktionstoppar",
        effect:{ wage:1, hours:1, flex:3, trust:1 },
        consequence:"Lönekontroll +1 · Arbetstid +1 · Flexibilitet +3 · Förtroende +1",
        result:"Kreativt paket! Facket är tveksamt men ser möjligheter. Du stärker flexibiliteten markant — det viktiga operativa målet. Förtroendet håller. Förhandlingarna rör sig mot ett avslut.",
      },
      {
        id:"b", label:"Kräv att kostnaden ryms", emoji:"💹",
        text:"Säg ja till arbetstidsförkortning om 0,5 dag men kräv att lönen justeras ner så att totalkostnaden ligger inom 3,0%",
        effect:{ wage:2, hours:1, flex:1, trust:-1 },
        consequence:"Lönekontroll +2 · Arbetstid +1 · Flexibilitet +1 · Förtroende −1",
        result:"Facket är irriterat men inser att alternativet är sämre. Du håller kostnadsnivån men förtroendet tar stryk — fackets förhandlare uppfattar det som att du alltid hittar ett nytt hinder.",
      },
      {
        id:"c", label:"Avvisa utan motbud", emoji:"🚫",
        text:"Förklara att budet är oacceptabelt och kräv att facket återkommer med ett mer realistiskt förslag",
        effect:{ wage:2, hours:2, flex:1, trust:-3 },
        consequence:"Lönekontroll +2 · Arbetstid +2 · Flexibilitet +1 · Förtroende −3",
        result:"Facket tappar tålamodet. Förtroendet faller dramatiskt. Risk för att förhandlingarna havererar helt och medlare måste kallas in i förtid. Du håller positionerna men allt blir svårare.",
      },
    ],
  },
  krismote: {
    question: "Medlarna lägger ett förslag. Hur ställer du dig?",
    context: "Medlarförslaget: 3,2% år 1 + 2,9% år 2, en halv dags arbetstidsförkortning i tidbank per år, partsgemensam förvaltning. Facket har accepterat i princip. Nu är det din tur.",
    options: [
      {
        id:"a", label:"Acceptera med villkor", emoji:"📝",
        text:"Ja till ramen, men kräv att arbetsgivaren kan senarelägga uttag av tidbanken vid produktionstoppar",
        effect:{ wage:0, hours:0, flex:3, trust:1 },
        consequence:"Lönekontroll +0 · Arbetstid +0 · Flexibilitet +3 · Förtroende +1",
        result:"Pragmatiskt och klokt. Medlarna välkomnar det och facket accepterar efter diskussion. Du maximerar flexibiliteten utan att riva upp det accepterade paketet. Förtroendet håller.",
      },
      {
        id:"b", label:"Pressa ner lönen", emoji:"💹",
        text:"Acceptera arbetstidsförkortningen men kräv att löneökningen sänks till 3,0% år 1 mot medlarförslaget 3,2%",
        effect:{ wage:2, hours:0, flex:0, trust:-2 },
        consequence:"Lönekontroll +2 · Arbetstid +0 · Flexibilitet +0 · Förtroende −2",
        result:"Facket rasar. Du omförhandlar ett paket de redan accepterat. Förtroendet faller kraftigt. Medlarna är missnöjda. Du kan vinna på lönen — men till ett högt pris i relationen.",
      },
      {
        id:"c", label:"Avvisa och begär nytt mandat", emoji:"❌",
        text:"Meddela att du måste återkomma till styrelsen för nytt mandat — förhandlingarna pausas",
        effect:{ wage:1, hours:0, flex:0, trust:-3 },
        consequence:"Lönekontroll +1 · Arbetstid +0 · Flexibilitet +0 · Förtroende −3",
        result:"Kris! Facket utropar stridsåtgärder. Riksmediationsinstitutet är frustrerat. Förtroendet raserar. Deadline är om dagar och du har backat förhandlingen flera steg. Allt avgörs nu i fas 7.",
      },
    ],
  },
  slutspurt: {
    question: "Kl 22.30 den 31 mars. Du måste lägga ett slutbud.",
    context: "Styrelsen vill ha kostnadskontroll. Facket har mobiliserat sina medlemmar och medierna bevakar minutiöst. Medlarna väntar i nästa rum. Ditt bud avgör om det blir avtal eller konflikt.",
    options: [
      {
        id:"a", label:"Balanserat slutbud", emoji:"🤝",
        text:"Erbjud 3,2% + 3,0%, en dag förkortning i tidbank med rätt för arbetsgivaren att senarelägga vid produktionstoppar",
        effect:{ wage:1, hours:0, flex:2, trust:3 },
        consequence:"Lönekontroll +1 · Arbetstid +0 · Flexibilitet +2 · Förtroende +3",
        result:"Balanserat och genomtänkt. Kl 00:47 signeras avtalet. Du levererar ett avtal som styrelsen accepterar och som håller relationen till facket intakt. Industrins märke är satt.",
      },
      {
        id:"b", label:"Håll linjen", emoji:"💪",
        text:"Stå fast: 3,0% + 2,8%, ingen arbetstidsförkortning alls och full arbetsgivarstyrning av övertid",
        effect:{ wage:3, hours:2, flex:3, trust:-3 },
        consequence:"Lönekontroll +3 · Arbetstid +2 · Flexibilitet +3 · Förtroende −3",
        result:"Facket avfärdar budet direkt. Medlarna kopplas in akut. Kl 03:15 — efter politisk press och hot om tvångslag — tecknas ett avtal som är sämre för dig än om du accepterat det balanserade budet. Pyrrhusseger.",
      },
      {
        id:"c", label:"Generöst för relationens skull", emoji:"🎁",
        text:"Lyft budet till 3,4% + 3,0% och acceptera partsgemensam förvaltning av förkortningen",
        effect:{ wage:-2, hours:-1, flex:1, trust:3 },
        consequence:"Lönekontroll −2 · Arbetstid −1 · Flexibilitet +1 · Förtroende +3",
        result:"Avtalet skrivs under med råge kl 00:10. Relationen till facket är utmärkt. Men styrelsen är djupt missnöjd — kostnaderna överstiger mandatet och du får förklara dig på nästa styrelsemöte.",
      },
    ],
  },
};

// ─── SCORE EVALUATOR ──────────────────────────────────────────────────
// Scores capped at 7 per key. 7 phases, avg ~1.5 gain = ~10.5 realistic max per key.
// Weighted totals, master requires 82%.
function evaluateScore(role, scores) {
  if (role === "union") {
    const raw = (scores.wage||0)*3 + (scores.hours||0)*3 + (scores.influence||0)*2 + (scores.trust||0)*2;
    const max = 7 * 10;
    return Math.min(100, Math.round((raw / max) * 100));
  } else {
    const raw = (scores.wage||0)*3 + (scores.hours||0)*3 + (scores.flex||0)*3 + (scores.trust||0)*2;
    const max = 7 * 11;
    return Math.min(100, Math.round((raw / max) * 100));
  }
}

function getGrade(pct) {
  if (pct >= 82) return { label:"Mästarförhandlare",    emoji:"🏆", color:"#FFD700", desc:"Exceptionellt resultat. Du behärskar varje dimension av förhandlingen." };
  if (pct >= 65) return { label:"Erfaren förhandlare",  emoji:"🥈", color:"#C0C0C0", desc:"Starkt resultat med tydliga styrkor — men något lämnades på bordet." };
  if (pct >= 45) return { label:"Godkänd förhandlare",  emoji:"📜", color:"#CD7F32", desc:"Ni kom i mål, men motparten fick mer än du." };
  return              { label:"Tillbaka till skolan",   emoji:"📚", color:"#888",    desc:"Förhandlingen gick snett i flera faser. Nästa avtal är om två år." };
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────
export default function Avtal27() {
  const [screen, setScreen] = useState("intro");
  const [role, setRole] = useState(null);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [scores, setScores] = useState({ wage:0, hours:0, influence:0, flex:0, trust:0 });
  const [prevScores, setPrevScores] = useState(null);
  const [history, setHistory] = useState([]);
  const [currentResult, setCurrentResult] = useState(null);
  const [currentConsequence, setCurrentConsequence] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
    const t = setTimeout(() => setAnimate(false), 500);
    return () => clearTimeout(t);
  }, [screen, phaseIndex]);

  const choices = role === "union" ? UNION_CHOICES : EMPLOYER_CHOICES;
  const currentPhase = PHASES[phaseIndex];
  const currentChoiceData = choices[currentPhase?.id];

  function handleChoice(option) {
    const newScores = { ...scores };
    Object.entries(option.effect).forEach(([k, v]) => {
      newScores[k] = Math.max(0, Math.min(7, (newScores[k] || 0) + v));
    });
    setPrevScores({ ...scores });
    setScores(newScores);
    setHistory([...history, { phase: currentPhase.title, choice: option.label, consequence: option.consequence, result: option.result }]);
    setCurrentResult(option.result);
    setCurrentConsequence(option.consequence);
    setShowResult(true);
  }

  function nextPhase() {
    setShowResult(false); setCurrentResult(null); setCurrentConsequence(null); setPrevScores(null);
    if (phaseIndex >= PHASES.length - 2) { setPhaseIndex(PHASES.length - 1); setScreen("result"); }
    else setPhaseIndex(phaseIndex + 1);
  }

  const score = evaluateScore(role, scores);
  const grade = getGrade(score);

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(160deg,#0a0a1a 0%,#0d1a2e 40%,#0a1a10 100%)", fontFamily:"'Georgia','Times New Roman',serif", color:"#e8e0d0", overflowX:"hidden" }}>
      {screen === "intro"      && <IntroScreen onStart={() => setScreen("roleSelect")} />}
      {screen === "roleSelect" && <RoleScreen onSelect={r => { setRole(r); setScreen("game"); }} />}
      {screen === "game" && currentChoiceData && (
        <GameScreen role={role} phase={currentPhase} phaseIndex={phaseIndex} choiceData={currentChoiceData}
          scores={scores} prevScores={prevScores} showResult={showResult}
          currentResult={currentResult} currentConsequence={currentConsequence}
          onChoice={handleChoice} onNext={nextPhase} animate={animate} />
      )}
      {screen === "result" && (
        <ResultScreen role={role} scores={scores} score={score} grade={grade} history={history}
          onRestart={() => { setScreen("intro"); setRole(null); setPhaseIndex(0);
            setScores({wage:0,hours:0,influence:0,flex:0,trust:0}); setHistory([]);
            setCurrentResult(null); setCurrentConsequence(null); setShowResult(false); setPrevScores(null); }} />
      )}
    </div>
  );
}

// ── INTRO ─────────────────────────────────────────────────────────────
function IntroScreen({ onStart }) {
  return (
    <div style={{ textAlign:"center", padding:"40px 24px", maxWidth:480, margin:"0 auto" }}>
      <div style={{ fontSize:72, marginBottom:8 }}>🏭</div>
      <div style={{ fontSize:48, fontWeight:900, letterSpacing:"-2px", background:"linear-gradient(135deg,#f5c842,#e87c2a)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", marginBottom:4 }}>AVTAL27</div>
      <div style={{ fontSize:13, letterSpacing:4, color:"#9ba", textTransform:"uppercase", marginBottom:24 }}>Industriförhandlingsspelet</div>
      <div style={{ background:"rgba(255,255,255,0.05)", borderRadius:16, padding:"20px", border:"1px solid rgba(255,255,255,0.1)", marginBottom:20, textAlign:"left" }}>
        <p style={{ margin:0, lineHeight:1.7, fontSize:15, color:"#c8d0c0" }}>
          Det är december 2026. Industrins kollektivavtal löper ut <strong style={{ color:"#f5c842" }}>31 mars 2027</strong>. Förhandlingarna måste vara avslutade <strong style={{ color:"#f5c842" }}>innan 1 april</strong> — annars riskerar Sverige en öppen arbetsmarknadskonflikt.
        </p>
        <p style={{ margin:"12px 0 0", lineHeight:1.7, fontSize:14, color:"#8a9a80" }}>
          7 förhandlingsfaser. Varje val har direkta konsekvenser — du ser dem direkt efter varje beslut.
        </p>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:20 }}>
        {[["💰","Löneökning"],["⏰","Arbetstid"],["🗓️","Flexibilitet"],["🤝","Förtroende"]].map(([e,t]) => (
          <div key={t} style={{ fontSize:13, color:"#8ba", display:"flex", gap:6, alignItems:"center", background:"rgba(255,255,255,0.03)", padding:"8px 10px", borderRadius:8 }}>
            <span style={{ fontSize:18 }}>{e}</span>{t}
          </div>
        ))}
      </div>
      <div style={{ fontSize:11, color:"#567", marginBottom:20, lineHeight:1.6 }}>Baserat på industriavtalets historia och avtalsrörelsen 2025.<br />Märket 2025: 6,4% på 2 år (3,4% + 3,0%)</div>
      <button onClick={onStart} style={bigBtn("#f5c842","#1a1005")}>Starta spelet →</button>
    </div>
  );
}

// ── ROLE SELECT ───────────────────────────────────────────────────────
function RoleScreen({ onSelect }) {
  return (
    <div style={{ padding:"40px 20px", maxWidth:480, margin:"0 auto" }}>
      <div style={{ textAlign:"center", marginBottom:32 }}>
        <div style={{ fontSize:13, color:"#9ba", letterSpacing:3, textTransform:"uppercase", marginBottom:8 }}>Välj din roll</div>
        <div style={{ fontSize:22, fontWeight:700, color:"#e8e0d0" }}>Vem förhandlar du för?</div>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
        <RoleCard emoji="👷‍♀️" title="Facket" subtitle="För löntagarna" color="#3a9e6a"
          goals={["✅ Hög löneökning","✅ Arbetstidsförkortning","✅ Ökat medbestämmande"]}
          onSelect={() => onSelect("union")} />
        <RoleCard emoji="💼" title="Arbetsgivaren" subtitle="För företagen" color="#4a6eb5"
          goals={["✅ Hålla nere lönekostnader","✅ Ingen arbetstidsförkortning","✅ Flexibel arbetstidsförläggning"]}
          onSelect={() => onSelect("employer")} />
      </div>
      <div style={{ marginTop:24, padding:"14px 18px", background:"rgba(255,200,80,0.08)", borderRadius:12, border:"1px solid rgba(255,200,80,0.2)" }}>
        <div style={{ fontSize:12, color:"#c8a060", lineHeight:1.6 }}>
          📜 <strong>Industriavtalet</strong> reglerar ca 500 000 industriarbetare. Det sätter märket — normen för hela arbetsmarknaden. Avtalet löper ut 31 mars och förhandlingarna måste vara klara innan 1 april.
        </div>
      </div>
    </div>
  );
}

function RoleCard({ emoji, title, subtitle, color, goals, onSelect }) {
  const [hover, setHover] = useState(false);
  return (
    <div onClick={onSelect} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ background: hover ? `rgba(${hexToRgb(color)},0.15)` : "rgba(255,255,255,0.04)", border:`2px solid ${hover ? color : "rgba(255,255,255,0.1)"}`, borderRadius:16, padding:"20px", cursor:"pointer", transition:"all 0.2s", transform: hover ? "scale(1.02)" : "scale(1)" }}>
      <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:14 }}>
        <div style={{ fontSize:44 }}>{emoji}</div>
        <div>
          <div style={{ fontSize:22, fontWeight:800, color }}>{title}</div>
          <div style={{ fontSize:13, color:"#789" }}>{subtitle}</div>
        </div>
      </div>
      {goals.map(g => <div key={g} style={{ fontSize:14, color:"#b0c0a8", marginBottom:5, paddingLeft:4 }}>{g}</div>)}
    </div>
  );
}

// ── GAME SCREEN ───────────────────────────────────────────────────────
function GameScreen({ role, phase, phaseIndex, choiceData, scores, prevScores, showResult, currentResult, currentConsequence, onChoice, onNext, animate }) {
  const isUnion = role === "union";
  const accentColor = isUnion ? "#3a9e6a" : "#4a6eb5";
  const totalPhases = PHASES.length - 1;

  return (
    <div style={{ maxWidth:480, margin:"0 auto", padding:"20px 16px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
        <div style={{ fontSize:13, color:accentColor, fontWeight:700 }}>{isUnion ? "👷‍♀️ Facket" : "💼 Arbetsgivaren"}</div>
        <div style={{ fontSize:12, color:"#678", letterSpacing:1 }}>{phase.date}</div>
        <div style={{ fontSize:12, color:"#567" }}>Fas {phaseIndex+1}/{totalPhases}</div>
      </div>
      <div style={{ height:4, background:"rgba(255,255,255,0.08)", borderRadius:4, marginBottom:20, overflow:"hidden" }}>
        <div style={{ height:"100%", width:`${(phaseIndex/(totalPhases-1))*100}%`, background:`linear-gradient(90deg,${accentColor},#f5c842)`, borderRadius:4, transition:"width 0.5s" }} />
      </div>
      <div style={{ background:"rgba(255,255,255,0.04)", border:`1px solid ${accentColor}44`, borderRadius:18, padding:"18px", marginBottom:16, opacity: animate?0:1, transform: animate?"translateY(10px)":"translateY(0)", transition:"all 0.4s" }}>
        <div style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
          <div style={{ fontSize:32 }}>{phase.emoji}</div>
          <div>
            <div style={{ fontSize:15, fontWeight:800, color:accentColor, marginBottom:3 }}>{phase.title}</div>
            <div style={{ fontSize:13, color:"#8a9a88", lineHeight:1.5 }}>{phase.description}</div>
          </div>
        </div>
      </div>
      <ScoreBar role={role} scores={scores} prevScores={prevScores} accentColor={accentColor} showDelta={showResult} />
      {!showResult ? (
        <>
          <div style={{ marginBottom:16 }}>
            <div style={{ fontSize:15, fontWeight:700, color:"#ddd", lineHeight:1.5, marginBottom:10 }}>🤔 {choiceData.question}</div>
            <div style={{ fontSize:13, color:"#6a8060", lineHeight:1.6, padding:"12px", background:"rgba(255,255,255,0.03)", borderRadius:10, borderLeft:`3px solid ${accentColor}` }}>{choiceData.context}</div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {choiceData.options.map(opt => <ChoiceButton key={opt.id} option={opt} accentColor={accentColor} onChoice={onChoice} />)}
          </div>
        </>
      ) : (
        <ResultCard result={currentResult} consequence={currentConsequence} accentColor={accentColor} onNext={onNext} />
      )}
    </div>
  );
}

function ChoiceButton({ option, accentColor, onChoice }) {
  const [hover, setHover] = useState(false);
  return (
    <div onClick={() => onChoice(option)} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ background: hover ? `rgba(${hexToRgb(accentColor)},0.12)` : "rgba(255,255,255,0.04)", border:`1px solid ${hover ? accentColor : "rgba(255,255,255,0.1)"}`, borderRadius:14, padding:"14px 16px", cursor:"pointer", transition:"all 0.18s", transform: hover?"scale(1.01)":"scale(1)" }}>
      <div style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
        <div style={{ fontSize:26, flexShrink:0 }}>{option.emoji}</div>
        <div style={{ flex:1 }}>
          <div style={{ fontSize:15, fontWeight:700, color: hover ? accentColor : "#ddd", marginBottom:4 }}>{option.label}</div>
          <div style={{ fontSize:13, color:"#8a9080", lineHeight:1.5, marginBottom:6 }}>{option.text}</div>
          <div style={{ fontSize:11, color:"#556655", fontStyle:"italic" }}>Möjlig effekt: {option.consequence}</div>
        </div>
      </div>
    </div>
  );
}

function ResultCard({ result, consequence, accentColor, onNext }) {
  const parts = consequence.split("·").map(s => s.trim()).filter(Boolean);
  return (
    <div style={{ background:`rgba(${hexToRgb(accentColor)},0.08)`, border:`1px solid ${accentColor}66`, borderRadius:16, padding:"18px" }}>
      <div style={{ fontSize:12, fontWeight:700, color:accentColor, marginBottom:10, letterSpacing:1, textTransform:"uppercase" }}>Konsekvens av ditt val</div>
      <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:14 }}>
        {parts.map((p,i) => {
          const isNeg = p.includes("−") || (p.includes("-") && !p.includes("+"));
          const isPos = !isNeg && (p.match(/\+[1-9]/));
          const bg  = isNeg ? "rgba(200,60,60,0.2)"  : isPos ? "rgba(60,158,106,0.2)"  : "rgba(255,255,255,0.06)";
          const col = isNeg ? "#e87070"               : isPos ? "#6fd4a0"               : "#aaa";
          return <div key={i} style={{ fontSize:12, fontWeight:700, background:bg, color:col, padding:"4px 10px", borderRadius:20, border:`1px solid ${col}44` }}>{p}</div>;
        })}
      </div>
      <div style={{ fontSize:13, color:"#c8d0c0", lineHeight:1.75, marginBottom:18, borderTop:"1px solid rgba(255,255,255,0.06)", paddingTop:14 }}>
        📰 {result}
      </div>
      <button onClick={onNext} style={bigBtn(accentColor,"#fff")}>Nästa fas →</button>
    </div>
  );
}

function ScoreBar({ role, scores, prevScores, accentColor, showDelta }) {
  const isUnion = role === "union";
  const items = isUnion
    ? [{ label:"Lön",          key:"wage",      emoji:"💰" },{ label:"Arbetstid",  key:"hours",     emoji:"⏰" },{ label:"Inflytande", key:"influence", emoji:"🗣️" },{ label:"Förtroende", key:"trust",     emoji:"🤝" }]
    : [{ label:"Lönekontroll", key:"wage",      emoji:"💰" },{ label:"Arbetstid",  key:"hours",     emoji:"⏰" },{ label:"Flexibilitet",key:"flex",      emoji:"📅" },{ label:"Förtroende", key:"trust",     emoji:"🤝" }];
  return (
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:16 }}>
      {items.map(({ label, key, emoji }) => {
        const val = scores[key] || 0;
        const prev = prevScores ? (prevScores[key] || 0) : val;
        const delta = val - prev;
        return (
          <div key={key} style={{ background:"rgba(255,255,255,0.04)", borderRadius:10, padding:"8px 10px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
              <div style={{ fontSize:11, color:"#678" }}>{emoji} {label}</div>
              {showDelta && delta !== 0 && (
                <div style={{ fontSize:11, fontWeight:700, color: delta>0 ? "#6fd4a0" : "#e87070" }}>{delta>0 ? `+${delta}` : delta}</div>
              )}
            </div>
            <div style={{ height:4, background:"rgba(255,255,255,0.1)", borderRadius:4, overflow:"hidden" }}>
              <div style={{ height:"100%", width:`${(val/7)*100}%`, background:accentColor, borderRadius:4, transition:"width 0.5s" }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── RESULT SCREEN ─────────────────────────────────────────────────────
function ResultScreen({ role, scores, score, grade, history, onRestart }) {
  const isUnion = role === "union";
  const accentColor = isUnion ? "#3a9e6a" : "#4a6eb5";
  return (
    <div style={{ maxWidth:480, margin:"0 auto", padding:"32px 16px" }}>
      <div style={{ textAlign:"center", marginBottom:24 }}>
        <div style={{ fontSize:64, marginBottom:8 }}>🤝</div>
        <div style={{ fontSize:28, fontWeight:900, color:"#f5c842", marginBottom:4 }}>Avtal klart!</div>
        <div style={{ fontSize:13, color:"#789", letterSpacing:2 }}>1 APRIL 2027 · KL 00:47</div>
      </div>
      <div style={{ background:"rgba(255,255,255,0.05)", border:`2px solid ${grade.color}44`, borderRadius:18, padding:"24px", marginBottom:20, textAlign:"center" }}>
        <div style={{ fontSize:48, marginBottom:8 }}>{grade.emoji}</div>
        <div style={{ fontSize:22, fontWeight:800, color:grade.color, marginBottom:6 }}>{grade.label}</div>
        <div style={{ fontSize:36, fontWeight:900, color:"#fff", marginBottom:6 }}>{score}%</div>
        <div style={{ fontSize:13, color:"#789", marginBottom:8 }}>Förhandlingsresultat som {isUnion ? "Fack" : "Arbetsgivare"}</div>
        <div style={{ fontSize:13, color:"#a0b090", lineHeight:1.5, fontStyle:"italic" }}>{grade.desc}</div>
      </div>
      <div style={{ background:"rgba(255,255,255,0.03)", borderRadius:14, padding:"16px", marginBottom:20 }}>
        <div style={{ fontSize:11, color:"#678", letterSpacing:2, marginBottom:12, textTransform:"uppercase" }}>Slutresultat</div>
        {(isUnion
          ? [["💰 Löneökning","wage"],["⏰ Arbetstidsförkortning","hours"],["🗣️ Medbestämmande","influence"],["🤝 Förtroende","trust"]]
          : [["💰 Lönekontroll","wage"],["⏰ Arbetstidsförläggning","hours"],["📅 Flexibilitet","flex"],["🤝 Förtroende","trust"]]
        ).map(([label, key]) => (
          <div key={key} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
            <div style={{ fontSize:13, color:"#a0b0a0" }}>{label}</div>
            <div style={{ display:"flex", gap:3 }}>
              {[1,2,3,4,5,6,7].map(i => <div key={i} style={{ width:12, height:12, borderRadius:2, background: i<=(scores[key]||0) ? accentColor : "rgba(255,255,255,0.1)" }} />)}
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginBottom:24 }}>
        <div style={{ fontSize:11, color:"#678", letterSpacing:2, marginBottom:12, textTransform:"uppercase" }}>Förhandlingslogg</div>
        {history.map((h,i) => (
          <div key={i} style={{ background:"rgba(255,255,255,0.03)", borderRadius:10, padding:"10px 12px", marginBottom:8, borderLeft:`2px solid ${accentColor}` }}>
            <div style={{ fontSize:11, color:accentColor, marginBottom:2, fontWeight:700 }}>{h.phase}</div>
            <div style={{ fontSize:11, color:"#789", marginBottom:4 }}>Val: <strong>{h.choice}</strong> — {h.consequence}</div>
            <div style={{ fontSize:12, color:"#9a9080", lineHeight:1.5 }}>{h.result}</div>
          </div>
        ))}
      </div>
      <button onClick={onRestart} style={bigBtn("#f5c842","#1a1005")}>🔄 Förhandla igen</button>
      <div style={{ textAlign:"center", marginTop:16, fontSize:11, color:"#456", lineHeight:1.6 }}>
        Avtal27 — baserat på industriavtalet och avtalsrörelsen 2025<br />Märket 6,4% (3,4% + 3,0%) på 2 år
      </div>
    </div>
  );
}

// ── HELPERS ───────────────────────────────────────────────────────────
function bigBtn(bg, fg) {
  return { display:"block", width:"100%", padding:"16px", fontSize:16, fontWeight:800, background:bg, color:fg, border:"none", borderRadius:14, cursor:"pointer", letterSpacing:0.5 };
}
function hexToRgb(hex) {
  return `${parseInt(hex.slice(1,3),16)},${parseInt(hex.slice(3,5),16)},${parseInt(hex.slice(5,7),16)}`;
}
