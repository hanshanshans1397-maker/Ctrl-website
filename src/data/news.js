import { CONTACT_EMAIL } from "../utils/socialLinks";

export const NEWS_INVITE = {
  width: 1024,
  height: 723,
};

const STRAVA_ROUTE_ID = "3531339168018099800";
const STRAVA_ROUTE = `https://www.strava.com/routes/${STRAVA_ROUTE_ID}`;
const MAPY_ROUTE = "https://mapy.com/s/jojavusaro";
const MAPY_EMBED = "https://mapy.com/s/nedasuvaza";
const PODANE_RUCE = "https://podaneruce.cz";
const KLIMATIZACI = "https://www.klimatizaci.cz";

const CTRL_RUN_PHOTOS = [
  {
    src: "/photos/news/ctrl-run/start.webp",
    width: 1024,
    height: 768,
    alt: {
      cs: "Dav pod nafukovacím obloukem Armády České republiky na CTRL Run 2026",
      en: "Crowd under the Czech Army inflatable arch at CTRL Run 2026",
    },
  },
  {
    src: "/photos/news/ctrl-run/rozhovor.webp",
    width: 1024,
    height: 768,
    alt: {
      cs: "Rozhovor u banneru partnera JUKO během CTRL Run",
      en: "An interview in front of the JUKO partner banner during CTRL Run",
    },
  },
  {
    src: "/photos/news/ctrl-run/vyhlidka.webp",
    width: 768,
    height: 1024,
    alt: {
      cs: "Pohled z pódia na areál CTRL Run a oblouk Do armády",
      en: "View from the stage over the CTRL Run site and the army arch",
    },
  },
  {
    src: "/photos/news/ctrl-run/beh.webp",
    width: 775,
    height: 1024,
    alt: {
      cs: "Běžkyně se startovním číslem CTRL Run při rozcvičce",
      en: "A runner with a CTRL Run bib warming up",
    },
  },
  {
    src: "/photos/news/ctrl-run/startovni-cislo.webp",
    width: 775,
    height: 1024,
    alt: {
      cs: "Běžkyně se startovním číslem CTRL Run",
      en: "A runner wearing a CTRL Run bib",
    },
  },
  {
    src: "/photos/news/ctrl-run/v-cili.webp",
    width: 775,
    height: 1024,
    alt: {
      cs: "Běžkyně po doběhu odpočívá opřená o kolena",
      en: "A runner catching her breath after the finish, hands on her knees",
    },
  },
  {
    src: "/photos/news/ctrl-run/detsky-ucastnik.webp",
    width: 775,
    height: 1024,
    alt: {
      cs: "Dětský účastník se startovním číslem CTRL Run",
      en: "A young participant with a CTRL Run bib",
    },
  },
  {
    src: "/photos/news/ctrl-run/predavani.webp",
    width: 751,
    height: 1001,
    alt: {
      cs: "Předávání ceny z tomboly na CTRL Run",
      en: "A raffle prize being handed over at CTRL Run",
    },
  },
  {
    src: "/photos/news/ctrl-run/obcerstveni.webp",
    width: 1024,
    height: 775,
    alt: {
      cs: "Dobrovolník předává občerstvení účastnicím běhu",
      en: "A volunteer handing out refreshments to runners",
    },
  },
  {
    src: "/photos/news/ctrl-run/balicky.webp",
    width: 1024,
    height: 775,
    alt: {
      cs: "Startovní balíčky a nápoje Birell pro účastníky",
      en: "Starter packs and Birell drinks for participants",
    },
  },
  {
    src: "/photos/news/ctrl-run/setkani.webp",
    width: 1024,
    height: 775,
    alt: {
      cs: "Účastníci CTRL Run s nápoji Birell",
      en: "CTRL Run participants with Birell drinks",
    },
  },
  {
    src: "/photos/news/ctrl-run/organizace.webp",
    width: 1024,
    height: 768,
    alt: {
      cs: "Organizátorka CTRL Europe u cedule Take control before someone else does",
      en: "A CTRL Europe organiser by the sign Take control before someone else does",
    },
  },
  {
    src: "/photos/news/ctrl-run/birell.webp",
    width: 775,
    height: 1024,
    alt: {
      cs: "Dobrovolník s plechovkami Birell",
      en: "A volunteer holding cans of Birell",
    },
  },
];

const DNY_AI_PHOTOS = [
  {
    src: "/photos/news/dnyai/aula-hra.webp",
    width: 1024,
    height: 768,
    alt: {
      cs: "Studenti Gymnázia Cheb při hře o volby v aule během Dnů AI",
      en: "Gymnázium Cheb students during the election game in the lecture hall at AI Days",
    },
  },
  {
    src: "/photos/news/dnyai/tymova-prace.webp",
    width: 1024,
    height: 768,
    alt: {
      cs: "Studenti v týmu sklánějí se nad dokumenty při vyšetřování fiktivní kampaně",
      en: "Students in a team leaning over documents while investigating the fictional campaign",
    },
  },
  {
    src: "/photos/news/dnyai/debata-kandidati.webp",
    width: 768,
    height: 1024,
    alt: {
      cs: "Lektoři CTRL Europe v rolích kandidátů u stolu a moderátor u pultu",
      en: "CTRL Europe lecturers in candidate roles at the desk and a moderator at the lectern",
    },
  },
  {
    src: "/photos/news/dnyai/workshop-tymy.webp",
    width: 768,
    height: 1024,
    alt: {
      cs: "Lektor ukazuje na obrazovku s barevnými týmy hry o volby",
      en: "A lecturer pointing at the screen with the colour-coded election-game teams",
    },
  },
  {
    src: "/photos/news/dnyai/student-pult.webp",
    width: 768,
    height: 1024,
    alt: {
      cs: "Student u pultu během workshopu na Gymnáziu Cheb",
      en: "A student at the lectern during the workshop at Gymnázium Cheb",
    },
  },
  {
    src: "/photos/news/dnyai/aula-publikum.webp",
    width: 1024,
    height: 768,
    alt: {
      cs: "Pohled z hlediště na debatu kandidátů během workshopu",
      en: "View from the audience toward the candidate debate during the workshop",
    },
  },
  {
    src: "/photos/news/dnyai/prednaska-banner.webp",
    width: 768,
    height: 1024,
    alt: {
      cs: "Lektor CTRL Europe s mikrofonem před bannerem Take control before someone else does",
      en: "A CTRL Europe lecturer with a microphone in front of the Take control before someone else does banner",
    },
  },
  {
    src: "/photos/news/dnyai/prednaska-pult.webp",
    width: 768,
    height: 1024,
    alt: {
      cs: "Lektor u moderního pultu v aule Gymnázia Cheb",
      en: "A lecturer at a modern lectern in the Gymnázium Cheb lecture hall",
    },
  },
  {
    src: "/photos/news/dnyai/tym-lektori.webp",
    width: 1024,
    height: 768,
    alt: {
      cs: "Lektorský tým CTRL Europe před bannerem na Dnech AI",
      en: "The CTRL Europe lecturer team in front of the banner at AI Days",
    },
  },
  {
    src: "/photos/news/dnyai/tym-peace.webp",
    width: 1024,
    height: 768,
    alt: {
      cs: "Tři lektoři CTRL Europe s vítězným gestem po workshopech",
      en: "Three CTRL Europe lecturers flashing a victory sign after the workshops",
    },
  },
  {
    src: "/photos/news/dnyai/prednaska-banner-kk.webp",
    width: 768,
    height: 1024,
    alt: {
      cs: "Lektor CTRL Europe při přednášce pro veřejnost v Krajské knihovně Karlovy Vary",
      en: "A CTRL Europe lecturer during the public talk at the Karlovy Vary Regional Library",
    },
  },
  {
    src: "/photos/news/dnyai/prednaska-overujte.webp",
    width: 1024,
    height: 768,
    alt: {
      cs: "Přednáška s slideem Čím víc to pálí, tím víc ověřujte",
      en: "The talk with the slide The more it stings, the more you should verify",
    },
  },
  {
    src: "/photos/news/dnyai/prednaska-otazky.webp",
    width: 768,
    height: 1024,
    alt: {
      cs: "Jan Krejčí při závěrečných otázkách na přednášce Dny AI",
      en: "Jan Krejčí taking final questions at the AI Days talk",
    },
  },
];

const INNOFORUM_PHOTOS = [
  {
    src: "/photos/news/innoforum/stanek-tym.webp",
    width: 768,
    height: 1024,
    alt: {
      cs: "Tým CTRL Europe u stánku na konferenci INNOFORUM 2026 v pražském DOXu",
      en: "The CTRL Europe team at the stand at the INNOFORUM 2026 conference at DOX in Prague",
    },
  },
  {
    src: "/photos/news/innoforum/stanek-dva.webp",
    width: 768,
    height: 1024,
    alt: {
      cs: "Rozhovor u stánku CTRL Europe ve startupové zóně INNOFORUM 2026",
      en: "A conversation at the CTRL Europe stand in the INNOFORUM 2026 startup zone",
    },
  },
];

const VIDENSKA_PHOTOS = [
  {
    src: "/photos/news/videnska/prednaska-produkt.webp",
    width: 768,
    height: 1024,
    alt: {
      cs: "Jan Krejčí před slideem Pokud za produkt neplatíš, ty jsi ten produkt na Gymnáziu Vídeňská",
      en: "Jan Krejčí in front of the slide If you don’t pay for the product, you are the product at Gymnázium Vídeňská",
    },
  },
];

const ERASMUS_FAKTICKY_PHOTOS = [
  {
    src: "/photos/news/erasmus-fakticky/skupina.webp",
    width: 1024,
    height: 473,
    alt: {
      cs: "Studenti v kruhu při skupinové práci na workshopu Erasmus+ s Fak(e)ticky",
      en: "Students in a circle during group work at the Erasmus+ workshop with Fak(e)ticky",
    },
  },
];

