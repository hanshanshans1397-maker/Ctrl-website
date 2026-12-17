// Mini kvíz „Jaký je tvůj digitální typ?“.
// Body (points) se uživateli nikdy nezobrazují, slouží jen pro výpočet.
// Otázky jsou záměrně situační, aby nebylo na první pohled jasné, co se měří.
// Poslední otázka (slider) se skóruje zvlášť, viz scoreHours().

export const CHOICE_QUESTIONS = [
  {
    id: "charge",
    cs: "Uprostřed dne ti dojde baterka a nemáš nabíječku. Jaký je první pocit?",
    en: "Your battery dies mid-day and you have no charger. What is your first feeling?",
    answers: [
      { points: 0, cs: "Klid, možná i drobná úleva", en: "Calm, maybe even a bit of relief" },
      { points: 1, cs: "Trochu otravné, ale přežiju to", en: "A bit annoying, but I will live" },
      { points: 2, cs: "Neklid, pořád na to myslím", en: "Restless, it stays on my mind" },
      { points: 3, cs: "Hned řeším, kde nabíječku sehnat", en: "I immediately hunt for a charger" },
    ],
  },
  {
    id: "one-thing",
    cs: "Řekneš si: „Jen se na něco rychle kouknu.“ Jak to obvykle dopadne?",
    en: "You tell yourself: “I will just check one quick thing.” How does it usually go?",
    answers: [
      { points: 0, cs: "Kouknu se a odložím", en: "I check it and put the phone down" },
      { points: 1, cs: "Občas se zdržím o pár minut", en: "Sometimes I linger a few minutes" },
      { points: 2, cs: "Z toho bývá klidně půl hodiny", en: "It often turns into half an hour" },
      { points: 3, cs: "Zvednu hlavu a je pryč hodina", en: "I look up and an hour has vanished" },
    ],
  },
  {
    id: "bedtime",
    cs: "Je noc a jsi v posteli. Co se děje s telefonem?",
    en: "It is night and you are in bed. What happens with your phone?",
    answers: [
      { points: 0, cs: "Je mimo dosah, nabíjí se jinde", en: "Out of reach, charging elsewhere" },
      { points: 1, cs: "Rychle zkontroluju zprávy a usnu", en: "A quick check of messages, then sleep" },
      { points: 2, cs: "Chvíli scrolluju, dřív než usnu", en: "I scroll for a while before sleeping" },
      { points: 3, cs: "Scrolluju, dokud se mi nezavřou oči. Často déle, než chci", en: "I scroll until my eyes close, often longer than I mean to" },
    ],
  },
  {
    id: "boredom",
    cs: "Stojíš ve frontě a nic se neděje. Co uděláš?",
    en: "You are standing in a queue and nothing is happening. What do you do?",
    answers: [
      { points: 0, cs: "Rozhlížím se, přemýšlím, nechám hlavu odpočinout", en: "Look around and let my mind wander" },
      { points: 1, cs: "Někdy sáhnu po telefonu", en: "Sometimes I reach for my phone" },
      { points: 2, cs: "Telefon je venku skoro automaticky", en: "The phone is out almost automatically" },
      { points: 3, cs: "Mám ho v ruce dřív, než si vůbec uvědomím, že se nudím", en: "It is in my hand before I realise I am bored" },
    ],
  },
  {
    id: "conversation",
    cs: "Při jídle ti někdo řekne: „Odlož ten telefon.“ Jak na to reaguješ?",
    en: "Someone at the table says: “Put that phone away.” How do you react?",
    answers: [
      { points: 0, cs: "Nemám s tím problém, ani jsem ho nevytáhl(a)", en: "No problem, I had not taken it out" },
      { points: 1, cs: "Odložím, ale občas mrknu", en: "I put it down, but sneak a look now and then" },
      { points: 2, cs: "Odložím, ale vadí mi to", en: "I put it down, but it bothers me" },
      { points: 3, cs: "Podráždím se a tvrdím, že jen něco důležitého řeším", en: "I get irritated and say it is something important" },
    ],
  },
  {
    id: "postpone",
    cs: "Stalo se ti, že jsi odkládal(a) školu, práci nebo spánek kvůli telefonu?",
    en: "Have you ever put off school, work or sleep because of your phone?",
    answers: [
      { points: 0, cs: "Skoro nikdy", en: "Almost never" },
      { points: 1, cs: "Výjimečně", en: "Rarely" },
      { points: 2, cs: "Docela často", en: "Quite often" },
      { points: 3, cs: "Pravidelně, a pak mám výčitky", en: "Regularly, and then I feel guilty" },
    ],
  },
  {
    id: "cut-down",
    cs: "Slíbil(a) sis někdy, že budeš na telefonu míň? Jak to dopadlo?",
    en: "Have you ever promised yourself to use your phone less? How did it go?",
    answers: [
      { points: 0, cs: "Nemusel(a) jsem, čas mi vyhovuje", en: "Never needed to, my usage suits me" },
      { points: 1, cs: "Povedlo se, bez větších potíží", en: "It worked without much trouble" },
      { points: 2, cs: "Vydržel(a) jsem pár dní, pak zpátky", en: "A few days, then back to old habits" },
      { points: 3, cs: "Zkouším to pořád dokola a nejde to", en: "I keep trying and it never sticks" },
    ],
  },
  {
    id: "mood",
    cs: "Když je ti smutno nebo jsi pod stresem, telefon je pro tebe…",
    en: "When you feel low or stressed, your phone is…",
    answers: [
      { points: 0, cs: "Jedna z mnoha možností, často volím jinou", en: "One of many options, I often pick another" },
      { points: 1, cs: "Příjemné rozptýlení", en: "A pleasant distraction" },
      { points: 2, cs: "Hlavní způsob, jak utéct od myšlenek", en: "My main way to escape my thoughts" },
      { points: 3, cs: "Skoro jediné, co mi opravdu pomáhá", en: "Almost the only thing that really helps" },
    ],
  },
];

