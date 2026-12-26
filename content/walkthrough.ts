import type { Locale } from "@/lib/i18n/config";

/** The booking page and its form in each language. Needs native-speaker review, like content/landing.ts. */
export type WalkthroughCopy = {
  path: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  lead: string;
  expectTitle: string;
  expect: string[];
  /** Text before the link, the link, text after it. */
  demo: [string, string, string];
  apply: [string, string, string];
  form: {
    contactName: string;
    companyName: string;
    email: string;
    emailPlaceholder: string;
    phone: string;
    country: string;
    message: string;
    messagePlaceholder: string;
    optional: string;
    consent: [string, string, string];
    submit: string;
    sending: string;
    fixFields: string;
    generic: string;
    unavailable: string;
    successTitle: string;
    success: (name: string, email: string) => string;
    reference: string;
    home: string;
    homePath: string;
    /** One message per field, in place of the English ones from the schema. */
    errors?: Record<string, string>;
  };
};

export const walkthrough: Record<Locale, WalkthroughCopy> = {
  en: {
    path: "/walkthrough",
    metaTitle: "Book a walkthrough",
    metaDescription:
      "See Numera in a personal walkthrough of about 30 minutes, online or in person, shaped around the products you sell and the way you work.",
    title: "See Numera with your own eyes.",
    lead: "A short, personal walkthrough, shaped around the products you sell and the way you work.",
    expectTitle: "What to expect",
    expect: [
      "We reply within two working days to agree on a time.",
      "The walkthrough takes about 30 minutes, online or in person.",
      "We focus on your questions: stock, deliveries, balances or purchasing.",
      "No obligation and no account is created.",
    ],
    demo: ["Rather look around first? ", "Try the live demo", ", no sign-up needed."],
    apply: ["Ready to set up your company? ", "Apply for access", " instead."],
    form: {
      contactName: "Your name",
      companyName: "Company",
      email: "Business email",
      emailPlaceholder: "name@company.com",
      phone: "Phone",
      country: "Country",
      message: "What would you like to see?",
      messagePlaceholder: "We sell tiles and sanitary products from two showrooms and want to stop tracking reservations in Excel.",
      optional: "optional",
      consent: ["Numera may contact me about this request. See the ", "privacy policy", "."],
      submit: "Book a walkthrough",
      sending: "Sending…",
      fixFields: "Check the highlighted fields.",
      generic: "Something went wrong. Check your connection and try again.",
      unavailable: "We can't receive requests online right now. Email us instead and we'll reply personally.",
      successTitle: "Request received",
      success: (name, email) => `Thanks, ${name}. We'll email ${email} within two working days to find a time that suits you.`,
      reference: "Reference",
      home: "Back to the homepage",
      homePath: "/",
    },
  },
  sq: {
    path: "/sq/walkthrough",
    metaTitle: "Rezervo një prezantim",
    metaDescription:
      "Shihe Numera në një prezantim prej rreth 30 minutash, online ose personalisht, sipas produkteve që shet dhe mënyrës si punon.",
    title: "Shihe Numera me sytë e tu.",
    lead: "Një prezantim i shkurtër vetëm për ty, sipas produkteve që shet dhe mënyrës si punon.",
    expectTitle: "Si funksionon",
    expect: [
      "Të përgjigjemi brenda dy ditëve të punës për të caktuar orarin.",
      "Prezantimi zgjat rreth 30 minuta, online ose personalisht.",
      "Flasim për atë që të intereson: stokun, dërgesat, borxhet ose blerjet.",
      "Pa asnjë detyrim dhe pa hapur llogari.",
    ],
    demo: ["Do ta shohësh vetë më parë? ", "Provo demon", ", pa regjistrim."],
    apply: ["Je gati ta fillosh me kompaninë tënde? ", "Apliko këtu", " (në anglisht)."],
    form: {
      contactName: "Emri yt",
      companyName: "Kompania",
      email: "Email-i",
      emailPlaceholder: "emri@kompania.com",
      phone: "Telefoni",
      country: "Shteti",
      message: "Çfarë do të doje të shihje?",
      messagePlaceholder: "Shesim pllaka dhe sanitari në dy sallone dhe nuk duam t'i mbajmë më rezervimet në Excel.",
      optional: "opsionale",
      consent: ["Numera mund të më kontaktojë për këtë kërkesë. Shih ", "politikën e privatësisë", " (në anglisht)."],
      submit: "Rezervo një prezantim",
      sending: "Duke dërguar…",
      fixFields: "Kontrollo fushat e shënuara.",
      generic: "Diçka nuk shkoi mirë. Kontrollo internetin dhe provo përsëri.",
      unavailable: "Për momentin nuk mund të pranojmë kërkesa online. Na shkruaj me email dhe të përgjigjemi personalisht.",
      successTitle: "Kërkesa u pranua",
      success: (name, email) => `Faleminderit, ${name}. Do të të shkruajmë në ${email} brenda dy ditëve të punës për të gjetur një orar që të përshtatet.`,
      reference: "Numri i kërkesës",
      home: "Kthehu te faqja kryesore",
      homePath: "/sq",
      errors: {
        contactName: "Shkruaj emrin tënd.",
        companyName: "Shkruaj emrin e kompanisë.",
        email: "Shkruaj një email si emri@kompania.com.",
        phone: "Shkruaj një numër telefoni vetëm me numra, hapësira dhe +.",
        country: "Shkruaj shtetin.",
        message: "Shkruaje mesazhin pak më shkurt.",
        consent: "Konfirmo që mund të të kontaktojmë për kërkesën.",
      },
    },
  },
  mk: {
    path: "/mk/walkthrough",
    metaTitle: "Закажи презентација",
    metaDescription:
      "Види ја Numera на презентација од околу 30 минути, онлајн или во живо, според производите што ги продаваш и начинот на кој работиш.",
    title: "Види ја Numera со свои очи.",
    lead: "Кратка презентација само за тебе, според производите што ги продаваш и начинот на кој работиш.",
    expectTitle: "Како изгледа",
    expect: [
      "Ти одговараме во рок од два работни дена за да договориме термин.",
      "Презентацијата трае околу 30 минути, онлајн или во живо.",
      "Зборуваме за она што те интересира: залиха, испораки, долгови или набавки.",
      "Без обврска и без отворање сметка.",
    ],
    demo: ["Сакаш прво да разгледаш? ", "Пробај демо", ", без регистрација."],
    apply: ["Подготвен си да почнеш со твојата компанија? ", "Пријави се тука", " (на англиски)."],
    form: {
      contactName: "Твоето име",
      companyName: "Компанија",
      email: "Е-пошта",
      emailPlaceholder: "ime@kompanija.com",
      phone: "Телефон",
      country: "Држава",
      message: "Што би сакал да видиш?",
      messagePlaceholder: "Продаваме плочки и санитарија во два салони и не сакаме повеќе да ги водиме резервациите во Excel.",
      optional: "по желба",
      consent: ["Numera може да ме контактира за ова барање. Види ја ", "политиката за приватност", " (на англиски)."],
      submit: "Закажи презентација",
      sending: "Се испраќа…",
      fixFields: "Провери ги означените полиња.",
      generic: "Нешто тргна наопаку. Провери ја интернет-врската и обиди се повторно.",
      unavailable: "Во моментов не можеме да примаме барања онлајн. Пиши ни е-пошта и ќе ти одговориме лично.",
      successTitle: "Барањето е примено",
      success: (name, email) => `Благодариме, ${name}. Ќе ти пишеме на ${email} во рок од два работни дена за да најдеме термин што ти одговара.`,
      reference: "Број на барање",
      home: "Назад на почетната страница",
      homePath: "/mk",
      errors: {
        contactName: "Внеси го твоето име.",
        companyName: "Внеси го името на компанијата.",
        email: "Внеси е-пошта како ime@kompanija.com.",
        phone: "Внеси телефон само со бројки, празни места и +.",
        country: "Внеси ја државата.",
        message: "Напиши ја пораката малку пократко.",
        consent: "Потврди дека може да те контактираме за барањето.",
      },
    },
  },
};