export const NEWS = [
  {
    slug: "dekujeme-miroslav-jagos",
    date: "2026-12-20",
    published: "2026-12-20",
    banner: {
      variant: "watermark",
      mark: { cs: "50k", en: "50k" },
      date: { cs: "září 2026", en: "September 2026" },
      title: { cs: "Děkujeme, Mirku", en: "Thank you, Mirek" },
      lead: {
        cs: "Dar 50 000 Kč pro CTRL Europe",
        en: "A 50,000 CZK gift to CTRL Europe",
      },
      points: {
        cs: ["Profi VZT", "CTRL RUN", "Workshopy"],
        en: ["Profi VZT", "CTRL RUN", "Workshops"],
      },
    },
    category: { cs: "Poděkování", en: "Thanks" },
    title: {
      cs: "Děkujeme, Mirku! Díky vám se mohl rozběhnout CTRL RUN",
      en: "Thank you, Mirek! Thanks to you, CTRL RUN could take place",
    },
    excerpt: {
      cs: "V září 2026 daroval Miroslav Jagoš z firmy Profi VZT klimatizace spolku CTRL Europe 50 000 Kč. Díky tomu se mohl uskutečnit CTRL RUN a pokračovat workshopy pro školy.",
      en: "In September 2026, Miroslav Jagoš of Profi VZT klimatizace donated 50,000 CZK to CTRL Europe. The gift made CTRL RUN possible and allowed school workshops to continue.",
    },
    meta: {
      cs: {
        title: "Děkujeme, Mirku! Díky vám se mohl rozběhnout CTRL RUN | CTRL Europe",
        description:
          "Miroslav Jagoš z Profi VZT klimatizace daroval CTRL Europe 50 000 Kč. Díky tomu se mohl uskutečnit CTRL RUN a pokračovat workshopy o digitální prevenci.",
      },
      en: {
        title: "Thank you, Mirek! Thanks to you, CTRL RUN could take place | CTRL Europe",
        description:
          "Miroslav Jagoš of Profi VZT klimatizace donated 50,000 CZK to CTRL Europe. The gift made CTRL RUN possible and allowed digital-prevention workshops to continue.",
      },
    },
    sections: [
      {
        type: "marquee",
        phrases: {
          cs: ["50 000 Kč.", "CTRL RUN.", "Workshopy pro školy."],
          en: ["50,000 CZK.", "CTRL RUN.", "Workshops for schools."],
        },
      },
      {
        type: "p",
        cs: [
          "Některé podpory přijdou ve chvíli, kdy je nejvíc potřebujete. Takovou jsme dostali letos v září od pana Miroslava Jagoše, majitele firmy ",
          { text: "Profi VZT klimatizace", href: KLIMATIZACI },
          ". Daroval CTRL Europe finanční dar ve výši 50 000 Kč.",
        ],
        en: [
          "Some support arrives just when you need it most. That is the kind we received this September from Miroslav Jagoš, owner of ",
          { text: "Profi VZT klimatizace", href: KLIMATIZACI },
          ". He gave CTRL Europe a financial gift of 50,000 CZK.",
        ],
      },
      {
        type: "p",
        cs: "Pro studentský spolek to není jen částka na účtu. Je to důvěra v myšlenku, na které celé CTRL stojí: studenti učí studenty. Mladí lidé dnes tráví v telefonu hodiny denně, ale málokdo je učí, jak se v online světě nenechat zmanipulovat a jak nedovolit, aby jim telefon bral čas, spánek a pozornost. A když už o tom někdo mluví, bývají to dospělí, kteří sociální sítě používají úplně jinak. Proto to děláme po svém: učíme vrstevníky jejich jazykem, protože víme, jak to na sítích skutečně chodí.",
        en: "For a student association this is more than a sum on an account. It is trust in the idea CTRL stands on: students teach students. Young people now spend hours a day on their phones, yet few people teach them how not to be manipulated online, and how not to let the phone take their time, sleep and attention. And when someone does talk about it, it is often adults who use social networks in a completely different way. That is why we do it our way: we teach peers in their own language, because we know how things actually work on the networks.",
      },
      {
        type: "facts",
        items: [
          {
            label: { cs: "Dar", en: "Gift" },
            value: { cs: "50 000 Kč", en: "50,000 CZK" },
          },
          {
            label: { cs: "Od", en: "From" },
            value: { cs: "Miroslav Jagoš", en: "Miroslav Jagoš" },
          },
          {
            label: { cs: "Firma", en: "Company" },
            value: { cs: "Profi VZT klimatizace", en: "Profi VZT klimatizace" },
          },
          {
            label: { cs: "Kdy", en: "When" },
            value: { cs: "září 2026", en: "September 2026" },
          },
        ],
      },
      {
        type: "h2",
        id: "ctrl-run",
        cs: "CTRL RUN: odlož telefon a běž",
        en: "CTRL RUN: put the phone down and run",
      },
      {
        type: "p",
        cs: [
          "Díky panu Jagošovi se mohl uskutečnit ",
          { text: "CTRL RUN", href: "/news/ctrl-run-2026" },
          ", charitativní běh s heslem „Odlož ten telefon a sportuj“. Ukázal, že digitální prevence nemusí být jen přednáška ve třídě. Může to být i společný zážitek venku, bez obrazovky, s lidmi kolem sebe. Výtěžek z běhu jde na prevenci digitální závislosti u dětí, takže dar pana Jagoše pomáhá dál.",
        ],
        en: [
          "Thanks to Mr Jagoš, ",
          { text: "CTRL RUN", href: "/news/ctrl-run-2026" },
          " could take place: a charity run with the slogan “Put the phone down and do sport.” It showed that digital prevention does not have to be only a classroom talk. It can also be a shared experience outdoors, without a screen, with people around you. Proceeds from the run go to the prevention of digital addiction in children, so Mr Jagoš’s gift keeps helping.",
        ],
      },
      {
        type: "gallery",
        items: CTRL_RUN_PHOTOS.slice(0, 6),
      },
      {
        type: "h2",
        id: "workshopy",
        cs: "Workshopy, které učí přemýšlet",
        en: "Workshops that teach people to think",
      },
      {
        type: "p",
        cs: [
          "Dar nám zároveň umožnil pokračovat ve ",
          { text: "workshopech", href: "/workshops" },
          " pro základní a střední školy. Žáci se v nich stávají vyšetřovateli: odhalují deepfaky, falešné zprávy a online podvody na vlastní kůži a odnášejí si konkrétní dovednosti, ne poučky. Mluvíme s nimi i o tom, jak jsou aplikace navržené tak, aby je udržely co nejdéle, a co s tím mohou udělat. Naši lektoři procházejí školením od odborníků, mimo jiné od psychiatra, neurologa, AI inženýra a pedagoga.",
        ],
        en: [
          "The gift also allowed us to continue ",
          { text: "workshops", href: "/workshops" },
          " for primary and secondary schools. In them, pupils become investigators: they uncover deepfakes, fake news and online scams first-hand, and leave with concrete skills rather than slogans. We also talk with them about how apps are designed to keep them for as long as possible, and what they can do about it. Our lecturers are trained by experts, among them a psychiatrist, a neurologist, an AI engineer and a teacher.",
        ],
      },
      {
        type: "h2",
        id: "proc",
        cs: "Proč na tom záleží",
        en: "Why this matters",
      },
      {
        type: "p",
        cs: "Online bezpečí se často řeší až ve chvíli, kdy se něco stane: když někoho okradou, zesměšní nebo když telefon začne řídit den. Pan Jagoš se rozhodl podpořit prevenci, tedy to, aby mladí lidé uměli rozpoznat manipulaci dřív, než jim ublíží. Takovou podporu od firem, které nemají s digitálním světem nic společného, si vážíme dvojnásob. Ukazuje, že bezpečí dětí na internetu je věc nás všech.",
        en: "Online safety is often dealt with only after something happens: when someone is robbed, mocked, or when the phone starts running the day. Mr Jagoš chose to support prevention: helping young people recognise manipulation before it harms them. We value this kind of support twice as much when it comes from companies that have nothing to do with the digital world. It shows that children’s safety online is everyone’s concern.",
      },
      {
        type: "p",
        cs: "Za to mu patří obrovské díky od celého týmu CTRL Europe.",
        en: "For that, he has the huge thanks of the whole CTRL Europe team.",
      },
      {
        type: "quote",
        cs: "Mirku, děkujeme, že věříte studentům.",
        en: "Mirek, thank you for believing in students.",
        author: {
          cs: "Tým CTRL Europe",
          en: "The CTRL Europe team",
        },
      },
    ],
  },
  {
    slug: "prednaska-jankrejci",
    date: "2027-02-05",
    aliases: ["kdo-ovlada-tvuj-telefon"],
    published: "2026-12-20",
    banner: {
      variant: "watermark",
      mark: { cs: "05", en: "05" },
      date: { cs: "5. února 2027", en: "5 February 2027" },
      title: { cs: "Kdo ovládá tvůj telefon?", en: "Who controls your phone?" },
      lead: {
        cs: "Večer o digitální závislosti a manipulaci",
        en: "An evening on digital addiction and manipulation",
      },
      points: {
        cs: ["KUMST Brno", "Zdarma", "Registrace"],
        en: ["KUMST Brno", "Free", "Registration"],
      },
    },
    category: { cs: "Přednáška", en: "Talk" },
    title: {
      cs: "Kdo ovládá tvůj telefon? Večer o digitální závislosti a manipulaci online",
      en: "Who controls your phone? An evening on digital addiction and manipulation online",
    },
    excerpt: {
      cs: "V pátek 5. února 2027 zveme do KUMSTu v Brně všechny, kdo chtějí pochopit, jak sociální sítě bojují o naši pozornost a jak se na nich manipuluje. Večer povede Jan Krejčí. Vstup je zdarma, registrace je nutná.",
      en: "On Friday 5 February 2027 we invite everyone who wants to understand how social networks fight for our attention, and how manipulation works on them, to KUMST in Brno. The evening will be led by Jan Krejčí. Entry is free, registration is required.",
    },
    meta: {
      cs: {
        title: "Kdo ovládá tvůj telefon? | CTRL Europe",
        description:
          "Večer o digitální závislosti a manipulaci online. 5. února 2027 v KUMSTu v Brně, přednáší Jan Krejčí. Vstup zdarma, registrace nutná.",
      },
      en: {
        title: "Who controls your phone? | CTRL Europe",
        description:
          "An evening on digital addiction and manipulation online. 5 February 2027 at KUMST in Brno, with Jan Krejčí. Free entry, registration required.",
      },
    },
    sections: [
      {
        type: "marquee",
        phrases: {
          cs: ["5. února 2027.", "KUMST Brno.", "Vstup zdarma."],
          en: ["5 February 2027.", "KUMST Brno.", "Free entry."],
        },
      },
      {
        type: "p",
        cs: "Kolikrát denně otevřete Instagram, TikTok nebo Facebook, aniž byste věděli proč? A kolikrát jste za poslední týden uvěřili něčemu, co jste viděli ve feedu? V pátek 5. února 2027 zveme do KUMSTu v Brně všechny, kdo chtějí pochopit, jak sociální sítě bojují o naši pozornost a jak se na nich manipuluje. Večer povede Jan Krejčí, spoluzakladatel a prezident CTRL Europe. Vstup je zdarma, dobrovolné vstupné uvítáme. Kapacita sálu je omezená, proto je nutná registrace online.",
        en: "How many times a day do you open Instagram, TikTok or Facebook without knowing why? And how many times in the past week did you believe something you saw in the feed? On Friday 5 February 2027 we invite everyone who wants to understand how social networks fight for our attention, and how manipulation works on them, to KUMST in Brno. The evening will be led by Jan Krejčí, co-founder and President of CTRL Europe. Entry is free, and a voluntary contribution is welcome. Hall capacity is limited, so online registration is required.",
      },
      {
        type: "facts",
        items: [
          {
            label: { cs: "Kdy", en: "When" },
            value: { cs: "5. 2. 2027", en: "5 Feb 2027" },
          },
          {
            label: { cs: "Kde", en: "Where" },
            value: { cs: "KUMST Brno", en: "KUMST Brno" },
          },
          {
            label: { cs: "Vstup", en: "Entry" },
            value: { cs: "zdarma", en: "free" },
          },
          {
            label: { cs: "Registrace", en: "Registration" },
            value: { cs: "nutná", en: "required" },
          },
        ],
      },
      {
        type: "h2",
        id: "o-cem",
        cs: "O čem večer bude",
        en: "What the evening is about",
      },
      {
        type: "p",
        cs: "Sociální sítě nejsou navržené tak, aby nám pomáhaly. Jsou navržené tak, aby nás udržely co nejdéle u obrazovky. Nekonečný feed, notifikace v pravou chvíli i algoritmus, který přesně ví, co nás zaujme, nejsou náhoda. A stejné mechanismy, které nás drží u telefonu, využívají i ti, kdo chtějí ovlivnit naše názory, peníze nebo hlas.",
        en: "Social networks are not designed to help us. They are designed to keep us at the screen for as long as possible. The endless feed, notifications at just the right moment, and an algorithm that knows exactly what will catch us are not an accident. And the same mechanisms that keep us on the phone are used by people who want to influence our opinions, our money or our vote.",
      },
      {
        type: "p",
        cs: "Večer je rozdělený do dvou bloků:",
        en: "The evening is split into two parts:",
      },
      {
        type: "h3",
        cs: "Závislost na sociálních sítích: proč nejde přestat scrollovat",
        en: "Social-media addiction: why it is so hard to stop scrolling",
      },
      {
        type: "p",
        cs: "Co se děje v mozku, když projíždíme feed. Jak poznat, že už sociální sítě ovládají nás, a ne my je. A co se dá v běžném životě opravdu změnit.",
        en: "What happens in the brain when we scroll the feed. How to tell that social networks already control us, rather than the other way round. And what can actually change in everyday life.",
      },
      {
        type: "h3",
        cs: "Jak sociální sítě fungují a jak se na nich manipuluje",
        en: "How social networks work, and how manipulation happens on them",
      },
      {
        type: "p",
        cs: "Jak algoritmus vybírá, co uvidíme, proč se nejrychleji šíří to, co nás naštve, a jak toho využívají dezinformace, deepfaky a podvody. Ukážeme si reálné příklady a naučíme se, na co si dát pozor, než něco sdílíme nebo na něco klikneme.",
        en: "How the algorithm chooses what we see, why the things that anger us spread fastest, and how disinformation, deepfakes and scams use that. We will look at real examples and learn what to watch for before we share something or click.",
      },
      {
        type: "p",
        cs: "Po obou přednáškách následuje dobrovolná debata a otázky z publika. Kdo nemůže zůstat, může po přednáškách v klidu odejít. Kdo zůstane, může se zeptat na cokoli, co jeho nebo jeho děti na sociálních sítích trápí.",
        en: "After both talks there is an optional discussion and questions from the audience. Anyone who cannot stay can leave after the talks. Anyone who stays can ask about anything that troubles them, or their children, on social networks.",
      },
      {
        type: "h2",
        id: "program",
        cs: "Program",
        en: "Programme",
      },
      {
        type: "timeline",
        items: [
          {
            time: "17:00",
            cs: "Přednáška 1: Závislost na sociálních sítích (75 min)",
            en: "Talk 1: Social-media addiction (75 min)",
          },
          {
            time: "18:15",
            cs: "Pauza (15 min)",
            en: "Break (15 min)",
          },
          {
            time: "18:30",
            cs: "Přednáška 2: Jak sociální sítě fungují a jak se na nich manipuluje (75 min)",
            en: "Talk 2: How social networks work, and how manipulation happens on them (75 min)",
          },
          {
            time: "19:45",
            cs: "Dobrovolná debata a otázky z publika",
            en: "Optional discussion and questions from the audience",
          },
          {
            time: "20:30",
            cs: "Konec",
            en: "End",
          },
        ],
      },
      {
        type: "h2",
        id: "pro-koho",
        cs: "Pro koho",
        en: "Who it is for",
      },
      {
        type: "p",
        cs: "Pro každého, kdo používá telefon. Pro rodiče, kteří chtějí rozumět světu svých dětí. Pro učitele, kteří to řeší ve třídě. A pro všechny, kdo mají pocit, že jim telefon bere víc času, než by chtěli. Žádné předchozí znalosti nejsou potřeba.",
        en: "For anyone who uses a phone. For parents who want to understand their children's world. For teachers who deal with this in the classroom. And for anyone who feels the phone takes more of their time than they would like. No previous knowledge is needed.",
      },
      {
        type: "h2",
        id: "prakticke",
        cs: "Praktické informace",
        en: "Practical information",
      },
      {
        type: "facts",
        items: [
          {
            label: { cs: "Kdy", en: "When" },
            value: { cs: "17:00–20:30", en: "17:00–20:30" },
          },
          {
            label: { cs: "Kde", en: "Where" },
            value: { cs: "Údolní 19, Brno", en: "Údolní 19, Brno" },
          },
          {
            label: { cs: "Vstup", en: "Entry" },
            value: { cs: "zdarma", en: "free" },
          },
          {
            label: { cs: "Registrace", en: "Registration" },
            value: { cs: "nutná online", en: "required online" },
          },
        ],
      },
      {
        type: "p",
        cs: "Přednášky běží od 17:00 do 19:45, s pauzou mezi nimi. Poté následuje dobrovolná debata do 20:30. Kapacita sálu je omezená, proto je nutná registrace online.",
        en: "The talks run from 17:00 to 19:45, with a break in between. An optional discussion follows until 20:30. Hall capacity is limited, so online registration is required.",
      },
      {
        type: "h2",
        id: "registrace-nadpis",
        cs: "Registrace",
        en: "Registration",
      },
      {
        type: "p",
        cs: "Vstup je zdarma. Zaregistrujte se formulářem níže — stačí jméno, příjmení, počet osob a e-mail. Potvrzení přijde e-mailem.",
        en: "Entry is free. Register with the form below — first name, last name, number of people and email are enough. A confirmation arrives by email.",
      },
      { type: "lecture-register" },
      {
        type: "h2",
        id: "prednasejici",
        cs: "O přednášejícím",
        en: "About the speaker",
      },
      {
        type: "p",
        cs: "Jan Krejčí je studentský expert na digitální závislosti a online manipulaci a jeden z nejvýraznějších studentských hlasů v Česku k tématu sociálních sítí. Je spoluzakladatelem a prezidentem CTRL Europe, které spoluzaložil v sedmnácti letech. Sám zažil, jak rychle a nenápadně může vzniknout problém s telefonem, a zjistil, že o tom mladé lidi skoro nikdo neučí.",
        en: "Jan Krejčí is a student expert on digital addiction and online manipulation, and one of the most visible student voices in Czechia on social networks. He is co-founder and President of CTRL Europe, which he co-founded at seventeen. He has seen first-hand how quickly and quietly a problem with a phone can start, and found that almost nobody teaches young people about it.",
      },
      {
        type: "p",
        cs: "Má za sebou kolem 40 přednášek a workshopů na středních a vysokých školách i na konferencích. Přednášel například na Dnech AI, kde vedl workshopy pro studenty Gymnázia Cheb a přednášku pro rodiče v Karlových Varech, nebo na přednáškovém dni Gymnázia Brno, Vídeňská. Zahajoval soutěž Den hejtmanem Jihomoravského kraje, kterou sám vyhrál, a vedl workshopy pro její kandidáty o tom, jak fungují politické kampaně na sociálních sítích. Na pozvání Středočeského inovačního centra představil CTRL Europe na konferenci INNOFORUM 2026 v pražském DOXu. Pravidelně ho zvou také jako hosta do studentských podcastů.",
        en: "He has given around 40 talks and workshops at secondary schools, universities and conferences. He spoke at AI Days, where he led workshops for students of Gymnázium Cheb and a talk for parents in Karlovy Vary, and at a lecture day at Gymnázium Brno, Vídeňská. He opened the South Moravian Region's Den hejtmanem competition, which he once won himself, and led workshops for its candidates on how political campaigns work on social networks. At the invitation of the Central Bohemian Innovation Centre he presented CTRL Europe at the INNOFORUM 2026 conference at DOX in Prague. Student podcasts also invite him regularly as a guest.",
      },
      {
        type: "p",
        cs: "Jeho přednášky nejsou suchý výklad. Studenty dokáže vtáhnout do tématu a udržet jejich pozornost i čtyři hodiny, mimo jiné díky originálním aktivitám, které si publikum během přednášky samo vyzkouší. Jeden vysokoškolský profesor jeho vystoupení shrnul takto:",
        en: "His talks are not a dry lecture. He can pull students into the subject and hold their attention for four hours, among other things through original activities the audience tries during the talk. One university professor summed up his appearance like this:",
      },
      {
        type: "quote",
        cs: "Umí srozumitelně a pochopitelně vysvětlit i hodně těžké téma. Dává do toho obrovskou energii a dokáže publikum vtáhnout tak, že se do tématu ponoří a začne ho bavit, i když ho předtím vůbec nezajímalo.",
        en: "He can explain even a very difficult subject clearly and understandably. He puts enormous energy into it and can draw the audience in so that they sink into the topic and start to enjoy it, even if it did not interest them at all before.",
        author: {
          cs: "Vysokoškolský profesor",
          en: "University professor",
        },
      },
      {
        type: "p",
        cs: "Za svou práci byl nominován na Cenu Jana Opletala.",
        en: "For his work he was nominated for the Jan Opletal Award.",
      },
      {
        type: "h2",
        id: "o-ctrl",
        cs: "O CTRL Europe",
        en: "About CTRL Europe",
      },
      {
        type: "p",
        cs: "CTRL Europe je mezinárodní studentský neziskový spolek, který učí mladé lidi rozpoznávat manipulaci, dezinformace a deepfaky a zvládat digitální závislost. Stavíme na principu „studenti učí studenty“. Zapojeno je přes sto aktivních členů a síť stovek spolupracujících studentů ze střední a východní Evropy. Na obsahu spolupracujeme s dětskými psychiatry, psychology a pedagogy.",
        en: "CTRL Europe is an international student non-profit that teaches young people to recognise manipulation, disinformation and deepfakes, and to handle digital addiction. We work on the principle that students teach students. More than a hundred active members are involved, plus a network of hundreds of collaborating students from Central and Eastern Europe. We work on the content with child psychiatrists, psychologists and teachers.",
      },
      {
        type: "p",
        cs: "Vedeme workshopy po celé České republice a nyní je rozšiřujeme i mimo ČR. Pořádáme také soutěže, eventy a konference, například:",
        en: "We run workshops across the Czech Republic and are now expanding them beyond the country. We also organise competitions, events and conferences, for example:",
      },
      {
        type: "timeline",
        items: [
          {
            time: "01",
            cs: "CTRL Challenge: soutěž středoškolských týmů, které vyšetřují případy dezinformací a své závěry obhajují v argumentačních soubojích před odbornou porotou. Poslední ročník proběhl 8. prosince 2026 v KUMSTu.",
            en: "CTRL Challenge: a competition for secondary-school teams that investigate disinformation cases and defend their findings in argument duels before an expert jury. The latest edition took place on 8 December 2026 at KUMST.",
          },
          {
            time: "02",
            cs: "CTRL Day: konference pro středoškoláky s přednáškami odborníků, debatou a simulovaným studentským parlamentem. Ročník 2027 se koná 19. ledna v aule Krajského úřadu Jihomoravského kraje a převzalo nad ním záštitu město Brno.",
            en: "CTRL Day: a conference for secondary-school students with expert talks, a debate and a simulated student parliament. The 2027 edition takes place on 19 January in the assembly hall of the South Moravian Regional Authority, under the patronage of the City of Brno.",
          },
          {
            time: "03",
            cs: "CTRL RUN: charitativní běh pod heslem „Odlož ten telefon“. Výtěžek z říjnového běhu v roce 2026 putoval přes Podané ruce na prevenci digitální závislosti u dětí.",
            en: "CTRL RUN: a charity run under the slogan “Put the phone down.” Proceeds from the October 2026 run went through Podané ruce to the prevention of digital addiction in children.",
          },
          {
            time: "04",
            cs: "CTRL Debate: série debatních soutěží pro středoškoláky, v roce 2027 v Bratislavě, Vídni, Budapešti, Praze a Krakově.",
            en: "CTRL Debate: a series of debate competitions for secondary-school students, in 2027 in Bratislava, Vienna, Budapest, Prague and Kraków.",
          },
          {
            time: "05",
            cs: "CTRL Summit: velká mezinárodní akce, kterou chystáme na říjen 2027.",
            en: "CTRL Summit: a large international event we are preparing for October 2027.",
          },
        ],
      },
      {
        type: "p",
        cs: "S Krajským inovačním centrem Karlovarského kraje jsme připravili Dny AI s workshopy pro studenty v Chebu a přednáškou pro rodiče v Karlových Varech. Jsme partnerem soutěže Den hejtmanem Jihomoravského kraje, kde vedeme workshopy pro kandidáty. Naši členové vyjíždějí také na mezinárodní výměny Erasmus+.",
        en: "With the Regional Innovation Centre of the Karlovy Vary Region we prepared AI Days, with workshops for students in Cheb and a talk for parents in Karlovy Vary. We are a partner of the South Moravian Region's Den hejtmanem competition, where we lead workshops for candidates. Our members also travel on Erasmus+ international exchanges.",
      },
      {
        type: "p",
        cs: "Spolupracujeme mimo jiné s Jihomoravským krajem, JIC, Středočeským inovačním centrem, Krajským inovačním centrem Karlovarského kraje, Podanými rukami, Fak(e)ticky a NordVPN.",
        en: "We work, among others, with the South Moravian Region, JIC, the Central Bohemian Innovation Centre, the Regional Innovation Centre of the Karlovy Vary Region, Podané ruce, Fak(e)ticky and NordVPN.",
      },
      {
        type: "p",
        cs: [
          "Dotazy pište na ",
          { text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
          ".",
        ],
        en: [
          "Questions: write to ",
          { text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
          ".",
        ],
      },
    ],
  },
  {
    slug: "internship-programme-2026",
    date: "2026-12-17",
    published: "2026-12-17",
    banner: {
      variant: "watermark",
      mark: { cs: "07", en: "07" },
      date: { cs: "2026/2027", en: "2026/2027" },
      title: { cs: "Internship", en: "Internship" },
      lead: {
        cs: "Souvislá odborná praxe",
        en: "A continuous student placement",
      },
      points: {
        cs: ["7 oblastí", "2–4 týdny", "Brno"],
        en: ["7 fields", "2–4 weeks", "Brno"],
      },
    },
    category: { cs: "Praxe", en: "Internship" },
    title: {
      cs: "Otevíráme souvislou odbornou praxi",
      en: "Internship Programme 2026/2027",
    },
    excerpt: {
      cs: "Sedm oblastí, od kybernetické bezpečnosti po grafiku. Praxe na dva až čtyři týdny v Brně, prezenčně, hybridně nebo na dálku. Přihláška do výběrového řízení je otevřená.",
      en: "Seven fields, from cybersecurity to graphic design. A placement of two to four weeks in Brno, on site, hybrid or remote. Applications for the selection are open.",
    },
    meta: {
      cs: {
        title: "Otevíráme souvislou odbornou praxi | CTRL Europe",
        description:
          "CTRL Europe Internship Programme 2026/2027. Odborná praxe pro studenty středních a vysokých škol v sedmi oblastech. Přihláška s životopisem a motivací.",
      },
      en: {
        title: "Internship Programme 2026/2027 | CTRL Europe",
        description:
          "CTRL Europe Internship Programme 2026/2027. A placement for secondary-school and university students across seven fields. Apply with a CV and a short letter.",
      },
    },
    sections: [
      {
        type: "marquee",
        phrases: {
          cs: ["Sedm oblastí.", "Dva až čtyři týdny.", "Brno."],
          en: ["Seven fields.", "Two to four weeks.", "Brno."],
        },
      },
      { type: "graphic" },
      {
        type: "p",
        cs: "CTRL Europe, z. s., otevírá CTRL Europe Internship Programme 2026/2027. Je to souvislá odborná praxe pro studenty středních a vysokých škol: teorie se potká s projekty mezinárodní studentské organizace, ne s úkoly do šuplíku.",
        en: "CTRL Europe is opening the CTRL Europe Internship Programme 2026/2027. It is a continuous placement for secondary-school and university students: theory meets the projects of an international student organisation, not exercises that stay in a drawer.",
      },
      {
        type: "p",
        cs: "Hledáme lidi, které zajímá digitální bezpečnost, nové technologie, mediální gramotnost, mezinárodní spolupráce a ochrana demokratických hodnot. Zkušenost z práce není podmínka. Rozhoduje motivace, zájem o obor a ochota učit se.",
        en: "We are looking for people curious about digital security, new technology, media literacy, international cooperation and the protection of democratic values. Work experience is not required. What counts is motivation, interest in the field and a willingness to learn.",
      },
      {
        type: "facts",
        items: [
          {
            label: { cs: "Délka", en: "Length" },
            value: { cs: "2–4 týdny", en: "2–4 weeks" },
          },
          {
            label: { cs: "Rozsah", en: "Hours" },
            value: { cs: "80–160 h", en: "80–160 h" },
          },
          {
            label: { cs: "Forma", en: "Format" },
            value: { cs: "dle dohody", en: "as agreed" },
          },
          {
            label: { cs: "Místo", en: "Place" },
            value: { cs: "Brno", en: "Brno" },
          },
        ],
      },
      {
        type: "h2",
        id: "pozice",
        cs: "Sedm otevřených oblastí",
        en: "Seven open fields",
      },
      {
        type: "p",
        cs: "Každá karta je zároveň přihláška. Vyberete oblast a formulář níže si ji zapamatuje. Hlásit se mohou i studenti příbuzných oborů, pokud jejich zaměření sedí k tomu, co organizace dělá.",
        en: "Each card is also an application. Choose a field and the form below keeps it. Students in related subjects can apply too, when their studies fit what the organisation does.",
      },
      { type: "roles" },
      {
        type: "h2",
        id: "podminky",
        cs: "Kdo se může přihlásit",
        en: "Who can apply",
      },
      {
        type: "timeline",
        items: [
          {
            time: "01",
            cs: "Aktivní studium na střední nebo vysoké škole.",
            en: "You are enrolled at a secondary school or a university.",
          },
          {
            time: "02",
            cs: "Obor odpovídá některé z otevřených oblastí, nebo je jí blízký.",
            en: "Your subject matches one of the open fields, or sits close to it.",
          },
          {
            time: "03",
            cs: "Zvládnete pracovat sami i v týmu a berete úkoly vážně.",
            en: "You can work alone and in a team, and you take the work seriously.",
          },
          {
            time: "04",
            cs: "Předchozí praxe není potřeba. Stačí chuť učit se.",
            en: "Earlier placements are not needed. The will to learn is.",
          },
        ],
      },
      {
        type: "h2",
        id: "rozsah",
        cs: "Jak je praxe uspořádaná",
        en: "How the placement is organised",
      },
      {
        type: "p",
        cs: "Standardně trvá dva až čtyři týdny, zhruba 80 až 160 hodin, nebo podle požadavků školy. Forma je prezenční, hybridní nebo distanční, podle pozice a dohody. Místem je Brno a další místa, kam aktuální projekty sahají. Praxe je standardně neplacená, pokud se nedohodneme jinak. Termín a rozvrh domlouváme s každým studentem a případně i s jeho školou.",
        en: "It usually lasts two to four weeks, about 80 to 160 hours, or whatever the school requires. It can be on site, hybrid or remote, depending on the role and what we agree. The place is Brno, and other places when a project needs them. The placement is unpaid unless we agree otherwise. Dates and hours are set with each student and, where it applies, with their school.",
      },
      {
        type: "h2",
        id: "vyber",
        cs: "Jak probíhá výběr",
        en: "How selection works",
      },
      {
        type: "timeline",
        items: [
          {
            time: "01",
            cs: "Životopis.",
            en: "A CV.",
          },
          {
            time: "02",
            cs: "Krátký motivační dopis s preferovanou oblastí.",
            en: "A short motivation letter naming the field you prefer.",
          },
          {
            time: "03",
            cs: "Posouzení dosavadních znalostí, dovedností a projektů.",
            en: "A look at what you already know, what you can do, and any projects.",
          },
          {
            time: "04",
            cs: "Případný pohovor, osobně nebo online.",
            en: "An interview if we need one, in person or online.",
          },
        ],
      },
      {
        type: "p",
        cs: "Vybrané studenty bereme podle kapacity organizace, odborného zaměření a projektů, které zrovna běží.",
        en: "We choose students according to the organisation’s capacity, the subject, and the projects that are actually running.",
      },
      {
        type: "h2",
        id: "prubeh",
        cs: "Co se během praxe děje",
        en: "What happens during the placement",
      },
      {
        type: "p",
        cs: "Každý přijatý student dostane mentora nebo odpovědnou osobu. Úkoly odpovídají studijnímu zaměření a tomu, co už umí.",
        en: "Every accepted student gets a mentor or a person responsible for the work. Tasks match their studies and what they already know.",
      },
      {
        type: "timeline",
        items: [
          {
            time: "01",
            cs: "Úvodní zaškolení a seznámení s organizací.",
            en: "An introduction to the organisation.",
          },
          {
            time: "02",
            cs: "Konkrétní úkoly a projekty.",
            en: "Concrete tasks and projects.",
          },
          {
            time: "03",
            cs: "Průběžné konzultace s mentorem.",
            en: "Ongoing consultation with the mentor.",
          },
          {
            time: "04",
            cs: "Vyhodnocení výsledků a závěrečné zhodnocení praxe.",
            en: "A review of the results and a closing assessment of the placement.",
          },
        ],
      },
      {
        type: "h2",
        id: "ziskate",
        cs: "Co z praxe odnesete",
        en: "What you take away",
      },
      {
        type: "timeline",
        items: [
          {
            time: "01",
            cs: "Potvrzení o absolvování odborné praxe.",
            en: "Confirmation that you completed the placement.",
          },
          {
            time: "02",
            cs: "Certifikát CTRL Europe Internship Programme.",
            en: "A CTRL Europe Internship Programme certificate.",
          },
          {
            time: "03",
            cs: "Individuální hodnocení odborných kompetencí a profesní reference.",
            en: "An individual assessment of your skills, and a professional reference.",
          },
          {
            time: "04",
            cs: "Zkušenost z reálných projektů a možnost další spolupráce.",
            en: "Experience on real projects, and a chance to keep working with CTRL Europe.",
          },
        ],
      },
      {
        type: "quote",
        cs: "Propojujeme mladé lidi, technologie a demokracii.",
        en: "Connecting young people, technology and democracy.",
        author: { cs: "CTRL Europe, Brno", en: "CTRL Europe, Brno" },
      },
      {
        type: "h2",
        id: "prihlaska",
        cs: "Přihláška",
        en: "Application",
      },
      {
        type: "p",
        cs: "Přihláška jde podat rovnou tady. Potřebujeme základní údaje, školu, preferovanou oblast, životopis a krátkou motivaci.",
        en: "You can apply right here. We need the basics, your school, the field you prefer, a CV and a short letter.",
      },
      { type: "internship-apply" },
    ],
  },
  {
    slug: "erasmus-fakticky",
    date: "2026-12-07",
    published: "2026-12-07",
    cover: "/photos/news/erasmus-fakticky/cover.webp",
    coverWidth: 631,
    coverHeight: 473,
    category: { cs: "Erasmus+", en: "Erasmus+" },
    title: {
      cs: "Týden v Evropě: naši studenti na Erasmu+ díky Fak(e)ticky",
      en: "A week in Europe: our students on Erasmus+ thanks to Fak(e)ticky",
    },
    excerpt: {
      cs: "Díky spolupráci s organizací Fak(e)ticky se naši studenti zúčastnili mezinárodního projektu Erasmus+. Týden s mladými lidmi z celé Evropy a ekonomika, která není jen teorie z učebnice.",
      en: "Thanks to Fak(e)ticky, our students joined an international Erasmus+ project. A week with young people from across Europe, and economics that is more than a chapter in a textbook.",
    },
    meta: {
      cs: {
        title: "Týden v Evropě: naši studenti na Erasmu+ díky Fak(e)ticky | CTRL Europe",
        description:
          "Naši studenti strávili týden na mezinárodním projektu Erasmus+ díky Fak(e)ticky. Vlastní měna, nabídka a poptávka, digitální euro a noví kamarádi z celé Evropy.",
        image: "/photos/news/erasmus-fakticky/cover.webp",
      },
      en: {
        title: "A week in Europe: our students on Erasmus+ thanks to Fak(e)ticky | CTRL Europe",
        description:
          "Our students spent a week on an international Erasmus+ project thanks to Fak(e)ticky. Their own currency, supply and demand, the digital euro, and new friends from across Europe.",
        image: "/photos/news/erasmus-fakticky/cover.webp",
      },
    },
    sections: [
      {
        type: "marquee",
        phrases: {
          cs: ["Erasmus+.", "Fak(e)ticky.", "CTRL Exchange."],
          en: ["Erasmus+.", "Fak(e)ticky.", "CTRL Exchange."],
        },
      },
      {
        type: "p",
        cs: "Díky spolupráci s organizací Fak(e)ticky se naši studenti zúčastnili mezinárodního projektu Erasmus+. Strávili týden s mladými lidmi z různých evropských zemí a zjistili, že ekonomika není jen nudná teorie z učebnice.",
        en: "Thanks to our cooperation with Fak(e)ticky, our students joined an international Erasmus+ project. They spent a week with young people from different European countries and found that economics is not just a dry theory from a textbook.",
      },
      {
        type: "facts",
        items: [
          {
            label: { cs: "Program", en: "Programme" },
            value: { cs: "Erasmus+", en: "Erasmus+" },
          },
          {
            label: { cs: "Partner", en: "Partner" },
            value: { cs: "Fak(e)ticky", en: "Fak(e)ticky" },
          },
          {
            label: { cs: "Délka", en: "Length" },
            value: { cs: "týden", en: "one week" },
          },
          {
            label: { cs: "U nás", en: "With us" },
            value: { cs: "CTRL Exchange", en: "CTRL Exchange" },
          },
        ],
      },
      {
        type: "h2",
        id: "program",
        cs: "Peníze, trh a vlastní měna",
        en: "Money, the market and a currency of their own",
      },
      {
        type: "p",
        cs: "Program se točil kolem peněz a toho, jak funguje trh. Studenti si vyzkoušeli vlastní malou ekonomiku s vlastní měnou, ve které obchodovali, nastavovali ceny a v praxi zažili, jak funguje nabídka a poptávka. Mluvilo se také o digitálním euru, alternativních měnách a nových způsobech placení, o recyklaci a cirkulární ekonomice a o tom, jak se mohou mladí lidé zapojit do rozhodování o veřejných penězích.",
        en: "The programme was about money and how a market works. Students tried a small economy of their own, with its own currency: they traded, set prices and saw in practice how supply and demand work. They also talked about the digital euro, alternative currencies and new ways to pay, about recycling and the circular economy, and about how young people can take part in decisions on public money.",
      },
      {
        type: "quote",
        cs: "Ekonomika není jen nudná teorie z učebnice.",
        en: "Economics is not just a dry theory from a textbook.",
        author: { cs: "Z týdne s Fak(e)ticky", en: "From the week with Fak(e)ticky" },
      },
      {
        type: "h2",
        id: "lide",
        cs: "Hlavní byli lidé",
        en: "The people mattered most",
      },
      {
        type: "p",
        cs: "Workshopy byly postavené na skupinové práci, diskuzích a hrách, takže se nikdo nenudil. Hlavní ale byli lidé. Ve volném čase se společně smáli, povídali si, dívali se na filmy a užili si i pár společných večerů. Odvezli si nové kamarády z celé Evropy a spoustu vzpomínek.",
        en: "The workshops were built on group work, discussion and games, so nobody was bored. The people mattered most, though. In their free time they laughed together, talked, watched films and shared a few evenings. They left with new friends from across Europe and plenty of memories.",
      },
      {
        type: "h2",
        id: "z-tydne",
        cs: "Z týdne",
        en: "From the week",
      },
      {
        type: "gallery",
        items: ERASMUS_FAKTICKY_PHOTOS,
      },
      {
        type: "videos",
        items: [
          {
            src: "/photos/news/erasmus-fakticky/workshop.mp4",
            poster: "/photos/news/erasmus-fakticky/workshop.webp",
            width: 360,
            height: 640,
            muted: true,
            caption: {
              cs: "Workshop během týdne s Fak(e)ticky",
              en: "A workshop during the week with Fak(e)ticky",
            },
          },
          {
            src: "/photos/news/erasmus-fakticky/vecer.mp4",
            poster: "/photos/news/erasmus-fakticky/vecer.webp",
            width: 360,
            height: 640,
            muted: true,
            caption: {
              cs: "Společný večer",
              en: "An evening together",
            },
          },
        ],
      },
      {
        type: "p",
        cs: "Děkujeme Fak(e)ticky za příležitost. Takové výměny jsou přesně to, co děláme v programu CTRL Exchange: propojujeme mladé lidi napříč Evropou a ukazujeme jim, jak svět funguje v praxi.",
        en: "Thank you to Fak(e)ticky for the opportunity. Exchanges like this are exactly what we do in the CTRL Exchange programme: we connect young people across Europe and show them how the world works in practice.",
      },
    ],
  },
  {
    slug: "innoforum-2026-dox",
    date: "2026-11-25",
    published: "2026-12-07",
    cover: "/photos/news/innoforum/cover.webp",
    coverWidth: 1024,
    coverHeight: 768,
    category: { cs: "Proběhlá akce", en: "Past event" },
    title: {
      cs: "CTRL Europe na INNOFORUM 2026 v DOXu",
      en: "CTRL Europe at INNOFORUM 2026 at DOX",
    },
    excerpt: {
      cs: "V listopadu jsme měli vlastní stánek ve startupové zóně konference INNOFORUM 2026 v pražském centru DOX. Pozvalo nás Středočeské inovační centrum.",
      en: "In November we had our own stand in the startup zone of the INNOFORUM 2026 conference at the DOX centre in Prague. The Central Bohemian Innovation Center invited us.",
    },
    meta: {
      cs: {
        title: "CTRL Europe na INNOFORUM 2026 v DOXu | CTRL Europe",
        description:
          "V listopadu jsme na konferenci INNOFORUM 2026 v pražském DOXu představili naši práci. Ve startupové zóně jsme měli vlastní stánek.",
        image: "/photos/news/innoforum/cover.webp",
      },
      en: {
        title: "CTRL Europe at INNOFORUM 2026 at DOX | CTRL Europe",
        description:
          "In November we presented our work at the INNOFORUM 2026 conference at DOX in Prague. We had our own stand in the startup zone.",
        image: "/photos/news/innoforum/cover.webp",
      },
    },
    sections: [
      {
        type: "marquee",
        phrases: {
          cs: ["INNOFORUM 2026.", "DOX Praha.", "Vaše odolnost v době změny."],
          en: ["INNOFORUM 2026.", "DOX Prague.", "Your resilience in a time of change."],
        },
      },
      {
        type: "p",
        cs: "V listopadu jsme byli na konferenci INNOFORUM 2026 v pražském centru DOX, kam nás pozvalo Středočeské inovační centrum (SIC). Ve startupové zóně jsme měli vlastní stánek a představovali tam naši práci.",
        en: "In November we were at the INNOFORUM 2026 conference at the DOX centre in Prague, where the Central Bohemian Innovation Center (SIC) invited us. In the startup zone we had our own stand and presented our work there.",
      },
      {
        type: "p",
        cs: "Letošní téma „Vaše odolnost v době změny“ k nám sedělo přesně. Na konferenci se řešila odolnost firem, lídrů i celé společnosti: od bezpečnosti a kritické infrastruktury po umělou inteligenci. My věříme, že odolná společnost začíná u lidí, kteří umí poznat manipulaci, deepfake nebo podvod s AI. Proto se věnujeme vzdělávání mladé generace.",
        en: "This year’s theme, “Your resilience in a time of change”, fit us exactly. The conference looked at the resilience of companies, leaders and society as a whole: from security and critical infrastructure to artificial intelligence. We believe a resilient society starts with people who can recognise manipulation, a deepfake or an AI scam. That is why we focus on educating the young generation.",
      },
      {
        type: "p",
        cs: "Potkali jsme podnikatele, investory, vědce i lidi z oblasti bezpečnosti a odnesli si spoustu inspirace i nových kontaktů. Děkujeme SIC za pozvání a za podporu, kterou nám jako členům svého programu dává.",
        en: "We met entrepreneurs, investors, scientists and people working in security, and came away with plenty of inspiration and new contacts. Thank you to SIC for the invitation and for the support it gives us as members of its programme.",
      },
      {
        type: "gallery",
        items: INNOFORUM_PHOTOS,
      },
      {
        type: "videos",
        items: [
          {
            src: "/photos/news/innoforum/stanek.mp4",
            poster: "/photos/news/innoforum/stanek-video.webp",
            width: 720,
            height: 1280,
            caption: {
              cs: "Stánek CTRL Europe ve startupové zóně INNOFORUM 2026",
              en: "The CTRL Europe stand in the INNOFORUM 2026 startup zone",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "skoleni-gen-digital",
    date: "2026-12-11",
    published: "2026-12-07",
    banner: {
      variant: "watermark",
      mark: { cs: "11", en: "11" },
      date: { cs: "11. prosince", en: "11 December" },
      title: { cs: "Gen Digital", en: "Gen Digital" },
      lead: {
        cs: "Školení pro náš tým",
        en: "Training for our team",
      },
      points: {
        cs: ["Norton", "Avast", "Kybernetické hrozby"],
        en: ["Norton", "Avast", "Cyber threats"],
      },
    },
    category: { cs: "Spolupráce", en: "Cooperation" },
    title: {
      cs: "Učíme se od nejlepších: školení od Gen Digital",
      en: "Learning from the best: training from Gen Digital",
    },
    excerpt: {
      cs: "11. prosince pro náš tým uspořádá školení společnost Gen Digital, která stojí za značkami jako Norton nebo Avast.",
      en: "On 11 December, Gen Digital (the company behind brands such as Norton and Avast) will hold a training session for our team.",
    },
    meta: {
      cs: {
        title: "Učíme se od nejlepších: školení od Gen Digital | CTRL Europe",
        description:
          "11. prosince 2026 uspořádá Gen Digital školení pro tým CTRL Europe o kybernetických hrozbách, podvodech a ochraně v online světě. Know-how pak předáme na workshopech pro školy a veřejnost.",
      },
      en: {
        title: "Learning from the best: training from Gen Digital | CTRL Europe",
        description:
          "On 11 December 2026, Gen Digital will train the CTRL Europe team on cyber threats, scams and staying safe online. We will then pass the know-how on in workshops for schools and the public.",
      },
    },
    sections: [
      {
        type: "marquee",
        phrases: {
          cs: ["11. prosince.", "Gen Digital.", "Norton a Avast."],
          en: ["11 December.", "Gen Digital.", "Norton and Avast."],
        },
      },
      {
        type: "p",
        cs: "11. prosince pro náš tým uspořádá školení společnost Gen Digital, která stojí za značkami jako Norton nebo Avast. Naši lektoři a členové se dozví víc o aktuálních kybernetických hrozbách, podvodech a ochraně v online světě. Hned to pak předáme dál na workshopech pro školy a veřejnost.",
        en: "On 11 December, Gen Digital (the company behind brands such as Norton and Avast) will hold a training session for our team. Our lecturers and members will learn more about current cyber threats, scams and staying safe online. We will then pass it straight on in our workshops for schools and the public.",
      },
      {
        type: "facts",
        items: [
          {
            label: { cs: "Kdy", en: "When" },
            value: { cs: "pátek 11. prosince 2026", en: "Friday 11 December 2026" },
          },
          {
            label: { cs: "Kdo", en: "Who" },
            value: { cs: "Gen Digital", en: "Gen Digital" },
          },
          {
            label: { cs: "Značky", en: "Brands" },
            value: { cs: "Norton, Avast", en: "Norton, Avast" },
          },
          {
            label: { cs: "Pro koho", en: "For whom" },
            value: { cs: "lektoři a členové CTRL Europe", en: "CTRL Europe lecturers and members" },
          },
        ],
      },
      {
        type: "p",
        cs: "Děkujeme Gen Digital, že se o své know-how dělí s mladou generací.",
        en: "Thank you to Gen Digital for sharing its know-how with the young generation.",
      },
    ],
  },
  {
    slug: "den-hejtmanem-workshopy",
    date: "2026-12-16",
    published: "2026-12-07",
    banner: {
      variant: "watermark",
      mark: { cs: "16", en: "16" },
      date: { cs: "16. prosince", en: "16 December" },
      title: { cs: "Den hejtmanem", en: "Den hejtmanem" },
      lead: {
        cs: "Workshopy pro kandidáty",
        en: "Workshops for the candidates",
      },
      points: {
        cs: ["Zahájeno", "16. 12.", "Online kampaně"],
        en: ["Launched", "16 Dec", "Online campaigns"],
      },
    },
    category: { cs: "Diplomacie", en: "Diplomacy" },
    title: {
      cs: "Den hejtmanem + workshopy pro kandidáty",
      en: "Den hejtmanem and workshops for the candidates",
    },
    excerpt: {
      cs: "Zahájili jsme Den hejtmanem, 16. 12. přijdou na řadu workshopy.",
      en: "We helped launch Den hejtmanem. On 16 December, the workshops are next.",
    },
    meta: {
      cs: {
        title: "Den hejtmanem + workshopy pro kandidáty | CTRL Europe",
        description:
          "Soutěž Den hejtmanem jsme pomohli zahájit. 16. prosince 2026 povedeme pro kandidáty workshopy o kampaních na sociálních sítích a o rozpoznání manipulace.",
      },
      en: {
        title: "Den hejtmanem and workshops for the candidates | CTRL Europe",
        description:
          "We helped launch Den hejtmanem. On 16 December 2026 we will lead workshops for the candidates on social-media campaigns and spotting manipulation.",
      },
    },
    sections: [
      {
        type: "marquee",
        phrases: {
          cs: ["Den hejtmanem.", "16. prosince.", "Workshopy pro kandidáty."],
          en: ["Den hejtmanem.", "16 December.", "Workshops for the candidates."],
        },
      },
      {
        type: "p",
        cs: "Zahájili jsme Den hejtmanem, 16. 12. přijdou na řadu workshopy.",
        en: "We helped launch Den hejtmanem. On 16 December, the workshops are next.",
      },
      {
        type: "p",
        cs: "Soutěž Den hejtmanem jsme pomohli zahájit, prezident CTRL Europe Jan Krejčí na zahájení představil naši organizaci. Jako partner soutěže se do ní zapojujeme i dál.",
        en: "We helped launch the Den hejtmanem competition, and CTRL Europe president Jan Krejčí introduced our organisation at the opening. As a partner of the competition, we stay involved.",
      },
      {
        type: "facts",
        items: [
          {
            label: { cs: "Zahájení", en: "Opening" },
            value: { cs: "Proběhlo", en: "Held" },
          },
          {
            label: { cs: "Workshopy", en: "Workshops" },
            value: { cs: "16. 12. 2026", en: "16 Dec 2026" },
          },
          {
            label: { cs: "Pro koho", en: "For whom" },
            value: { cs: "Kandidáti", en: "The candidates" },
          },
          {
            label: { cs: "Role", en: "Role" },
            value: { cs: "Partner soutěže", en: "Competition partner" },
          },
        ],
      },
      {
        type: "h2",
        id: "workshopy",
        cs: "16. prosince: workshopy pro kandidáty",
        en: "16 December: workshops for the candidates",
      },
      {
        type: "p",
        cs: "16. prosince povedeme workshopy pro kandidáty. Ukážeme jim, jak fungují politické kampaně na sociálních sítích, jak si postavit vlastní online kampaň a jak u toho poznat manipulaci a nepodlehnout jí. Kandidátům držíme palce a těšíme se na ně!",
        en: "On 16 December we will lead workshops for the candidates. We will show them how political campaigns work on social media, how to build their own online campaign, and how to spot manipulation and not fall for it. We are keeping our fingers crossed for the candidates, and we look forward to seeing them.",
      },
      {
        type: "quote",
        cs: "Poznat manipulaci a nepodlehnout jí.",
        en: "Spot manipulation, and don't fall for it.",
        author: {
          cs: "Z workshopů pro kandidáty Den hejtmanem",
          en: "From the workshops for Den hejtmanem candidates",
        },
      },
    ],
  },
  {
    slug: "innoforum-2026",
    date: "2026-11-25",
    published: "2026-11-19",
    banner: {
      variant: "watermark",
      mark: { cs: "25", en: "25" },
      date: { cs: "25. listopadu", en: "25 November" },
      title: { cs: "INNOFORUM 2026", en: "INNOFORUM 2026" },
      lead: {
        cs: "Startupová zóna",
        en: "Startup zone",
      },
      points: {
        cs: ["DOX Praha", "Od 12:00", "1. patro"],
        en: ["DOX Prague", "From 12:00", "1st floor"],
      },
    },
    category: { cs: "Konference", en: "Conference" },
    title: {
      cs: "CTRL Europe se představí na konferenci INNOFORUM 2026 v pražském DOXu",
      en: "CTRL Europe will present at the INNOFORUM 2026 conference at Prague's DOX",
    },
    excerpt: {
      cs: "Příští středu 25. listopadu představíme CTRL Europe ve startupové zóně konference INNOFORUM 2026 v pražském DOXu.",
      en: "Next Wednesday, 25 November, we will present CTRL Europe in the startup zone of the INNOFORUM 2026 conference at DOX in Prague.",
    },
    meta: {
      cs: {
        title:
          "CTRL Europe se představí na konferenci INNOFORUM 2026 v pražském DOXu | CTRL Europe",
        description:
          "25. listopadu 2026 představíme CTRL Europe ve startupové zóně konference INNOFORUM 2026 v Centru současného umění DOX v Praze, od 12:00.",
      },
      en: {
        title:
          "CTRL Europe will present at the INNOFORUM 2026 conference at Prague's DOX | CTRL Europe",
        description:
          "On 25 November 2026 we will present CTRL Europe in the startup zone of INNOFORUM 2026 at the DOX Centre for Contemporary Art in Prague, from 12:00.",
      },
    },
    sections: [
      {
        type: "marquee",
        phrases: {
          cs: ["25. listopadu 2026.", "INNOFORUM.", "DOX Praha."],
          en: ["25 November 2026.", "INNOFORUM.", "DOX Prague."],
        },
      },
      {
        type: "p",
        cs: "Příští středu 25. listopadu vyrážíme do Prahy. Na pozvání Středočeského inovačního centra (SIC) představíme CTRL Europe ve startupové zóně konference INNOFORUM 2026, mezi podnikateli, investory a inovátory z celé republiky.",
        en: "Next Wednesday, 25 November, we are heading to Prague. At the invitation of the Central Bohemian Innovation Center (SIC), we will present CTRL Europe in the startup zone of the INNOFORUM 2026 conference, among entrepreneurs, investors and innovators from across the country.",
      },
      {
        type: "p",
        cs: "INNOFORUM je každoroční konference, kterou pořádá Středočeské inovační centrum, organizace, která už přes deset let podporuje inovativní firmy a propojuje byznys, výzkum a veřejný sektor. Letošní ročník se uskuteční v Centru současného umění DOX v Praze a zaměří se na to, jak obstát pracovně i mentálně v době umělé inteligence a geopolitického napětí. Konference každoročně přivítá zhruba 250 podnikatelů, zakladatelů startupů, investorů a inovátorů.",
        en: "INNOFORUM is an annual conference organised by the Central Bohemian Innovation Center, an organisation that has been supporting innovative companies and connecting business, research and the public sector for more than ten years. This year's edition will take place at the DOX Centre for Contemporary Art in Prague and will focus on how to hold your own, both at work and mentally, in a time of artificial intelligence and geopolitical tension. The conference welcomes around 250 entrepreneurs, startup founders, investors and innovators each year.",
      },
      {
        type: "p",
        cs: "Letos pořadatelé poprvé připravili samostatnou startupovou zónu se stánky, kde se mohou představit nové projekty, ukázat, na čem pracují, a potkat se s lidmi z inovačního prostředí. A mezi nimi bude i CTRL Europe.",
        en: "This year, for the first time, the organisers have prepared a separate startup zone with stands, where new projects can introduce themselves, show what they are working on, and meet people from the innovation scene. And CTRL Europe will be among them.",
      },
      {
        type: "h2",
        id: "co-u-nas-uvidite",
        cs: "Co u nás uvidíte",
        en: "What you will see at our stand",
      },
      {
        type: "p",
        cs: "Na našem stánku představíme, jak učíme mladé lidi rozpoznávat dezinformace, deepfaky a online manipulaci a jak pracujeme s tématem digitální závislosti. Na iPadu a notebooku ukážeme naši vlastní webovou aplikaci a konkrétní ukázky toho, co děláme ve školách. Přivezeme i fotky z našich akcí, od workshopů na Dnech AI v Karlovarském kraji po přednášky na brněnských gymnáziích.",
        en: "At our stand we will present how we teach young people to recognise disinformation, deepfakes and online manipulation, and how we work with the topic of digital addiction. On an iPad and a laptop we will show our own web application and concrete examples of what we do in schools. We will also bring photos from our events, from workshops at AI Days in the Karlovy Vary Region to talks at grammar schools in Brno.",
      },
      {
        type: "p",
        cs: "Téma letošního INNOFORA nám je blízké. Umělá inteligence mění to, jak pracujeme, ale stejně tak mění to, čemu věříme. A právě na to chceme upozornit: inovace potřebují i lidi, kteří jim rozumí a umí se v nich bezpečně pohybovat. Proto připravujeme mladou generaci, aby technologie ovládala ona, ne technologie ji.",
        en: "The theme of this year's INNOFORUM is close to us. Artificial intelligence is changing how we work, but it is equally changing what we believe. And that is exactly what we want to point out: innovation also needs people who understand it and can move through it safely. That is why we are preparing the young generation so that they control technology, not the other way around.",
      },
      {
        type: "h2",
        id: "kde-nas-najdete",
        cs: "Kde nás najdete",
        en: "Where to find us",
      },
      {
        type: "facts",
        items: [
          {
            label: { cs: "Kdy", en: "When" },
            value: { cs: "středa 25. listopadu 2026, od 12:00", en: "Wednesday 25 November 2026, from 12:00" },
          },
          {
            label: { cs: "Kde", en: "Where" },
            value: {
              cs: "Centrum současného umění DOX, Poupětova 1, Praha 7 – Holešovice, startupová zóna v 1. patře",
              en: "DOX Centre for Contemporary Art, Poupětova 1, Prague 7 – Holešovice, startup zone on the 1st floor",
            },
          },
        ],
      },
      {
        type: "p",
        cs: "Děkujeme Středočeskému inovačnímu centru za pozvání a za dlouhodobou podporu. Pokud budete na INNOFORU, zastavte se u nás, rádi vám ukážeme, co děláme, a probereme možnou spolupráci.",
        en: "Thank you to the Central Bohemian Innovation Center for the invitation and for its long-term support. If you will be at INNOFORUM, stop by and see us; we will be glad to show you what we do and to talk about possible cooperation.",
      },
    ],
  },
  {
    slug: "ctrl-challenge-registrace",
    date: "2026-11-05",
    published: "2026-11-05",
    banner: {
      variant: "rail",
      date: { cs: "8. prosince", en: "8 December" },
      points: {
        cs: ["Registrace uzavřená", "Zdarma", "17 týmů"],
        en: ["Registration closed", "Free", "17 teams"],
      },
    },
    category: { cs: "Soutěž", en: "Competition" },
    title: {
      cs: "Registrace na CTRL Challenge je uzavřená",
      en: "CTRL Challenge registration is closed",
    },
    excerpt: {
      cs: "Máte rádi záhady a nevěříte všemu, co vidíte na internetu? Registrace studentských týmů na CTRL Challenge je uzavřená. 8. prosince v KUMST v Brně.",
      en: "You like a mystery and you don't believe everything you see online? Registration for student teams at CTRL Challenge is closed. 8 December at KUMST in Brno.",
    },
    meta: {
      cs: {
        title: "Registrace na CTRL Challenge je uzavřená | CTRL Europe",
        description:
          "Registrace týmů středních škol na CTRL Challenge je uzavřená. 8. prosince 2026 v KUMST v Brně, zdarma, 17 týmů. Digitální vyšetřování bez umělé inteligence.",
        image: "/photos/news/challenge-cs.webp",
      },
      en: {
        title: "CTRL Challenge registration is closed | CTRL Europe",
        description:
          "Registration for secondary-school teams at CTRL Challenge is closed. 8 December 2026 at KUMST in Brno, free, 17 teams. A digital investigation with no artificial intelligence.",
        image: "/photos/news/challenge-en.webp",
      },
    },
    sections: [
      {
        type: "marquee",
        phrases: {
          cs: ["Registrace je uzavřená.", "Zdarma.", "17 týmů."],
          en: ["Registration is closed.", "Free.", "17 teams."],
        },
      },
      {
        type: "p",
        cs: "Máte rádi záhady, nevěříte všemu, co vidíte na internetu, a umíte pracovat v týmu? Pak je CTRL Challenge přesně pro vás. Registrace pro střední školy z celé České republiky je uzavřená.",
        en: "You like a mystery, you don't believe everything you see online, and you can work in a team? Then CTRL Challenge is for you. Registration for secondary schools from across the Czech Republic is closed.",
      },
      {
        type: "p",
        cs: "CTRL Challenge je digitální vyšetřovací soutěž pro studentské týmy. Čeká vás skutečný případ manipulace a dezinformací, který budete muset rozkrýt krok za krokem: prověřit podezřelá videa a fotky, odhalit falešné účty a weby, sledovat, kdo za kampaní stojí, a svá zjištění doložit důkazy. A to všechno bez pomoci umělé inteligence, jen s vlastní hlavou a týmovou spoluprací.",
        en: "CTRL Challenge is a digital investigation contest for student teams. A real case of manipulation and disinformation is waiting, and you will have to open it step by step: check suspicious videos and photos, uncover fake accounts and websites, follow who is behind the campaign, and back up what you find with evidence. All of it without artificial intelligence: just your own head and the team.",
      },
      {
        type: "facts",
        items: [
          {
            label: { cs: "Kdy", en: "When" },
            value: { cs: "8. 12. 2026", en: "8 Dec 2026" },
          },
          {
            label: { cs: "Kde", en: "Where" },
            value: { cs: "KUMST Brno", en: "KUMST Brno" },
          },
          {
            label: { cs: "Čas", en: "Time" },
            value: { cs: "8:30–16:00", en: "8:30–16:00" },
          },
          {
            label: { cs: "Kapacita", en: "Capacity" },
            value: { cs: "17 týmů", en: "17 teams" },
          },
        ],
      },
      {
        type: "h2",
        id: "pro-koho",
        cs: "Pro koho a za kolik",
        en: "Who it's for, and what it costs",
      },
      {
        type: "p",
        cs: "Soutěž je pro studenty středních škol z celé České republiky. Účast je zdarma. Kapacita je 70 míst, tedy 17 týmů. Registrace je uzavřená. Na nejlepší týmy čekají zajímavé ceny.",
        en: "The contest is for secondary-school students from across the Czech Republic. Entry is free. Capacity is 70 places, which means 17 teams. Registration is closed. The best teams leave with prizes worth having.",
      },
      {
        type: "quote",
        cs: "Bez pomoci umělé inteligence. Jen vlastní hlava a týmová spolupráce.",
        en: "No help from artificial intelligence. Just your own head and the team.",
        author: { cs: "CTRL Challenge", en: "CTRL Challenge" },
      },
      {
        type: "p",
        cs: [
          "Máte otázky? Ozvěte se na ",
          { text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
          ". Těšíme se na vás a na to, co dokážete odhalit.",
        ],
        en: [
          "Questions? Write to ",
          { text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
          ". We look forward to seeing you, and to what you manage to uncover.",
        ],
      },
    ],
  },
  {
    slug: "prednaskovy-den-videnska",
    date: "2026-10-27",
    published: "2026-11-05",
    cover: "/photos/news/videnska/prednaska-produkt-cover.webp",
    coverWidth: 1024,
    coverHeight: 768,
    category: { cs: "Proběhlá akce", en: "Past event" },
    title: {
      cs: "Deepfaky, manipulace a scrollování: přednáškový den na Gymnáziu Vídeňská",
      en: "Deepfakes, manipulation and scrolling: a lecture day at Gymnázium Vídeňská",
    },
    excerpt: {
      cs: "Tři přednášky, plné třídy a otázky, na které by se dalo odpovídat celý den. 27. října 2026 jsme strávili dopoledne se studenty Gymnázia Brno, Vídeňská.",
      en: "Three talks, full classrooms and questions you could answer all day. On 27 October 2026 we spent the morning with students at Gymnázium Brno, Vídeňská.",
    },
    meta: {
      cs: {
        title:
          "Deepfaky, manipulace a scrollování: přednáškový den na Gymnáziu Vídeňská | CTRL Europe",
        description:
          "Tři přednášky na Gymnáziu Brno, Vídeňská: AI podvody a deepfaky, manipulace na sociálních sítích a digitální závislost. Vedl Jan Krejčí.",
        image: "/photos/news/videnska/prednaska-produkt-cover.webp",
      },
      en: {
        title:
          "Deepfakes, manipulation and scrolling: a lecture day at Gymnázium Vídeňská | CTRL Europe",
        description:
          "Three talks at Gymnázium Brno, Vídeňská: AI scams and deepfakes, social-media manipulation, and digital addiction. Led by Jan Krejčí.",
        image: "/photos/news/videnska/prednaska-produkt-cover.webp",
      },
    },
    sections: [
      {
        type: "marquee",
        phrases: {
          cs: ["Tři přednášky.", "Plné třídy.", "Gymnázium Vídeňská."],
          en: ["Three talks.", "Full classrooms.", "Gymnázium Vídeňská."],
        },
      },
      {
        type: "p",
        cs: "Tři přednášky, plné třídy a otázky, na které by se dalo odpovídat celý den. 27. října 2026 jsme strávili dopoledne se studenty Gymnázia Brno, Vídeňská.",
        en: "Three talks, full classrooms and questions you could answer all day. On 27 October 2026 we spent the morning with students at Gymnázium Brno, Vídeňská.",
      },
      {
        type: "p",
        cs: "Do Gymnázia Brno, Vídeňská jsme přijeli s třemi pětačtyřicetiminutovými přednáškami o tom, jak nás technologie ovlivňují víc, než si připouštíme. Všechny tři byly plně obsazené.",
        en: "We arrived at Gymnázium Brno, Vídeňská with three forty-five-minute talks on how technology shapes us more than we like to admit. All three were fully booked.",
      },
      {
        type: "facts",
        items: [
          {
            label: { cs: "Kdy", en: "When" },
            value: { cs: "27. 10. 2026", en: "27 Oct 2026" },
          },
          {
            label: { cs: "Kde", en: "Where" },
            value: { cs: "Vídeňská, Brno", en: "Vídeňská, Brno" },
          },
          {
            label: { cs: "Přednášky", en: "Talks" },
            value: { cs: "3 × 45 min", en: "3 × 45 min" },
          },
          {
            label: { cs: "Lektor", en: "Lecturer" },
            value: { cs: "Jan Krejčí", en: "Jan Krejčí" },
          },
        ],
      },
      {
        type: "h2",
        id: "deepfaky",
        cs: "AI podvody a deepfaky",
        en: "AI scams and deepfakes",
      },
      {
        type: "p",
        cs: "V první přednášce jsme ukázali, jak snadno dnes vznikne falešné video, fotka nebo naklonovaný hlas, a hlavně jak se podle toho dají vést podvody: od falešných investic se známými tvářemi až po zprávy typu „mami, mám nové číslo, pošli peníze“. Studenti si odnesli, podle čeho se dá podvrh poznat a proč je ještě důležitější ověřovat, odkud obsah pochází.",
        en: "In the first talk we showed how easily a fake video, photo or cloned voice can be made today, and above all how that fuels scams: from fake investments featuring familiar faces to messages like “mum, I’ve got a new number, send money.” Students left knowing how to spot a forgery and why it matters even more to check where content comes from.",
      },
      {
        type: "h2",
        id: "manipulace",
        cs: "Manipulace na sociálních sítích",
        en: "Manipulation on social media",
      },
      {
        type: "p",
        cs: "Druhá přednáška se věnovala tomu, proč se vztek a šok šíří rychleji než pravda, jak s námi pracují algoritmy a jaké triky používají ti, kdo chtějí ovlivnit, co si myslíme: vytržené citace, falešní odborníci, boti nebo tlak na rychlost.",
        en: "The second talk looked at why anger and shock spread faster than truth, how algorithms work on us, and which tricks people use when they want to shape what we think: quotes ripped from context, fake experts, bots, or pressure to react fast.",
      },
      {
        type: "h2",
        id: "scrollovani",
        cs: "Digitální závislost a scrollování",
        en: "Digital addiction and scrolling",
      },
      {
        type: "p",
        cs: "Ve třetí přednášce jsme mluvili o tom, proč je tak těžké odložit telefon, jak jsou aplikace navržené, aby nás udržely co nejdéle, a co s tím můžeme udělat každý sám za sebe.",
        en: "In the third talk we discussed why it is so hard to put the phone down, how apps are designed to keep us for as long as possible, and what each of us can do about it.",
      },
      {
        type: "gallery",
        items: VIDENSKA_PHOTOS,
      },
      {
        type: "videos",
        items: [
          {
            src: "/photos/news/videnska/prednaska-feed.mp4",
            poster: "/photos/news/videnska/prednaska-feed.webp",
            width: 720,
            height: 1280,
            caption: {
              cs: "Jak vzniká tvůj feed: přednáška na Gymnáziu Vídeňská",
              en: "How your feed is made: a talk at Gymnázium Vídeňská",
            },
          },
          {
            src: "/photos/news/videnska/prednaska-tlacitka.mp4",
            poster: "/photos/news/videnska/prednaska-tlacitka.webp",
            width: 720,
            height: 1280,
            caption: {
              cs: "Sedm automatických tlačítek manipulace",
              en: "Seven automatic buttons of manipulation",
            },
          },
          {
            src: "/photos/news/videnska/prednaska-stroj.mp4",
            poster: "/photos/news/videnska/prednaska-stroj.webp",
            width: 720,
            height: 1280,
            caption: {
              cs: "Co o tobě stroj sbírá",
              en: "What the machine collects about you",
            },
          },
        ],
      },
      {
        type: "quote",
        cs: "Pokud za produkt neplatíš, ty jsi ten produkt.",
        en: "If you don’t pay for the product, you are the product.",
        author: {
          cs: "Z přednášky na Gymnáziu Vídeňská",
          en: "From the talk at Gymnázium Vídeňská",
        },
      },
      {
        type: "h2",
        id: "ohlas",
        cs: "Ohlasy ze školy",
        en: "Feedback from the school",
      },
      {
        type: "p",
        cs: "Přednášky vedl Jan Krejčí, spoluzakladatel a prezident CTRL Europe. Studenti je hodnotili jako velmi zajímavé a dobré ohlasy přišly i od učitelů.",
        en: "The talks were led by Jan Krejčí, co-founder and President of CTRL Europe. Students rated them as very interesting, and teachers sent positive feedback too.",
      },
      {
        type: "p",
        cs: "Gymnáziu Brno, Vídeňská děkujeme za pozvání a všem studentům za pozornost a otázky.",
        en: "Thank you to Gymnázium Brno, Vídeňská for the invitation, and to every student for their attention and questions.",
      },
      {
        type: "h2",
        cs: "Chcete podobný přednáškový den i na své škole?",
        en: "Want a similar lecture day at your school?",
      },
      {
        type: "p",
        cs: [
          "Ozvěte se nám na ",
          { text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
          ".",
        ],
        en: [
          "Get in touch at ",
          { text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
          ".",
        ],
      },
    ],
  },
  {
    slug: "den-hejtmanem",
    date: "2026-11-06",
    published: "2026-11-04",
    banner: {
      variant: "rail",
      date: { cs: "6. listopadu", en: "6 November" },
      points: {
        cs: ["Jihomoravský kraj", "Workshopy", "Jan Krejčí"],
        en: ["South Moravian Region", "Workshops", "Jan Krejčí"],
      },
    },
    category: { cs: "Spolupráce", en: "Cooperation" },
    title: {
      cs: "CTRL Europe oficiálně na soutěži Den hejtmanem",
      en: "CTRL Europe officially joins Den hejtmanem",
    },
    excerpt: {
      cs: "Je to potvrzené: CTRL Europe se zapojí do soutěže Den hejtmanem Jihomoravského kraje. Pro kandidáty připravíme workshopy o online kampaních a Jan Krejčí nás představí už tento pátek.",
      en: "It's confirmed: CTRL Europe will take part in the South Moravian Region's Den hejtmanem competition. We will prepare workshops on online campaigns for candidates, and Jan Krejčí will introduce us this Friday.",
    },
    meta: {
      cs: {
        title: "CTRL Europe oficiálně na soutěži Den hejtmanem | CTRL Europe",
        description:
          "CTRL Europe se zapojí do soutěže Den hejtmanem Jihomoravského kraje. Workshopy o online kampaních a vystoupení Jana Krejčího na zahájení 6. listopadu 2026.",
      },
      en: {
        title: "CTRL Europe officially joins Den hejtmanem | CTRL Europe",
        description:
          "CTRL Europe will take part in the South Moravian Region's Den hejtmanem competition. Workshops on online campaigns and Jan Krejčí speaking at the opening on 6 November 2026.",
      },
    },
    sections: [
      {
        type: "marquee",
        phrases: {
          cs: ["Den hejtmanem.", "Workshopy o kampaních.", "Návrat ke kořenům."],
          en: ["Den hejtmanem.", "Campaign workshops.", "Back to our roots."],
        },
      },
      {
        type: "p",
        cs: "Je to potvrzené: CTRL Europe se zapojí do soutěže Den hejtmanem Jihomoravského kraje. Pro kandidáty připravíme workshopy o tom, jak fungují politické kampaně online, a Jan Krejčí naši organizaci představí účastníkům už tento pátek na slavnostním zahájení.",
        en: "It's confirmed: CTRL Europe will take part in the South Moravian Region's Den hejtmanem competition. For the candidates we will prepare workshops on how political campaigns work online, and Jan Krejčí will introduce our organisation to participants this Friday at the opening ceremony.",
      },
      {
        type: "facts",
        items: [
          {
            label: { cs: "Zahájení", en: "Opening" },
            value: { cs: "6. 11. 2026", en: "6 Nov 2026" },
          },
          {
            label: { cs: "Soutěž", en: "Competition" },
            value: { cs: "Den hejtmanem JMK", en: "Den hejtmanem JMK" },
          },
          {
            label: { cs: "Role", en: "Role" },
            value: { cs: "Partneři", en: "Partners" },
          },
          {
            label: { cs: "Workshopy", en: "Workshops" },
            value: { cs: "Online kampaně", en: "Online campaigns" },
          },
        ],
      },
      {
        type: "h2",
        id: "koreny",
        cs: "Návrat ke kořenům",
        en: "Back to our roots",
      },
      {
        type: "p",
        cs: "Soutěž Den hejtmanem dává studentům možnost na vlastní kůži zažít, jak vypadá politika a vedení kraje. Pro CTRL Europe je to návrat ke kořenům: Jan Krejčí, spoluzakladatel a prezident CTRL Europe, sám soutěž v minulosti vyhrál. Letos se do ní vracíme jako partneři.",
        en: "The Den hejtmanem competition lets students experience first-hand what politics and regional leadership look like. For CTRL Europe it is a return to our roots: Jan Krejčí, co-founder and President of CTRL Europe, once won the competition himself. This year we are coming back as partners.",
      },
      {
        type: "h2",
        id: "workshopy",
        cs: "Workshopy o online kampaních",
        en: "Workshops on online campaigns",
      },
      {
        type: "p",
        cs: "Pro kandidáty na „hejtmana na den“ připravíme workshopy o tom, jak fungují politické kampaně online a na sociálních sítích. Ukážeme, jak se kampaň sestavuje, jak oslovit voliče, jak funguje cílení a algoritmy, ale také kde končí férová komunikace a začíná manipulace. Kandidáti si tak odnesou nejen praktické tipy pro vlastní kampaň, ale i schopnost rozpoznat, když se o ně někdo pokouší jinými než poctivými prostředky.",
        en: "For candidates for “governor for a day” we will prepare workshops on how political campaigns work online and on social media. We will show how a campaign is put together, how to reach voters, how targeting and algorithms work, and also where fair communication ends and manipulation begins. Candidates will leave not only with practical tips for their own campaign, but with the ability to recognise when someone is trying to influence them by less than honest means.",
      },
      {
        type: "quote",
        cs: "Kde končí férová komunikace a začíná manipulace.",
        en: "Where fair communication ends and manipulation begins.",
        author: {
          cs: "Z workshopů pro kandidáty Den hejtmanem",
          en: "From the workshops for Den hejtmanem candidates",
        },
      },
      {
        type: "h2",
        id: "zahajeni",
        cs: "Pátek 6. listopadu: zahájení",
        en: "Friday 6 November: the opening",
      },
      {
        type: "p",
        cs: "Už tento pátek 6. listopadu 2026 vystoupí Jan Krejčí na zahájení soutěže a představí účastníkům CTRL Europe: kdo jsme, co děláme a jak se k nám mohou mladí lidé přidat.",
        en: "This Friday, 6 November 2026, Jan Krejčí will speak at the competition opening and introduce CTRL Europe to participants: who we are, what we do, and how young people can join us.",
      },
      {
        type: "p",
        cs: "Děkujeme organizátorům soutěže Den hejtmanem za důvěru a všem soutěžícím přejeme hodně štěstí. Těšíme se na vás!",
        en: "Thank you to the organisers of Den hejtmanem for their trust, and good luck to all the competitors. We look forward to seeing you!",
      },
    ],
  },
  {
    slug: "dny-ai-cheb",
    date: "2026-11-03",
    published: "2026-11-04",
    cover: "/photos/news/dnyai/aula-hra.webp",
    coverWidth: 1024,
    coverHeight: 768,
    category: { cs: "Proběhlá akce", en: "Past event" },
    title: {
      cs: "Dny AI: studenti z Chebu odhalovali, kdo jim ve volbách lže",
      en: "AI Days: students from Cheb uncovered who was lying to them in an election",
    },
    excerpt: {
      cs: "Čtyři workshopy, 32 týmů a jeden kandidát, který celý den lhal. Na Dnech AI jsme studentům Gymnázia Cheb ukázali, jak snadno se dá na sítích zmanipulovat volby.",
      en: "Four workshops, 32 teams and one candidate who lied all day. At AI Days we showed Gymnázium Cheb students how easily an election can be manipulated online.",
    },
    meta: {
      cs: {
        title: "Dny AI: studenti z Chebu odhalovali, kdo jim ve volbách lže | CTRL Europe",
        description:
          "Čtyři workshopy na Gymnáziu Cheb, 32 týmů a hra o fiktivní volby. Studenti odhalovali manipulační triky a večer následovala přednáška v Krajské knihovně Karlovy Vary.",
        image: "/photos/news/dnyai/aula-hra.webp",
      },
      en: {
        title: "AI Days: Cheb students uncovered who was lying in an election | CTRL Europe",
        description:
          "Four workshops at Gymnázium Cheb, 32 teams and a fictional election game. Students uncovered manipulation tricks, followed by an evening talk at the Karlovy Vary Regional Library.",
        image: "/photos/news/dnyai/aula-hra.webp",
      },
    },
    sections: [
      {
        type: "marquee",
        phrases: {
          cs: ["Čtyři workshopy.", "32 týmů.", "Jeden kandidát, který lhal."],
          en: ["Four workshops.", "32 teams.", "One candidate who lied."],
        },
      },
      {
        type: "p",
        cs: "Čtyři workshopy, 32 týmů a jeden kandidát, který celý den lhal. Na Dnech AI v Karlovarském kraji jsme studentům Gymnázia Cheb ukázali, jak snadno se dá na sítích zmanipulovat celé volby, a zakončili jsme je přednáškou pro veřejnost v Krajské knihovně Karlovy Vary.",
        en: "Four workshops, 32 teams and one candidate who lied all day. At AI Days in the Karlovy Vary Region we showed Gymnázium Cheb students how easily an entire election can be manipulated online, and we closed with a public talk at the Karlovy Vary Regional Library.",
      },
      {
        type: "p",
        cs: "Na pozvání Krajského inovačního centra Karlovarského kraje jsme se 2. a 3. listopadu 2026 zapojili do akce Dny AI. Pro studenty Gymnázia Cheb jsme připravili čtyři devadesátiminutové workshopy, každý zhruba pro 40 studentů. Místo přednášky jsme ale tentokrát postavili hru.",
        en: "At the invitation of the Karlovy Vary Region Innovation Centre, we joined AI Days on 2 and 3 November 2026. For Gymnázium Cheb students we prepared four ninety-minute workshops, each for about 40 students. Instead of a lecture, this time we built a game.",
      },
      {
        type: "facts",
        items: [
          {
            label: { cs: "Kdy", en: "When" },
            value: { cs: "2.–3. 11. 2026", en: "2–3 Nov 2026" },
          },
          {
            label: { cs: "Workshopy", en: "Workshops" },
            value: { cs: "4 × 90 min", en: "4 × 90 min" },
          },
          {
            label: { cs: "Týmy", en: "Teams" },
            value: { cs: "32", en: "32" },
          },
          {
            label: { cs: "Odhalilo lháře", en: "Found the liar" },
            value: { cs: "asi 20 týmů", en: "about 20 teams" },
          },
        ],
      },
      {
        type: "h2",
        id: "volby",
        cs: "Volby, které se nesmí prohrát",
        en: "An election that must not be lost",
      },
      {
        type: "p",
        cs: "Studenti se rozdělili do týmů po pěti a stali se redakcemi studentského zpravodaje. Ve fiktivních volbách hejtmana školství kandidovali tři lidé a jeden z nich tajně chystal zavedení školy i v sobotu. Po sítích se přitom celý den šířila videa, články, fotky a „zaručené“ informace o všech třech. Týmy měly 50 minut na to, aby zjistily, kdo jim lže.",
        en: "Students split into teams of five and became newsrooms for a student paper. In a fictional election for education commissioner, three people were running, and one of them was secretly planning Saturday school. All day, videos, articles, photos and “guaranteed” tips about all three spread online. Teams had 50 minutes to find out who was lying to them.",
      },
      {
        type: "p",
        cs: "Každá obálka, kterou postupně otevíraly, skrývala jeden z nejčastějších triků manipulace: citaci vytrženou z kontextu, falešného odborníka se zmanipulovaným grafem, starou zprávu vydanou jako novinku, falešný účet, fotku upravenou pomocí umělé inteligence, podvodnou petici sbírající osobní údaje i síť botů. Studenti se je učili rozpoznat tak, že je museli sami odhalit.",
        en: "Each envelope they opened hid one of the most common manipulation tricks: a quote ripped from context, a fake expert with a doctored chart, an old story dressed up as breaking news, a fake account, an AI-edited photo, a scam petition harvesting personal data, and a bot network. Students learned to spot them by having to uncover them themselves.",
      },
      {
        type: "p",
        cs: "Tři kandidáty hráli naši lektoři naživo a studenti si je mohli kdykoli vyslechnout. Právě to se ukázalo jako největší tahák: výslechy hru oživily, zvedly motivaci a celá situace díky nim působila mnohem realističtěji.",
        en: "Our lecturers played the three candidates live, and students could interview them at any time. That turned out to be the biggest draw: the interrogations brought the game to life, raised motivation, and made the whole situation feel far more real.",
      },
      {
        type: "h2",
        id: "fotky",
        cs: "Z průběhu workshopů",
        en: "From the workshops",
      },
      {
        type: "gallery",
        items: DNY_AI_PHOTOS,
      },
      {
        type: "videos",
        items: [
          {
            src: "/photos/news/dnyai/workshop-mikrofon.mp4",
            poster: "/photos/news/dnyai/workshop-mikrofon.webp",
            width: 720,
            height: 1280,
            caption: {
              cs: "Ústřižek závěrečného shrnutí celého workshopu a projití příkladů dezinformací a manipulací, se kterými se studenti setkali.",
              en: "A clip from the closing summary of the whole workshop and a walkthrough of the disinformation and manipulation examples the students encountered.",
            },
          },
          {
            src: "/photos/news/dnyai/workshop-studentka.mp4",
            poster: "/photos/news/dnyai/workshop-studentka.webp",
            width: 720,
            height: 1280,
            caption: {
              cs: "Jedna ze studentek „vyslýchá“ jednoho z našich herců (představitele kandidáta) a diskutuje s ním o jeho předvolebním programu.",
              en: "One of the students “interrogates” one of our actors (a candidate) and discusses his campaign platform with him.",
            },
          },
        ],
      },
      {
        type: "h2",
        id: "hlasovani",
        cs: "Hlasování, které všechno ukázalo",
        en: "The vote that showed everything",
      },
      {
        type: "p",
        cs: "Studenti hlasovali dvakrát: hned po úvodní debatě a znovu na konci hry. Po debatě většinou zvítězil sympatický kandidát Daniel Šťastný, tedy právě ten, kdo za celou kampaní lží stál. Na konci hry ale pokaždé vyhrála kandidátka Tereza Vlčková, na kterou se celý den útočilo vytrženými citacemi.",
        en: "Students voted twice: right after the opening debate and again at the end of the game. After the debate, the likeable candidate Daniel Šťastný usually won: the very person behind the lying campaign. By the end of the game, though, the winner was always Tereza Vlčková, the candidate attacked all day with quotes taken out of context.",
      },
      {
        type: "p",
        cs: "Z 32 týmů přišlo zhruba 20 na to, kdo za kampaní stojí, a dokázalo to doložit důkazy. A všichni si odnesli tu nejdůležitější zkušenost: jak rychle se dá názor změnit, když člověk reaguje dřív, než si informaci ověří.",
        en: "Of 32 teams, about 20 worked out who was behind the campaign and backed it up with evidence. And everyone left with the most important lesson: how fast an opinion can flip when you react before you check the information.",
      },
      {
        type: "quote",
        cs: "Jak rychle se dá názor změnit, když člověk reaguje dřív, než si informaci ověří.",
        en: "How fast an opinion can flip when you react before you check the information.",
        author: {
          cs: "Závěr workshopů na Gymnáziu Cheb",
          en: "Takeaway from the Gymnázium Cheb workshops",
        },
      },
      {
        type: "h2",
        id: "vecer",
        cs: "Večer pro veřejnost",
        en: "An evening for the public",
      },
      {
        type: "p",
        cs: "Na Dnech AI jsme také uskutečnili přednášku pro rodiče a veřejnost v Krajské knihovně Karlovy Vary. Mluvili jsme o dezinformacích, o online manipulaci a o tom, jak fungují algoritmy sociálních sítí. Na přednášku navázala živá debata: o tom, proč v USA stále tolik lidí věří, že je Země placatá, proč telefony nemusí nikoho odposlouchávat, aby věděly, co nám ukázat (stačí jim, jak scrollujeme), jak časté jsou dnes bankovní podvody a hlavně jak o tom všem mluvit se staršími i mladšími v rodině.",
        en: "At AI Days we also gave a talk for parents and the public at the Karlovy Vary Regional Library. We spoke about disinformation, online manipulation and how social-media algorithms work. A lively debate followed: why so many people in the US still believe the Earth is flat, why phones do not need to listen in to know what to show us (how we scroll is enough), how common banking scams are today, and above all how to talk about all of this with older and younger people in the family.",
      },
      {
        type: "h2",
        id: "tym",
        cs: "Kdo za tím stál",
        en: "Who made it happen",
      },
      {
        type: "p",
        cs: "Workshopy připravil a vedl lektorský tým CTRL Europe: Jan Krejčí, Iris Maria Zamfir, Robin Kilián, Alžběta Fritzová, Jiří Vítek a Jakub Rašovský.",
        en: "The workshops were prepared and led by the CTRL Europe lecturer team: Jan Krejčí, Iris Maria Zamfir, Robin Kilián, Alžběta Fritzová, Jiří Vítek and Jakub Rašovský.",
      },
      {
        type: "p",
        cs: "Děkujeme Krajskému inovačnímu centru Karlovarského kraje za pozvání a důvěru, Gymnáziu Cheb a Krajské knihovně Karlovy Vary za skvělé přijetí, a všem studentům, kteří s námi vyšetřovali až do poslední minuty.",
        en: "Thanks to the Karlovy Vary Region Innovation Centre for the invitation and trust, to Gymnázium Cheb and the Karlovy Vary Regional Library for the warm welcome, and to every student who investigated with us until the last minute.",
      },
      {
        type: "h2",
        cs: "Chceš podobný workshop na svou školu?",
        en: "Want a similar workshop at your school?",
      },
      {
        type: "p",
        cs: [
          "Hru o volby a workshopy o dezinformacích a online manipulaci bereme i na další školy, zdarma. Napiš na ",
          { text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
          ".",
        ],
        en: [
          "We also bring the election game and workshops on disinformation and online manipulation to other schools, free of charge. Write to ",
          { text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
          ".",
        ],
      },
    ],
  },
  {
    slug: "ctrl-run-2026",
    date: "2026-10-03",
    published: "2026-10-24",
    cover: "/photos/news/ctrl-run/start.webp",
    coverWidth: 1024,
    coverHeight: 768,
    category: { cs: "Proběhlá akce", en: "Past event" },
    title: {
      cs: "CTRL Run 2026: Sto běžců, pět kilometrů a společný cíl pomáhat",
      en: "CTRL Run 2026: A hundred runners, five kilometres and a shared goal to help",
    },
    excerpt: {
      cs: "Přibližně sto běžců se zapojilo do charitativního běhu CTRL Run 2026. Po odečtení nákladů se podařilo získat 10 031 Kč pro organizaci Podané ruce.",
      en: "About a hundred runners joined the CTRL Run 2026 charity run. After costs, it raised 10,031 CZK for Podané ruce.",
    },
    meta: {
      cs: {
        title: "CTRL Run 2026: sto běžců a 10 031 Kč pro Podané ruce | CTRL Europe",
        description:
          "Charitativní běh CTRL Run 2026 v brněnském Komárově. Asi sto běžců, pět kilometrů a čistý výtěžek 10 031 Kč pro organizaci Podané ruce.",
        image: "/photos/news/ctrl-run/start.webp",
      },
      en: {
        title: "CTRL Run 2026: a hundred runners and 10,031 CZK for Podané ruce | CTRL Europe",
        description:
          "The CTRL Run 2026 charity run in Brno-Komárov. About a hundred runners, five kilometres, and net proceeds of 10,031 CZK for Podané ruce.",
        image: "/photos/news/ctrl-run/start.webp",
      },
    },
    sections: [
      {
        type: "marquee",
        phrases: {
          cs: ["Sto běžců.", "Pět kilometrů.", "10 031 Kč."],
          en: ["A hundred runners.", "Five kilometres.", "10,031 CZK."],
        },
      },
      {
        type: "p",
        cs: [
          "Brno, 3. října 2026. Přibližně sto běžců se zapojilo do charitativního běhu CTRL Run 2026, který uspořádala studentská nezisková organizace CTRL Europe. Akce spojila sport, komunitu a podporu prevence digitálních závislostí. Po odečtení organizačních nákladů se podařilo získat 10 031 Kč, které budou předány organizaci ",
          { text: "Podané ruce", href: PODANE_RUCE },
          ".",
        ],
        en: [
          "Brno, 3 October 2026. About a hundred runners took part in CTRL Run 2026, a charity run organised by the student non-profit CTRL Europe. The event brought together sport, community and support for the prevention of digital addictions. After organisational costs, it raised 10,031 CZK, which will be given to ",
          { text: "Podané ruce", href: PODANE_RUCE },
          ".",
        ],
      },
      {
        type: "facts",
        items: [
          {
            label: { cs: "Běžci", en: "Runners" },
            value: { cs: "asi 100", en: "about 100" },
          },
          {
            label: { cs: "Trasa", en: "Distance" },
            value: { cs: "5 km", en: "5 km" },
          },
          {
            label: { cs: "Za akci darujeme", en: "We are donating" },
            value: { cs: "10 031 Kč", en: "10,031 CZK" },
          },
          {
            label: { cs: "Podpora", en: "For" },
            value: { cs: "Podané ruce", en: "Podané ruce" },
          },
        ],
      },
      {
        type: "h2",
        id: "kilometry",
        cs: "Pět kilometrů pro dobrou věc",
        en: "Five kilometres for a good cause",
      },
      {
        type: "p",
        cs: "Za slunečného počasí se v brněnském Komárově sešli běžci, dobrovolníci a podporovatelé, aby společně absolvovali pětikilometrovou trasu a přispěli na dobrou věc.",
        en: "On a sunny day in Brno's Komárov, runners, volunteers and supporters came together to cover a five-kilometre course and contribute to a good cause.",
      },
      {
        type: "p",
        cs: "CTRL Run nebyl pouze sportovní událostí. Jeho hlavní myšlenkou bylo upozornit na problematiku digitálních závislostí a připomenout význam osobních setkání, pohybu a aktivit mimo digitální prostředí.",
        en: "CTRL Run was not only a sporting event. Its main idea was to draw attention to digital addictions and to the value of meeting in person, moving, and spending time away from screens.",
      },
      {
        type: "p",
        cs: "Na průběhu akce se podílela řada dobrovolníků, kteří pomáhali s organizací i zajištěním trasy. Ta vedla mimo jiné přes pozemní komunikaci, kde členové organizačního týmu koordinovali pohyb běžců.",
        en: "A number of volunteers helped run the day and look after the course. The route crossed a public road, where members of the organising team coordinated the runners.",
      },
      {
        type: "h2",
        id: "fotky",
        cs: "Z průběhu akce",
        en: "From the day",
      },
      {
        type: "gallery",
        items: CTRL_RUN_PHOTOS,
      },
      {
        type: "videos",
        items: [
          {
            src: "/photos/news/ctrl-run/start-beh.mp4",
            poster: "/photos/news/ctrl-run/start-beh.webp",
            width: 720,
            height: 1280,
            caption: {
              cs: "Start pod obloukem",
              en: "The start under the arch",
            },
          },
          {
            src: "/photos/news/ctrl-run/prubeh.mp4",
            poster: "/photos/news/ctrl-run/prubeh.webp",
            width: 720,
            height: 1280,
            caption: {
              cs: "Stánek, občerstvení a večer",
              en: "The stand, refreshments and the evening",
            },
          },
        ],
      },
      {
        type: "h2",
        id: "program",
        cs: "Více než jen běh",
        en: "More than a run",
      },
      {
        type: "p",
        cs: "Program zdaleka nekončil v cíli pětikilometrové trasy. Účastníci se mohli zapojit do tomboly, setkat se se zástupci organizace Podané ruce a užít si doprovodný program, jehož součástí byla také účast Armády České republiky.",
        en: "The programme did not end at the finish of the five-kilometre course. Participants could join a raffle, meet people from Podané ruce and enjoy a side programme that included the Army of the Czech Republic.",
      },
      {
        type: "p",
        cs: "Akci doplnila společenská party, která nabídla prostor pro neformální setkávání a navazování nových kontaktů.",
        en: "A party alongside the run left room for informal conversations and new contacts.",
      },
      {
        type: "p",
        cs: "Celý den tak nebyl jen o sportovních výkonech, ale především o společném zážitku, spolupráci a ochotě pomáhat.",
        en: "The whole day was less about sporting results and more about a shared experience, cooperation and a willingness to help.",
      },
      {
        type: "h2",
        id: "vytezek",
        cs: "10 031 Kč na podporu prevence digitálních závislostí",
        en: "10,031 CZK for the prevention of digital addictions",
      },
      {
        type: "p",
        cs: "Díky běžcům, partnerům a všem, kteří akci podpořili, se podařilo získat čistý výtěžek 10 031 Kč po odečtení nákladů na organizaci.",
        en: "Thanks to the runners, partners and everyone who supported the event, the net proceeds came to 10,031 CZK after organisational costs.",
      },
      {
        type: "p",
        cs: [
          "Tato částka bude předána organizaci ",
          { text: "Podané ruce", href: PODANE_RUCE },
          ", která se dlouhodobě věnuje prevenci a pomoci lidem potýkajícím se se závislostmi.",
        ],
        en: [
          "The sum will be given to ",
          { text: "Podané ruce", href: PODANE_RUCE },
          ", which has long worked on prevention and on helping people living with addiction.",
        ],
      },
      {
        type: "p",
        cs: "Pro CTRL Europe představuje výsledek nejen finanční příspěvek na dobrou věc, ale také důkaz, že mladí lidé dokážou proměnit vlastní iniciativu v konkrétní pomoc druhým.",
        en: "For CTRL Europe, the result is a financial contribution to a good cause, and proof that young people can turn their own initiative into concrete help for others.",
      },
      {
        type: "h2",
        id: "tym",
        cs: "Za úspěchem stál společný tým",
        en: "A shared team behind the result",
      },
      {
        type: "p",
        cs: "Přípravu a realizaci CTRL Run 2026 zajišťoval event management tým CTRL Europe ve spolupráci s dalšími členy organizace a dobrovolníky.",
        en: "CTRL Run 2026 was prepared and run by the CTRL Europe event management team, together with other members of the organisation and volunteers.",
      },
      {
        type: "p",
        cs: "Organizace podobné události vyžaduje mnoho práce, která často zůstává v pozadí: od plánování a komunikace s partnery přes přípravu programu až po zajištění samotného průběhu běhu.",
        en: "An event like this takes a lot of work that often stays in the background: from planning and talking to partners, through building the programme, to keeping the run itself on track.",
      },
      {
        type: "p",
        cs: "Velké poděkování proto patří všem členům CTRL Europe a dobrovolníkům, kteří věnovali svůj čas, energii a úsilí tomu, aby se akce mohla uskutečnit.",
        en: "Thank you to every member of CTRL Europe and to the volunteers who gave their time, energy and effort so the event could happen.",
      },
      {
        type: "p",
        cs: "Stejně důležitou roli sehráli sponzoři a partneři, zejména Birell, JUKO Petfood a HUDY, jejichž podpora pomohla při realizaci akce a zajištění doprovodného programu. Poděkování patří také organizaci Podané ruce a Armádě České republiky za jejich účast a spolupráci.",
        en: "Sponsors and partners played an equally important part, especially Birell, JUKO Petfood and HUDY, whose support helped make the event and the side programme possible. Thanks also to Podané ruce and the Army of the Czech Republic for taking part.",
      },
      {
        type: "p",
        cs: "A především děkujeme všem přibližně sto běžcům, kteří se rozhodli věnovat svůj čas, energii a sportovní výkon dobré věci. Právě jejich účast dala celé události skutečný smysl.",
        en: "And above all, thank you to the hundred or so runners who chose to give their time, energy and a sporting effort to a good cause. Their taking part is what gave the day its meaning.",
      },
      {
        type: "h2",
        id: "krok",
        cs: "Jeden běh, společný krok vpřed",
        en: "One run, a shared step forward",
      },
      {
        type: "p",
        cs: "CTRL Run 2026 ukázal, že charitativní akce nemusí být jen o získávání finančních prostředků. Může být také příležitostí k setkávání, budování komunity a otevírání důležitých společenských témat.",
        en: "CTRL Run 2026 showed that a charity event can be more than a way to raise money. It can also be a chance to meet, to build a community and to open important social topics.",
      },
      {
        type: "p",
        cs: "Pět kilometrů, přibližně sto běžců a 10 031 Kč určených na pomoc druhým: to jsou konkrétní výsledky dne, za kterým stálo úsilí mladých organizátorů, dobrovolníků a podporovatelů.",
        en: "Five kilometres, about a hundred runners and 10,031 CZK for helping others: those are the concrete results of a day built by young organisers, volunteers and supporters.",
      },
      {
        type: "quote",
        cs: "Protože někdy stačí odložit telefon, nazout běžecké boty a udělat společně první krok.",
        en: "Because sometimes all it takes is putting the phone down, lacing up your running shoes and taking the first step together.",
      },
    ],
  },
  {
    slug: "erasmus-slovensko",
    date: "2026-10-23",
    published: "2026-09-27",
    invite: {
      cs: "/photos/news/slovensko-cs.webp",
      en: "/photos/news/slovensko-en.webp",
    },
    inviteWidth: NEWS_INVITE.width,
    inviteHeight: NEWS_INVITE.height,
    banner: {
      variant: "split",
      date: { cs: "23.–29. října", en: "23–29 October" },
      points: {
        cs: ["Slovensko", "Fak(e)ticky", "3–4 studenti"],
        en: ["Slovakia", "Fak(e)ticky", "3–4 students"],
      },
    },
    category: { cs: "Spolupráce", en: "Cooperation" },
    title: {
      cs: "Naši lidé jedou na Slovensko",
      en: "Our people are going to Slovakia",
    },
    excerpt: {
      cs: "Ve spolupráci s Fak(e)ticky vysíláme koncem října 3–4 studenty na týdenní mezinárodní výměnu o digitální a mediální gramotnosti.",
      en: "With Fak(e)ticky, we are sending 3–4 students at the end of October on a week-long international exchange on digital and media literacy.",
    },
    meta: {
      cs: {
        title: "Naši lidé jedou na Slovensko | CTRL Europe",
        description:
          "23.–29. října 2026 vyráží 3–4 studenti CTRL Europe na Slovensko na výměnu s organizací Fak(e)ticky. Týden workshopů o mediální gramotnosti a fact-checkingu.",
      },
      en: {
        title: "Our people are going to Slovakia | CTRL Europe",
        description:
          "From 23 to 29 October 2026, 3–4 CTRL Europe students travel to Slovakia for an exchange with Fak(e)ticky. A week of workshops on media literacy and fact-checking.",
      },
    },
    sections: [
      {
        type: "marquee",
        phrases: {
          cs: ["23.–29. října.", "Slovensko.", "Fak(e)ticky."],
          en: ["23–29 October.", "Slovakia.", "Fak(e)ticky."],
        },
      },
      {
        type: "p",
        cs: "Ve spolupráci s Fak(e)ticky vysíláme koncem října 3–4 naše studenty na týdenní mezinárodní výměnu zaměřenou na digitální gramotnost a mediální vzdělávání.",
        en: "With Fak(e)ticky, we are sending 3–4 of our students at the end of October on a week-long international exchange focused on digital literacy and media education.",
      },
      {
        type: "h2",
        id: "vymena",
        cs: "Výměna zkušeností napříč hranicemi",
        en: "An exchange of experience across borders",
      },
      {
        type: "p",
        cs: "Od 23. do 29. října 2026 vyrážíme na Slovensko na mezinárodní výměnu pořádanou ve spolupráci s organizací Fak(e)ticky, naším dlouholetým partnerem v mediální gramotnosti a fact-checkingu.",
        en: "From 23 to 29 October 2026 we are heading to Slovakia for an international exchange organised with Fak(e)ticky, our long-standing partner in media literacy and fact-checking.",
      },
      {
        type: "p",
        cs: "Cílem je propojit mladé lidi ze středoevropského regionu, kteří se stejně jako my zajímají o digitální gramotnost, kritické myšlení a boj proti dezinformacím, a naučit se navzájem věci, které v naší práci skutečně používáme.",
        en: "The aim is to connect young people from Central Europe who, like us, care about digital literacy, critical thinking and pushing back against disinformation, and to teach each other things we actually use in our work.",
      },
      {
        type: "facts",
        items: [
          {
            label: { cs: "Kdy", en: "When" },
            value: { cs: "23.–29. 10. 2026", en: "23–29 Oct 2026" },
          },
          {
            label: { cs: "Kde", en: "Where" },
            value: { cs: "Slovensko", en: "Slovakia" },
          },
          {
            label: { cs: "Účastníci", en: "Participants" },
            value: { cs: "3–4 studenti", en: "3–4 students" },
          },
          {
            label: { cs: "Délka", en: "Length" },
            value: { cs: "7 dní", en: "7 days" },
          },
        ],
      },
      {
        type: "h2",
        id: "partner",
        cs: "Kdo je Fak(e)ticky",
        en: "Who Fak(e)ticky is",
      },
      {
        type: "p",
        cs: "Fak(e)ticky je organizace zaměřená na mediální gramotnost, fact-checking a kritické myšlení. Dělají přesně to co my, jen z jiného úhlu. Tam, kde my učíme rozpoznávat manipulaci a deepfakes, oni učí, jak ověřovat fakta a pracovat se zdroji.",
        en: "Fak(e)ticky works on media literacy, fact-checking and critical thinking: the same field as us, from another angle. Where we teach people to spot manipulation and deepfakes, they teach how to verify facts and work with sources.",
      },
      {
        type: "p",
        cs: "Je to partner CTRL Europe pro společné workshopy, výzkum a mezinárodní výměny.",
        en: "They are a CTRL Europe partner for joint workshops, research and international exchanges.",
      },
      {
        type: "h2",
        id: "tyden",
        cs: "Týden na Slovensku",
        en: "A week in Slovakia",
      },
      {
        type: "p",
        cs: "Přesný program má na starosti Fak(e)ticky. Čekat můžete mix workshopů, výměny zkušeností a poznávání, jak podobná práce vypadá v jiné zemi.",
        en: "Fak(e)ticky is in charge of the exact programme. Expect a mix of workshops, shared experience and a look at how similar work is done in another country.",
      },
      {
        type: "timeline",
        items: [
          {
            time: { cs: "Den 1", en: "Day 1" },
            cs: "Příjezd a seznámení s hostitelskou organizací a ostatními účastníky výměny.",
            en: "Arrival, and meeting the host organisation and the other people on the exchange.",
          },
          {
            time: { cs: "Dny 2–5", en: "Days 2–5" },
            cs: "Workshopy a sdílení metodik. Společná práce na mediální gramotnosti a digitální bezpečnosti.",
            en: "Workshops and shared methods. Working together on media literacy and digital safety.",
          },
          {
            time: { cs: "Dny 6–7", en: "Days 6–7" },
            cs: "Reflexe, plánování další spolupráce a cesta domů.",
            en: "Reflection, planning further cooperation, and the journey home.",
          },
        ],
      },
      {
        type: "h2",
        id: "proc",
        cs: "Sami se neučíme nejlíp",
        en: "We don't learn best on our own",
      },
      {
        type: "p",
        cs: "CTRL Europe roste rychle, ale růst neznamená dělat vše sami od nuly. V jiných zemích jsou organizace, které řeší podobné problémy jinými metodami. Tahle výměna je o tom vzít to, co jinde funguje, a přinést to zpátky do práce ve školách po celé střední Evropě.",
        en: "CTRL Europe is growing fast, but growth does not mean building everything from scratch. In other countries, organisations tackle similar problems with different methods. This exchange is about taking what works elsewhere and bringing it back into our work in schools across Central Europe.",
      },
      {
        type: "p",
        cs: "Je to taky první krok k dlouhodobější spolupráci s Fak(e)ticky: společné workshopy, výzkum a možná i společná účast na CTRL Summitu příští rok.",
        en: "It is also the first step toward a longer cooperation with Fak(e)ticky: joint workshops, research, and possibly a shared presence at CTRL Summit next year.",
      },
      {
        type: "h2",
        cs: "Chceš se zapojit příště?",
        en: "Want to join next time?",
      },
      {
        type: "p",
        cs: [
          "Mezinárodní výměny jsou jedna z příležitostí, které členům CTRL Europe nabízíme. ",
          { text: "Přidej se k nám", href: "/apply" },
          ".",
        ],
        en: [
          "International exchanges are one of the opportunities we offer CTRL Europe members. ",
          { text: "Join us", href: "/apply" },
          ".",
        ],
      },
    ],
  },
  {
    slug: "dny-ai",
    date: "2026-11-01",
    published: "2026-09-27",
    invite: {
      cs: "/photos/news/dny-ai-cs.webp",
      en: "/photos/news/dny-ai-en.webp",
    },
    inviteWidth: NEWS_INVITE.width,
    inviteHeight: NEWS_INVITE.height,
    banner: {
      variant: "orb",
      date: { cs: "1.–3. listopadu", en: "1–3 November" },
      points: {
        cs: ["Dezinformace", "Deepfakes", "Manipulace"],
        en: ["Disinformation", "Deepfakes", "Manipulation"],
      },
    },
    category: { cs: "Vzdělávání", en: "Education" },
    title: {
      cs: "Vyrážíme na Dny AI",
      en: "We're heading to AI Days",
    },
    excerpt: {
      cs: "1.–3. listopadu jedeme na Dny AI s workshopem o dezinformacích, deepfakes a manipulaci.",
      en: "On 1–3 November we are going to AI Days with a workshop on disinformation, deepfakes and manipulation.",
    },
    meta: {
      cs: {
        title: "Vyrážíme na Dny AI | CTRL Europe",
        description:
          "1.–3. listopadu 2026 jedeme na Dny AI s workshopem o dezinformacích, deepfakes a manipulaci.",
      },
      en: {
        title: "We're heading to AI Days | CTRL Europe",
        description:
          "On 1–3 November 2026 we are going to AI Days with a workshop on disinformation, deepfakes and manipulation.",
      },
    },
    sections: [
      {
        type: "marquee",
        phrases: {
          cs: ["1.–3. listopadu.", "Dny AI.", "Dezinformace, deepfakes, manipulace."],
          en: ["1–3 November.", "AI Days.", "Disinformation, deepfakes, manipulation."],
        },
      },
      {
        type: "p",
        cs: "1.–3. listopadu vyrážíme na Dny AI. Bereme s sebou workshop o dezinformacích, deepfakes a manipulaci.",
        en: "On 1–3 November we are heading to AI Days. We are bringing a workshop on disinformation, deepfakes and manipulation.",
      },
      {
        type: "h2",
        id: "workshop",
        cs: "O čem je workshop",
        en: "What the workshop is about",
      },
      {
        type: "p",
        cs: "Dezinformace. Deepfakes. Manipulace. Tři věci, které studenti potkávají každý den a které se ve škole skoro neučí.",
        en: "Disinformation. Deepfakes. Manipulation. Three things students run into every day, and that school barely teaches.",
      },
      {
        type: "facts",
        items: [
          {
            label: { cs: "Kdy", en: "When" },
            value: { cs: "1.–3. 11. 2026", en: "1–3 Nov 2026" },
          },
          {
            label: { cs: "Kam", en: "Where" },
            value: { cs: "Dny AI", en: "AI Days" },
          },
          {
            label: { cs: "Workshop", en: "Workshop" },
            value: { cs: "Dezinformace, deepfakes, manipulace", en: "Disinformation, deepfakes, manipulation" },
          },
        ],
      },
      {
        type: "quote",
        cs: "Chceme, aby studenti poznali dezinformaci, deepfake i manipulaci dřív, než jim uvěří.",
        en: "We want students to recognise disinformation, a deepfake and manipulation before they believe them.",
        author: {
          cs: "Tým vedení CTRL Europe",
          en: "The CTRL Europe leadership team",
        },
      },
      {
        type: "h2",
        cs: "Chceš workshop na svou školu?",
        en: "Want the workshop at your school?",
      },
      {
        type: "p",
        cs: [
          "Workshop o dezinformacích, deepfakes a manipulaci bereme i na školy, zdarma. Napiš na ",
          { text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
          ".",
        ],
        en: [
          "We also bring the workshop on disinformation, deepfakes and manipulation into schools, free of charge. Write to ",
          { text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
          ".",
        ],
      },
    ],
  },
  {
    slug: "ctrl-challenge",
    date: "2026-12-08",
    published: "2026-09-27",
    invite: {
      cs: "/photos/news/challenge-cs.webp",
      en: "/photos/news/challenge-en.webp",
    },
    inviteWidth: NEWS_INVITE.width,
    inviteHeight: NEWS_INVITE.height,
    banner: {
      variant: "rail",
      date: { cs: "8. prosince", en: "8 December" },
      points: {
        cs: ["Bez AI", "Týmy", "Střední školy"],
        en: ["No AI", "Teams", "Secondary schools"],
      },
    },
    category: { cs: "Soutěž", en: "Competition" },
    title: {
      cs: "Staňte se digitálním vyšetřovatelem",
      en: "Become a digital investigator",
    },
    excerpt: {
      cs: "8. prosince pořádáme CTRL Challenge, vyšetřovací kybernetickou soutěž pro středoškoláky, kde týmy řeší reálné případy manipulace a dezinformací.",
      en: "On 8 December we are holding CTRL Challenge, an investigative cybersecurity competition for secondary-school students, where teams work real cases of manipulation and disinformation.",
    },
    meta: {
      cs: {
        title: "CTRL Challenge: staňte se digitálním vyšetřovatelem | CTRL Europe",
        description:
          "8. prosince 2026 CTRL Challenge v Brně. Týmy středoškoláků vyšetřují reálné případy manipulace bez umělé inteligence. Registrace je uzavřená.",
      },
      en: {
        title: "CTRL Challenge: become a digital investigator | CTRL Europe",
        description:
          "CTRL Challenge on 8 December 2026. Secondary-school teams investigate real cases of manipulation, without artificial intelligence. Registration is closed.",
      },
    },
    sections: [
      {
        type: "marquee",
        phrases: {
          cs: ["8. prosince.", "Bez umělé inteligence.", "Jen důkazy."],
          en: ["8 December.", "No artificial intelligence.", "Just the evidence."],
        },
      },
      {
        type: "p",
        cs: "8. prosince pořádáme CTRL Challenge, vyšetřovací kybernetickou soutěž pro středoškoláky a gymnazisty. Týmy vyšetřují reálné případy manipulace a dezinformací.",
        en: "On 8 December we are holding CTRL Challenge, an investigative cybersecurity competition for secondary-school and grammar-school students. Teams investigate real cases of manipulation and disinformation.",
      },
      {
        type: "h2",
        id: "slozka",
        cs: "Vyšetřovací složka na stole",
        en: "A case file on the table",
      },
      {
        type: "p",
        cs: "CTRL Challenge podporuje kritické myšlení, argumentaci a přemýšlení v kybernetické bezpečnosti. Soutěžní týmy dostanou na místě vyšetřovací složku s reálnými případy manipulace, dezinformací, dezinformačních kanálů a útoků pomocí umělé inteligence.",
        en: "CTRL Challenge builds critical thinking, argumentation and reasoning about cybersecurity. On the day, teams receive a case file with real instances of manipulation, disinformation, disinformation channels and attacks that use artificial intelligence.",
      },
      {
        type: "p",
        cs: "Reálný případ digitální manipulace čeká na vyšetření. Žádná umělá inteligence nepomůže: na místě bude technicky zajištěno, že nebude dostupná. Jen vy, důkazy a váš úsudek.",
        en: "A real case of digital manipulation is waiting to be investigated. Artificial intelligence will not help: the room will be set up so it is not available. Just you, the evidence and your judgement.",
      },
      {
        type: "facts",
        items: [
          {
            label: { cs: "Kdy", en: "When" },
            value: { cs: "8. 12. 2026", en: "8 Dec 2026" },
          },
          {
            label: { cs: "Pro koho", en: "Who" },
            value: { cs: "Střední školy", en: "Secondary schools" },
          },
          {
            label: { cs: "Formát", en: "Format" },
            value: { cs: "Týmové vyšetřování", en: "Team investigation" },
          },
          {
            label: { cs: "Registrace", en: "Registration" },
            value: { cs: "Uzavřená", en: "Closed" },
          },
        ],
      },
      {
        type: "h2",
        id: "pravidla",
        cs: "Vyšetřování krok za krokem",
        en: "The investigation, step by step",
      },
      {
        type: "timeline",
        items: [
          {
            time: "01",
            cs: "Bez umělé inteligence. Vyšetřování probíhá na technice, kde je AI záměrně nedostupná; rozhoduje vlastní úsudek.",
            en: "No artificial intelligence. The investigation runs on equipment where AI is deliberately unavailable; your own judgement decides.",
          },
          {
            time: "02",
            cs: "Přibývající indicie. Během dne dostávají týmy nové stopy a skládají případ postupně dohromady.",
            en: "Clues keep arriving. Through the day, teams receive new leads and piece the case together as they go.",
          },
          {
            time: "03",
            cs: "Obhajoba případu. Na konci dne musí tým svůj závěr obhájit před ostatními týmy, které mu oponují.",
            en: "Defending the case. At the end of the day the team has to defend its conclusion in front of the other teams, who argue back.",
          },
          {
            time: "04",
            cs: "Bez nutných znalostí. Zapojit se může kdokoliv ze střední školy nebo gymnázia; rozšířené znalosti kyberbezpečnosti nejsou potřeba.",
            en: "No specialist knowledge required. Anyone from a secondary school or grammar school can take part; you do not need an advanced background in cybersecurity.",
          },
        ],
      },
      {
        type: "h2",
        id: "ceny",
        cs: "Ceny pro nejlepší týmy",
        en: "Prizes for the best teams",
      },
      {
        type: "table",
        head: {
          cs: ["Místo", "Cena"],
          en: ["Place", "Prize"],
        },
        rows: [
          {
            cs: ["1. místo", "Hlavní cena a certifikát"],
            en: ["1st place", "Main prize and a certificate"],
          },
          {
            cs: ["2. místo", "Certifikát a odměna"],
            en: ["2nd place", "Certificate and a reward"],
          },
          {
            cs: ["3. místo", "Certifikát a merch"],
            en: ["3rd place", "Certificate and merch"],
          },
        ],
      },
      {
        type: "p",
        cs: "Všichni účastníci odcházejí s certifikátem účasti, který půjde ověřit online.",
        en: "Every participant leaves with a certificate of participation that can be verified online.",
      },
      {
        type: "quote",
        cs: "Bez AI, bez nápovědy: jen vlastní hlava a důkazy na stole.",
        en: "No AI, no hints: just your own head and the evidence on the table.",
        author: {
          cs: "CTRL Europe",
          en: "CTRL Europe",
        },
      },
      {
        type: "p",
        cs: "Registrace týmů je uzavřená.",
        en: "Team registration is closed.",
      },
    ],
  },
  {
    slug: "ctrl-day",
    date: "2027-01-19",
    published: "2026-12-07",
    invite: {
      cs: "/photos/news/ctrl-day-cs.webp",
      en: "/photos/news/ctrl-day-en.webp",
    },
    inviteWidth: NEWS_INVITE.width,
    inviteHeight: NEWS_INVITE.height,
    banner: {
      variant: "watermark",
      mark: { cs: "19", en: "19" },
      date: { cs: "19. ledna 2027", en: "19 January 2027" },
      lead: {
        cs: "Den, kdy mladí převezmou kontrolu",
        en: "The day young people take control",
      },
      points: {
        cs: ["Brno", "130 míst", "Zdarma"],
        en: ["Brno", "130 places", "Free"],
      },
    },
    category: { cs: "Konference", en: "Conference" },
    title: {
      cs: "CTRL Day 2027: den, kdy mladí převezmou kontrolu",
      en: "CTRL Day 2027: the day young people take control",
    },
    excerpt: {
      cs: "19. ledna 2027 v aule Krajského úřadu Jihomoravského kraje. Studentská konference, kde mají hlavní slovo mladí. 130 míst, vstup zdarma s registrací.",
      en: "19 January 2027 in the assembly hall of the South Moravian Region. A student conference where young people have the floor. 130 places, free with registration.",
    },
    meta: {
      cs: {
        title: "CTRL Day 2027: den, kdy mladí převezmou kontrolu | CTRL Europe",
        description:
          "CTRL Day 19. ledna 2027 v Brně na Cejlu. Konference pro studenty středních škol: přednášky, debata a studentský parlament. 130 míst, vstup zdarma s registrací.",
      },
      en: {
        title: "CTRL Day 2027: the day young people take control | CTRL Europe",
        description:
          "CTRL Day on 19 January 2027 in Brno. A conference for secondary-school students: talks, a live debate and a student parliament. 130 places, free with registration.",
      },
    },
    sections: [
      {
        type: "marquee",
        phrases: {
          cs: ["19. ledna 2027.", "130 míst.", "Hlas mají mladí."],
          en: ["19 January 2027.", "130 places.", "Young people have the floor."],
        },
      },
      {
        type: "p",
        cs: "Telefon máme v ruce od rána do večera. Aplikace vědí, co nás baví, co nás naštve a kdy jsme nejvíc unavení. Deepfaky jsou k nerozeznání od skutečnosti a umělá inteligence umí napsat zprávu, která zní jako od kamaráda. Kdo má dnes kontrolu, my, nebo naše obrazovky?",
        en: "We have a phone in our hands from morning to night. Apps know what we enjoy, what makes us angry and when we are most tired. Deepfakes are hard to tell from the real thing, and artificial intelligence can write a message that sounds like it came from a friend. Who is in control today, us, or our screens?",
      },
      {
        type: "p",
        cs: "Přesně tohle bude téma CTRL Day, studentské konference, kterou pořádá CTRL Europe. Nebude to další den, kdy dospělí sedí na pódiu a studenti v lavicích jen poslouchají. Na CTRL Day budou mít hlavní slovo mladí: budou se ptát, diskutovat, hlasovat a formulovat návrhy, které nezůstanou jen v sále.",
        en: "That is the subject of CTRL Day, a student conference organised by CTRL Europe. It will not be another day of adults on the stage and students in the seats, only listening. At CTRL Day, young people have the floor: they will ask, discuss, vote and draft proposals that will not stay inside the hall.",
      },
      {
        type: "facts",
        items: [
          {
            label: { cs: "Kdy", en: "When" },
            value: { cs: "19. 1. 2027", en: "19 Jan 2027" },
          },
          {
            label: { cs: "Kde", en: "Where" },
            value: { cs: "Cejl, Brno", en: "Cejl, Brno" },
          },
          {
            label: { cs: "Kapacita", en: "Capacity" },
            value: { cs: "130 míst", en: "130 places" },
          },
          {
            label: { cs: "Vstup", en: "Entry" },
            value: { cs: "zdarma", en: "free" },
          },
        ],
      },
      {
        type: "h2",
        id: "proc",
        cs: "Proč CTRL Day",
        en: "Why CTRL Day",
      },
      {
        type: "p",
        cs: "CTRL Europe se věnuje dvěma tématům, která se týkají každého z nás: digitální závislosti a manipulaci v online světě. Z nich vycházejí otázky, které mladí řeší každý den. Je normální scrollovat do dvou do rána? Jak poznat deepfake? Proč nám algoritmus pořád ukazuje to samé? Kdo stojí za dezinformacemi a jak na ně nenaletět? Jak používat AI tak, aby pomáhala, a ne ovládala?",
        en: "CTRL Europe works on two subjects that concern every one of us: digital addiction and manipulation online. They lead to questions young people deal with every day. Is it normal to scroll until two in the morning? How do you spot a deepfake? Why does the algorithm keep showing the same thing? Who is behind disinformation, and how do you avoid falling for it? How do you use AI so that it helps, rather than takes over?",
      },
      {
        type: "p",
        cs: "Na CTRL Day dostanou tyhle otázky prostor, odpovědi od odborníků a hlavně hlas studentů.",
        en: "At CTRL Day these questions get room, answers from practitioners, and above all the voice of students.",
      },
      {
        type: "h2",
        id: "program",
        cs: "Jak bude den vypadat",
        en: "What the day looks like",
      },
      {
        type: "h3",
        cs: "Dopoledne: přednášky, které si vybereš sám",
        en: "Morning: talks you choose yourself",
      },
      {
        type: "p",
        cs: "Program nebude stejný pro všechny. Dopoledne proběhnou tři bloky paralelních přednášek, v každém bloku zhruba tři najednou, celkem 10 až 12 přednášek. Až zveřejníme seznam, každý účastník si předem vybere, na které chce jít. Přednášky povedou odborníci, se kterými CTRL Europe spolupracuje, například psychologové, psychiatři, pedagogové, odborníci na kybernetickou bezpečnost a umělou inteligenci, a také mladí lektoři CTRL Europe.",
        en: "The programme will not be the same for everyone. The morning has three blocks of parallel talks, about three at a time in each block, 10 to 12 talks in all. Once we publish the list, every participant chooses in advance which ones to attend. The talks will be led by practitioners CTRL Europe works with (psychologists, psychiatrists, teachers, specialists in cybersecurity and artificial intelligence) and by young lecturers from CTRL Europe.",
      },
      {
        type: "timeline",
        items: [
          {
            time: "01",
            cs: "Digitální závislost. Co dělá nekonečný scroll s mozkem, spánkem a soustředěním, a jak si vzít kontrolu zpět.",
            en: "Digital addiction. What endless scrolling does to the brain, sleep and focus, and how to take control back.",
          },
          {
            time: "02",
            cs: "Deepfakes a AI podvody. Jak vznikají, jak je poznat a proč se na ně chytají i chytří lidé.",
            en: "Deepfakes and AI scams. How they are made, how to recognise them, and why even smart people fall for them.",
          },
          {
            time: "03",
            cs: "Dezinformace a manipulace. Jak funguje manipulace na sociálních sítích a kdo z ní má prospěch.",
            en: "Disinformation and manipulation. How manipulation works on social media, and who benefits from it.",
          },
          {
            time: "04",
            cs: "Algoritmy a bubliny. Proč vidíme to, co vidíme, a co s tím.",
            en: "Algorithms and bubbles. Why we see what we see, and what to do about it.",
          },
          {
            time: "05",
            cs: "Umělá inteligence v životě mladých. Jak ji používat chytře, bezpečně a férově.",
            en: "Artificial intelligence in young people's lives. How to use it wisely, safely and fairly.",
          },
          {
            time: "06",
            cs: "Kyberbezpečnost v praxi. Hesla, podvodné zprávy, ochrana účtů a soukromí.",
            en: "Cybersecurity in practice. Passwords, scam messages, and protecting accounts and privacy.",
          },
          {
            time: "07",
            cs: "Duševní zdraví v online světě. Srovnávání se, tlak sociálních sítí, kyberšikana.",
            en: "Mental health online. Comparison, the pressure of social media, cyberbullying.",
          },
        ],
      },
      {
        type: "p",
        cs: "Konkrétní seznam přednášek a jmen řečníků zveřejníme brzy.",
        en: "We will publish the exact list of talks and speakers soon.",
      },
      {
        type: "h3",
        cs: "Otázky a živá debata",
        en: "Questions and a live debate",
      },
      {
        type: "p",
        cs: "Po přednáškách se všichni sejdou v hlavním sále. Na řadě bude Q&A s odborníky: žádné připravené otázky, ptát se budou studenti. Pak následuje živá debata o tom, kam mají pravidla pro digitální svět směřovat, kde končí svoboda a kde začíná ochrana. Hlasovat bude i publikum.",
        en: "After the talks, everyone meets in the main hall. Next is a Q&A with the practitioners: no prepared questions, the students ask. Then a live debate on where the rules for the digital world should go, where freedom ends and protection begins. The audience votes too.",
      },
      {
        type: "h3",
        cs: "Odpoledne: studentský parlament",
        en: "Afternoon: a student parliament",
      },
      {
        type: "p",
        cs: "Vrcholem dne bude simulovaný studentský parlament. Účastníci se rozdělí do týmů a každý tým si zvolí mluvčího. Týmy připraví vlastní návrhy a zkušenosti: co by mělo platit pro sociální sítě, ochranu mladých online, školy nebo platformy. Mluvčí je pak přednesou v hlavním sále, ostatní reagují, diskutují a nakonec hlasují.",
        en: "The peak of the day is a simulated student parliament. Participants split into teams and each team elects a spokesperson. Teams prepare their own proposals and experience: what should apply to social networks, the protection of young people online, schools or platforms. The spokespeople then present them in the main hall, others respond, discuss and finally vote.",
      },
      {
        type: "p",
        cs: "A nezůstane to jen u simulace. Výstupy studentského parlamentu chceme ve spolupráci s Českým telekomunikačním úřadem (ČTÚ) předat dál, směrem k evropským institucím, které se pravidly pro digitální platformy zabývají v rámci Aktu o digitálních službách (DSA). Hlas studentů z Brna se tak může dostat tam, kde se o online prostoru skutečně rozhoduje.",
        en: "And it will not stay a simulation. Together with the Czech Telecommunication Office (ČTÚ), we want to pass the parliament's outputs on, toward the European institutions that set the rules for digital platforms under the Digital Services Act (DSA). The voice of students from Brno can reach the place where the online space is actually decided.",
      },
      {
        type: "h2",
        id: "odneses",
        cs: "Co si odneseš",
        en: "What you take away",
      },
      {
        type: "timeline",
        items: [
          {
            time: "01",
            cs: "Praktické znalosti, které využiješ hned druhý den v telefonu i ve škole.",
            en: "Practical knowledge you can use the next day, on your phone and at school.",
          },
          {
            time: "02",
            cs: "Možnost zeptat se odborníků na to, co tě opravdu zajímá.",
            en: "A chance to ask practitioners about what actually interests you.",
          },
          {
            time: "03",
            cs: "Zkušenost s debatou a veřejným vystupováním.",
            en: "Experience of debate and speaking in public.",
          },
          {
            time: "04",
            cs: "Šanci, aby tvůj názor slyšeli i lidé, kteří o pravidlech rozhodují.",
            en: "A chance for people who decide the rules to hear your view.",
          },
          {
            time: "05",
            cs: "Nové kontakty se studenty z dalších škol a s týmem CTRL Europe.",
            en: "New contacts with students from other schools and with the CTRL Europe team.",
          },
          {
            time: "06",
            cs: "Potvrzení o účasti od CTRL Europe.",
            en: "A confirmation of attendance from CTRL Europe.",
          },
        ],
      },
      {
        type: "h2",
        id: "skoly",
        cs: "Pro školy a učitele",
        en: "For schools and teachers",
      },
      {
        type: "p",
        cs: "CTRL Day je určený pro studenty středních škol. Školy mohou přihlásit skupinu studentů s pedagogickým doprovodem. Program se dá využít jako projektový den v oblasti mediální výchovy, informatiky, občanské výchovy a prevence rizikového chování. Kapacita je 130 míst a registrace končí 5. ledna 2027.",
        en: "CTRL Day is for secondary-school students. Schools can register a group of students with a teacher accompanying them. The programme works as a project day in media education, computer science, civics and the prevention of risky behaviour. Capacity is 130 places, and registration closes on 5 January 2027.",
      },
      {
        type: "h2",
        id: "registrace",
        cs: "Registrace",
        en: "Registration",
      },
      {
        type: "p",
        cs: "Účast je zdarma, ale registrace je povinná a končí 5. ledna 2027. Přihlásíš se formulářem na této stránce, sám za sebe nebo jako škola se skupinou studentů. Výběr dopoledních přednášek do přihlášky doplníme, až bude jejich seznam venku.",
        en: "Taking part is free, but registration is required and closes on 5 January 2027. Register with the form on this page, for yourself or as a school with a group of students. The morning-talk choice will be added once the list is published.",
      },
      { type: "ctrl-day-register" },
      {
        type: "p",
        cs: [
          "Dotazy pište na ",
          { text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
          ".",
        ],
        en: [
          "Questions: write to ",
          { text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
          ".",
        ],
      },
      {
        type: "h2",
        id: "kdo",
        cs: "Kdo za akcí stojí",
        en: "Who is behind it",
      },
      {
        type: "p",
        cs: "CTRL Day pořádá CTRL Europe, z. s., mládežnická organizace z Brna, která učí mladé lidi po Evropě rozpoznat manipulaci, zvládat digitální závislost a používat technologie s rozumem. Akce se koná v prostorách Jihomoravského kraje, v aule Krajského úřadu na ulici Cejl.",
        en: "CTRL Day is organised by CTRL Europe, z. s., a youth organisation from Brno that teaches young people across Europe to recognise manipulation, handle digital addiction and use technology with a clear head. The event takes place in the premises of the South Moravian Region, in the assembly hall of the Regional Authority on Cejl.",
      },
      {
        type: "quote",
        cs: "CTRL Day. Den, kdy kontrolu převezmeš ty.",
        en: "CTRL Day. The day you take control.",
        author: { cs: "CTRL Europe", en: "CTRL Europe" },
      },
    ],
  },
  {
    slug: "gymnazium-videnska",
    date: "2026-10-27",
    published: "2026-09-27",
    invite: {
      cs: "/photos/news/videnska-cs.webp",
      en: "/photos/news/videnska-en.webp",
    },
    inviteWidth: NEWS_INVITE.width,
    inviteHeight: NEWS_INVITE.height,
    banner: {
      variant: "band",
      date: { cs: "27. října", en: "27 October" },
      points: {
        cs: ["Brno", "Přednáška", "AI a manipulace"],
        en: ["Brno", "Talk", "AI and manipulation"],
      },
    },
    category: { cs: "Vzdělávání", en: "Education" },
    title: {
      cs: "Míříme na Gymnázium Vídeňská",
      en: "We're heading to Gymnázium Vídeňská",
    },
    excerpt: {
      cs: "27. října povede prezident CTRL Europe přednášku pro studenty jednoho z nejaktivnějších gymnázií v Brně.",
      en: "On 27 October, the President of CTRL Europe will give a talk for students at one of Brno's most active grammar schools.",
    },
    meta: {
      cs: {
        title: "Míříme na Gymnázium Vídeňská | CTRL Europe",
        description:
          "27. října 2026 povede prezident CTRL Europe přednášku na Gymnáziu Vídeňská v Brně. Tři bloky: AI podvody, manipulace v digitálním prostoru a digitální závislosti.",
      },
      en: {
        title: "We're heading to Gymnázium Vídeňská | CTRL Europe",
        description:
          "On 27 October 2026, the President of CTRL Europe will give a talk at Gymnázium Vídeňská in Brno. Three parts: AI cons, manipulation in digital space, and digital addictions.",
      },
    },
    sections: [
      {
        type: "marquee",
        phrases: {
          cs: ["27. října.", "Gymnázium Vídeňská.", "Konkrétní nástroje."],
          en: ["27 October.", "Gymnázium Vídeňská.", "Concrete tools."],
        },
      },
      {
        type: "p",
        cs: "27. října povede prezident CTRL Europe přednášku pro studenty jednoho z nejaktivnějších gymnázií v Brně.",
        en: "On 27 October, the President of CTRL Europe will give a talk for students at one of Brno's most active grammar schools.",
      },
      {
        type: "p",
        cs: "Chceme, aby studenti odešli s pocitem, že rozumí digitálnímu světu líp než ráno.",
        en: "We want students to leave feeling they understand the digital world better than they did that morning.",
      },
      {
        type: "h2",
        id: "skola",
        cs: "Škola, kde vznikají nápady",
        en: "A school where ideas start",
      },
      {
        type: "p",
        cs: "Gymnázium Vídeňská patří dlouhodobě mezi nejaktivnější střední školy v Brně: je zdrojem studentů, kteří stojí za soutěžemi jako Den hejtmanem JMK, se kterým CTRL Europe úzce spolupracuje.",
        en: "Gymnázium Vídeňská has long been one of the most active secondary schools in Brno: a source of the students behind competitions such as Den hejtmanem JMK, with which CTRL Europe works closely.",
      },
      {
        type: "p",
        cs: "Právě tady jsme poprvé navázali kontakt s panem Svobodou, díky kterému dnes připravujeme workshopy pro budoucí ročníky soutěže. Tahle přednáška je dalším krokem v prohlubování spolupráce.",
        en: "This is where we first made contact with Mr Svoboda, thanks to whom we are now preparing workshops for future editions of the competition. This talk is the next step in deepening that cooperation.",
      },
      {
        type: "h2",
        id: "v-cislech",
        cs: "Co přednáška obnáší",
        en: "What the talk involves",
      },
      {
        type: "p",
        cs: "Jeden den, jedna přednáška. Za CTRL Europe stojí 650 členů a zkušenosti ze šesti zemí.",
        en: "One day, one talk. CTRL Europe has 650 members behind it, and experience drawn from six countries.",
      },
      {
        type: "facts",
        items: [
          {
            label: { cs: "Kdy", en: "When" },
            value: { cs: "27. 10. 2026", en: "27 Oct 2026" },
          },
          {
            label: { cs: "Kde", en: "Where" },
            value: { cs: "Vídeňská, Brno", en: "Vídeňská, Brno" },
          },
          {
            label: { cs: "Tým", en: "Team" },
            value: { cs: "650 členů", en: "650 members" },
          },
          {
            label: { cs: "Zkušenosti", en: "Experience" },
            value: { cs: "6 zemí", en: "6 countries" },
          },
        ],
      },
      {
        type: "h2",
        id: "bloky",
        cs: "Tři bloky přednášky",
        en: "Three parts of the talk",
      },
      {
        type: "h3",
        cs: "01. AI podvod: jak umělá inteligence vytváří lži, kterým věříš",
        en: "01. The AI con: how artificial intelligence builds lies you believe",
      },
      {
        type: "p",
        cs: "Video politika, který nikdy nic takového neřekl. Fotka celebrity na místě, kde nikdy nebyla. Deepfakes jsou dnes dostupné každému: stačí pár kliknutí a pár minut. Ukážeme si na živých příkladech, jak vznikají, proč jim věří i chytří lidé a jak se dají, alespoň prozatím, rozpoznat. Odnesete si konkrétní nástroje a triky, jak rozeznat obsah generovaný umělou inteligencí od reality.",
        en: "A video of a politician who never said any of it. A photo of a celebrity in a place they never were. Deepfakes are available to anyone now: a few clicks and a few minutes. We'll show live examples of how they are made, why even smart people believe them, and how they can, for now, be spotted. You'll leave with concrete tools and tricks for telling AI-generated content from reality.",
      },
      {
        type: "h3",
        cs: "02. Kdo tě ovládá? Manipulace na sociálních sítích a v digitálním prostoru",
        en: "02. Who's in control of you? Manipulation on social media and in digital space",
      },
      {
        type: "p",
        cs: "Deepfakes, upravené fotky, cíleně zkreslené informace: manipulace v digitálním prostoru je dnes propracovanější než kdy dřív. Ukážeme si konkrétní techniky manipulace a naučíme se je rozpoznávat dřív, než nás ovlivní. Odnesete si pochopení, jak manipulace funguje a jak se jí bránit.",
        en: "Deepfakes, edited photos, deliberately distorted information: manipulation in digital space is more sophisticated than ever. We'll look at specific techniques and learn to recognise them before they shape us. You'll leave understanding how manipulation works and how to resist it.",
      },
      {
        type: "h3",
        cs: "03. Proč nemůžeš přestat scrollovat: digitální závislosti a jak z toho ven",
        en: "03. Why you can't stop scrolling: digital addictions and a way out",
      },
      {
        type: "p",
        cs: "Algoritmy sociálních sítí jsou navržené s jedním cílem: udržet tě u obrazovky co nejdéle. A funguje to. Ukážeme si, proč jsou aplikace navržené jako digitální pasti a co to dělá s naším mozkem a pozorností. Odnesete si konkrétní tipy na digitální hygienu a zdravější návyky.",
        en: "Social media algorithms are designed with one goal: to keep you at the screen for as long as possible. And it works. We'll show why apps are built as digital traps and what that does to the brain and to attention. You'll leave with concrete tips for digital hygiene and healthier habits.",
      },
      {
        type: "quote",
        cs: "Nechceme jen mluvit o problémech. Chceme dát studentům konkrétní nástroje, které použijí hned zítra.",
        en: "We don't want to only talk about the problems. We want to give students concrete tools they can use tomorrow.",
        author: {
          cs: "Jan Krejčí, Prezident & Zakladatel, CTRL Europe",
          en: "Jan Krejčí, President & Founder, CTRL Europe",
        },
      },
      {
        type: "h2",
        id: "dal",
        cs: "Jeden den, dlouhodobý vztah",
        en: "One day, a long-term relationship",
      },
      {
        type: "p",
        cs: "Tahle přednáška není jednorázová záležitost. Je součástí dlouhodobé spolupráce mezi CTRL Europe a středními školami v Jihomoravském kraji, a otevírá dveře k dalším workshopům, spolupráci na soutěžích a možná i nové školní buňce CTRL Europe přímo na Vídeňské.",
        en: "This talk is not a one-off. It is part of a long-term cooperation between CTRL Europe and secondary schools in the South Moravian Region, and it opens the door to further workshops, work on competitions, and possibly a new CTRL Europe school cell right at Vídeňská.",
      },
      {
        type: "h2",
        cs: "Chceš pozvat CTRL Europe na svou školu?",
        en: "Want to invite CTRL Europe to your school?",
      },
      {
        type: "p",
        cs: [
          "Naše workshopy a přednášky jsou zdarma pro všechny základní a střední školy. Napiš na ",
          { text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
          ".",
        ],
        en: [
          "Our workshops and talks are free for every primary and secondary school. Write to ",
          { text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
          ".",
        ],
      },
    ],
  },
  {
    slug: "charitativni-beh",
    date: "2026-10-03",
    published: "2026-09-24",
    invite: "/photos/charitativni-beh.jpg",
    inviteWidth: NEWS_INVITE.width,
    inviteHeight: NEWS_INVITE.height,
    posters: [
      {
        src: "/photos/ctrl-run-plakat.png",
        width: 724,
        height: 1024,
        title: { cs: "Plakát CTRL Run", en: "CTRL Run poster" },
        caption: { cs: "Plakát", en: "Poster" },
      },
      {
        src: "/photos/ctrl-run-program.png",
        width: 720,
        height: 1024,
        title: { cs: "Program CTRL Run", en: "CTRL Run programme" },
        caption: { cs: "Program", en: "Programme" },
      },
    ],
    category: { cs: "Proběhlá akce", en: "Past event" },
    title: {
      cs: "Charitativní běh na podporu prevence digitálních závislostí dětí a mládeže",
      en: "Charity run in support of preventing digital addictions in children and young people",
    },
    excerpt: {
      cs: "Akce už proběhla. CTRL Europe uspořádal v sobotu 3. října 2026 charitativní běh u areálu Komec. Veškerý výtěžek z CTRL Run jde Společnosti Podané ruce na prevenci digitálních závislostí u dětí a mládeže.",
      en: "This event has already taken place. CTRL Europe held the charity run on Saturday 3 October 2026 at Komec. All proceeds from CTRL Run go to Společnost Podané ruce for preventing digital addictions in children and young people.",
    },
    meta: {
      cs: {
        title:
          "Charitativní běh na podporu prevence digitálních závislostí | CTRL Europe",
        description:
          "Charitativní běh CTRL Run už proběhl 3. října 2026 u areálu Komec. 5 km, začátek 15:00, běh od 16:00, tombola 17:20, přednáška 17:40, párty od 18:30. Výtěžek jde Podaným rukám.",
        image: "/photos/charitativni-beh.jpg",
      },
      en: {
        title:
          "Charity run for the prevention of digital addictions | CTRL Europe",
        description:
          "The CTRL Run charity run took place on 3 October 2026 at Komec. 5 km, start 15:00, run from 16:00, raffle 17:20, talk 17:40, party from 18:30. Proceeds go to Podané ruce.",
        image: "/photos/charitativni-beh.jpg",
      },
    },
    sections: [
      {
        type: "marquee",
        phrases: {
          cs: ["Telefon odlož.", "Tenisky obuj.", "Vyraž s námi."],
          en: ["Put the phone down.", "Lace up.", "Come with us."],
        },
      },
      {
        type: "p",
        cs: "Akce už proběhla. CTRL Europe uspořádal v sobotu 3. října 2026 charitativní běh CTRL Run u sportovního areálu Komec v Brně-Komárově. Bojujeme proti závislostem na digitálních technologiích, a proto jsme se rozhodli udělat něco jednoduchého a přímého: vylákat lidi od obrazovek ven, mezi lidi, do pohybu.",
        en: "This event has already taken place. CTRL Europe held the CTRL Run charity run on Saturday 3 October 2026 at the Komec sports complex in Brno-Komárov. We fight addiction to digital technology, so we decided to do something simple and direct: get people away from screens, out among people, and moving.",
      },
      {
        type: "p",
        cs: "Veškerý výtěžek z CTRL Run šel Společnosti Podané ruce na podporu prevence digitálních závislostí u dětí a mládeže.",
        en: "All proceeds from CTRL Run went to Společnost Podané ruce to support preventing digital addictions in children and young people.",
      },
      {
        type: "p",
        cs: [
          "Jak akce dopadla a fotografie z ní jsou v reportáži ",
          { text: "CTRL Run 2026", href: "/news/ctrl-run-2026" },
          ".",
        ],
        en: [
          "How the day turned out, with photographs, is in the ",
          { text: "CTRL Run 2026", href: "/news/ctrl-run-2026" },
          " report.",
        ],
      },
      {
        type: "facts",
        items: [
          {
            label: { cs: "Datum", en: "Date" },
            value: { cs: "3. 10. 2026", en: "3 Oct 2026" },
          },
          {
            label: { cs: "Místo", en: "Venue" },
            value: { cs: "Komec, Brno-Komárov", en: "Komec, Brno-Komárov" },
          },
          {
            label: { cs: "Trasa", en: "Distance" },
            value: { cs: "5 km", en: "5 km" },
          },
          {
            label: { cs: "Start", en: "Start" },
            value: { cs: "16:00", en: "16:00" },
          },
        ],
      },
      {
        type: "h2",
        cs: "Startovní balíček",
        en: "Starter pack",
      },
      {
        type: "p",
        cs: "Účastníci běhu dostanou startovní balíček: Birell (18+), diplom / medaile, dárky od sponzorů a další drobnosti. Zúčastnit se můžete běhu, večera nebo obou.",
        en: "Run participants receive a starter pack: Birell (18+), a diploma / medal, gifts from sponsors, and other small items. You can take part in the run, the evening, or both.",
      },
      {
        type: "h2",
        cs: "Tombola",
        en: "Raffle",
      },
      {
        type: "p",
        cs: "Každý účastník je automaticky v tombole: ceny v hodnotě několika desítek tisíc korun od JUKO petfood, HUDY a dalších partnerů. Losování proběhne v 17:20.",
        en: "Every participant is automatically entered into the raffle: prizes worth several tens of thousands of crowns from JUKO petfood, HUDY and other partners. The draw takes place at 17:20.",
      },
      {
        type: "h2",
        id: "partneri",
        cs: "Partneři akce",
        en: "Event partners",
      },
      {
        type: "orgs",
        groups: [
          {
            id: "sponsors",
            items: [
              {
                cs: "Podané ruce",
                en: "Podané ruce",
                href: "https://podaneruce.cz",
                logo: "/partners/podane-ruce.svg",
              },
              {
                cs: "JUKO petfood",
                en: "JUKO petfood",
                href: "https://www.juko-krmiva.cz/cz/",
                logo: "/partners/juko-petfood.svg",
              },
              {
                cs: "BIRELL",
                en: "BIRELL",
                href: "https://www.birell.cz",
                logo: "/partners/birell.svg",
              },
              {
                cs: "Občerstvení u lampy",
                en: "Občerstvení u lampy",
                href: "https://www.facebook.com/ObcerstveniULampy/",
                logo: "/partners/obcerstveni-u-lampy.svg",
              },
              {
                cs: "HUDY",
                en: "HUDY",
                href: "https://www.hudy.cz",
                logo: "/partners/hudy.svg",
              },
              {
                cs: "Střední škola a vyšší odborná škola informatiky a financí Brno",
                en: "Secondary School and College of Informatics and Finance Brno",
                href: "https://www.cichnovabrno.cz/",
                logo: "/partners/cichnova-brno.png",
              },
              { cs: "a další", en: "and others", placeholder: true },
            ],
          },
          {
            id: "participants",
            label: { cs: "Účastní se", en: "Taking part" },
            items: [
              {
                id: "armada",
                mark: "AČR",
                cs: "Armáda",
                en: "Czech Army",
                detail: {
                  cs: "Armáda České republiky",
                  en: "Army of the Czech Republic",
                },
              },
            ],
          },
        ],
      },
      {
        type: "h2",
        cs: "Vstupné",
        en: "Entry fees",
      },
      {
        type: "p",
        cs: "Kapacita je omezená. Běh nemá soutěžní charakter: čas se neměří a tempo si určuje každý sám. Výtěžek ze vstupného na běh jde Společnosti Podané ruce; vstupné jen na seznamovačku ne.",
        en: "Capacity is limited. The run is not a race: times are not recorded and each participant sets their own pace. Proceeds from run entry go to Společnost Podané ruce; mixer-only tickets do not.",
      },
      {
        type: "table",
        head: {
          cs: ["Typ", "Cena"],
          en: ["Ticket", "Price"],
        },
        rows: [
          {
            cs: ["Základní (běh)", "240 Kč"],
            en: ["Standard (run)", "240 CZK"],
          },
          {
            cs: ["Studentské (běh)", "190 Kč (−20 %)"],
            en: ["Student (run)", "190 CZK (−20%)"],
          },
          {
            cs: ["Rodinné (běh)", "600 Kč · max. 2 dospělí a 3 děti"],
            en: ["Family (run)", "600 CZK · max. 2 adults and 3 children"],
          },
          {
            cs: ["Studentské: jen afterparty", "90 Kč"],
            en: ["Student: afterparty only", "90 CZK"],
          },
        ],
      },
      {
        type: "h2",
        id: "harmonogram",
        cs: "Harmonogram",
        en: "Schedule",
      },
      {
        type: "timeline",
        items: [
          {
            time: "15:00",
            cs: "Registrace na místě, informace o projektu, rozcvička",
            en: "On-site registration, project briefing, warm-up",
          },
          {
            time: { cs: "od 15:00", en: "from 15:00" },
            cs: "Aktivity a stánky sponzorů a zúčastněných organizací",
            en: "Activities and stands from sponsors and participating organisations",
          },
          {
            time: "16:00",
            cs: "Start běhu (až 16:20 podle situace)",
            en: "Run start (as late as 16:20 depending on the situation)",
          },
          {
            time: "17:00",
            cs: "Konec běhu (až 17:20)",
            en: "Run finish (as late as 17:20)",
          },
          {
            time: "17:20",
            cs: "Tombola",
            en: "Raffle",
          },
          {
            time: "17:40",
            cs: "Přednáška pana Škerleho",
            en: "Talk by Mr Škerle",
          },
          {
            time: "18:30",
            cs: "Večerní program a seznamovací akce",
            en: "Evening programme and mixer",
          },
          {
            time: "≈22:00",
            cs: "Konec párty",
            en: "End of the party",
          },
        ],
      },
      {
        type: "p",
        cs: "Na místě budou aktivity a stánky sponzorů i zúčastněných organizací. Zastavit se u nich můžete před během i po něm. Po běhu vás čeká tombola a přednáška pana Škerleho ze Společnosti Podané ruce.",
        en: "Sponsors and participating organisations will have activities and stands on site. You can stop by before the run and after it. After the run there will be a raffle and a talk by Mr Škerle from Společnost Podané ruce.",
      },
      {
        type: "h2",
        id: "trasa",
        cs: "Trasa",
        en: "The route",
      },
      {
        type: "p",
        cs: "Okruh měří 5 km a vede okolím sportovního areálu Komec. Trasou se můžete projít předem na Mapy.cz nebo na Stravě.",
        en: "The loop is 5 km and runs around the Komec sports complex. You can preview the course on Mapy.cz or Strava beforehand.",
      },
      {
        type: "route",
        platforms: [
          {
            id: "mapy",
            label: { cs: "Mapy.cz", en: "Mapy.cz" },
            open: { cs: "Otevřít na Mapy.cz", en: "Open in Mapy.cz" },
            title: {
              cs: "Brno-jih, 5 km",
              en: "Brno-jih, 5 km",
            },
            embed: MAPY_EMBED,
            href: MAPY_ROUTE,
          },
          {
            id: "strava",
            label: { cs: "Strava", en: "Strava" },
            open: { cs: "Otevřít na Stravě", en: "Open in Strava" },
            title: {
              cs: "Charitativní běh: CTRL Europe Run",
              en: "Charity run: CTRL Europe Run",
            },
            embed: `https://strava-embeds.com/route/${STRAVA_ROUTE_ID}`,
            href: STRAVA_ROUTE,
          },
        ],
      },
      {
        type: "h2",
        id: "vecer",
        cs: "Večer: Odlož ten telefon a seznam se",
        en: "Evening: Put the phone down and meet someone",
      },
      {
        type: "p",
        cs: "Po běhu proběhla seznamovací akce určená především studentům. Bez scrollování, bez profilových fotek, bez matchování přes obrazovku: telefon stranou a setkání s novými lidmi.",
        en: "After the run there was a mixer aimed primarily at students. No scrolling, no profile photos, no matching through a screen: phones aside, and meeting new people.",
      },
      {
        type: "p",
        cs: "Aktivity a hry se odehrají na parníku. Dostaneš číslo, napíšeš kontakt a jméno, seznamuješ se, a na konci odevzdáš seznam. Při oboustranném MATCH dostanete kontakt po akci. Nikdo nedostane tvůj kontakt bez tvého vědomí.",
        en: "Activities and games take place on a steamboat. You receive a number, write your contact and name, socialize, and hand in the list at the end. On a mutual MATCH you both get the contact after the event. Nobody gets your details without you knowing.",
      },
      {
        type: "p",
        cs: "Dobrovolné náramky jen napovídají, s čím přicházíš. Tombola s cenami od partnerů je součástí programu (losování v 17:20); detaily najdeš výše u startovního balíčku.",
        en: "Optional wristbands simply signal what you’re open to. The partner-prize raffle is part of the programme (draw at 17:20); see details above under the starter pack.",
      },
      {
        type: "table",
        head: {
          cs: ["Náramek", "Význam"],
          en: ["Wristband", "Meaning"],
        },
        rows: [
          {
            cs: ["Modrý", "single: one night / friend"],
            en: ["Blue", "single: one night / friend"],
          },
          {
            cs: ["Zelený", "single: něco vážného"],
            en: ["Green", "single: something serious"],
          },
          {
            cs: ["Červený", "taken / pouze doprovod"],
            en: ["Red", "taken / accompaniment only"],
          },
          {
            cs: ["Barevný (doplňkový)", "stejné pohlaví: přidáš k náramku výše"],
            en: ["Extra coloured band", "same sex: add it to one of the bands above"],
          },
        ],
      }
    ],
  },
];

export function getNewsBySlug(slug) {
  return (
    NEWS.find(
      (item) => item.slug === slug || item.aliases?.includes(slug),
    ) ?? null
  );
}

export function formatNewsDate(iso, isEn) {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat(isEn ? "en-GB" : "cs-CZ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