export const TOTAL_QUESTIONS = CHOICE_QUESTIONS.length + 1;

export const HOURS_QUESTION = {
  cs: "Tipni si: kolik hodin denně máš telefon v ruce?",
  en: "Take a guess: how many hours a day is your phone in your hand?",
  min: 0,
  max: 10,
};

export function scoreHours(hours) {
  if (hours < 2) return 0;
  if (hours < 4) return 1;
  if (hours < 6) return 2;
  return 3;
}

export function daysPerYear(hours) {
  return Math.round((hours * 365) / 24);
}

export const RESULTS = [
  {
    id: "master",
    max: 8,
    emoji: "🧭",
    titleCs: "Pán situace",
    titleEn: "In control",
    textCs: "Telefon je pro tebe nástroj, ne šéf. Umíš ho odložit a nebojíš se nudy. To je dneska vzácné.",
    textEn: "Your phone is a tool, not the boss. You can put it down and you are not afraid of boredom. That is rare today.",
  },
  {
    id: "autopilot",
    max: 17,
    emoji: "✈️",
    titleCs: "Občas na autopilotu",
    titleEn: "Sometimes on autopilot",
    textCs: "Většinou to máš pod kontrolou, ale v některých chvílích telefon rozhoduje za tebe. Zkus dát nabíječku mimo postel a vypnout notifikace z aplikací. Rozdíl poznáš do týdne.",
    textEn: "Mostly you are in charge, but in some moments the phone decides for you. Try moving the charger away from your bed and turning off app notifications. You will feel the difference within a week.",
  },
  {
    id: "feed",
    max: 27,
    emoji: "🌀",
    titleCs: "V zajetí feedu",
    titleEn: "Caught in the feed",
    textCs: "Telefon tě teď dost drží. Nejsi v tom sám/sama, appky jsou přesně na tohle navržené. Zkus týden spát bez telefonu u postele a sociální sítě schovat do složky na poslední stránce.",
    textEn: "Your phone has quite a grip on you right now. You are not alone in this, apps are designed for exactly that. Try a week of sleeping without your phone by the bed and hide social apps in a folder on the last page.",
    helpCs: "A když ti to přerůstá přes hlavu, promluv si s někým: Linka bezpečí 116 111 (zdarma, nonstop).",
    helpEn: "And if it is getting too much, talk to someone: Linka bezpečí 116 111 (free, 24/7, Czech Republic).",
  },
];

export function resultFor(total) {
  return RESULTS.find((r) => total <= r.max) ?? RESULTS[RESULTS.length - 1];
}

export function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
