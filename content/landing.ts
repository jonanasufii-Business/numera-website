import type { Locale } from "@/lib/i18n/config";

export type Landing = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  lead: string;
  demo: string;
  walkthrough: string;
  whyTitle: string;
  why: Array<[string, string]>;
  featuresTitle: string;
  features: Array<[string, string]>;
  audienceTitle: string;
  audienceLead: string;
  audience: string[];
  originTitle: string;
  origin: string[];
  faqTitle: string;
  faq: Array<[string, string]>;
  closingTitle: string;
  /** The rest of the site and the application form are in English; say so before the visitor clicks. */
  englishNote: string;
};

/** Landing pages at /sq and /mk. Every claim here also appears on the English pages. Needs native-speaker review. */
export const landing: Record<Exclude<Locale, "en">, Landing> = {
  sq: {
    metaTitle: "Program për stok, shitje dhe faturim",
    metaDescription:
      "Numera është program për menaxhimin e biznesit: stoku, ofertat, faturat, dërgesat, pagesat dhe furnitorët në një vend. Në shqip, me EUR dhe MKD.",
    title: "Program për menaxhimin e biznesit.",
    lead: "Numera lidh stokun, shitjet, faturat, dërgesat dhe pagesat në një sistem të vetëm. Në shqip, maqedonisht dhe anglisht.",
    demo: "Provo demon",
    walkthrough: "Rezervo një prezantim",
    whyTitle: "Pse Numera?",
    why: [
      ["Përshtatet me biznesin tënd", "Të duhet një fushë tjetër, një dokument ndryshe ose një hap sipas mënyrës sate? Na trego dhe e përshtatim Numera për ty në kohë të shkurtër."],
      ["Provoje para se të flasësh me ne", "Demoja hapet pa regjistrim dhe pa thirrje. Krijo një faturë dhe shiko vetë si punon."],
      ["Dokumente në gjuhën e klientit", "Fatura, oferta dhe fletëdërgesa në shqip, maqedonisht ose anglisht, me EUR dhe MKD."],
      ["Kapari dhe rezervimet nën kontroll", "Regjistro paradhënien, mbaje mallin të rezervuar dhe dërgoje me pjesë. Numera e di çfarë ka mbetur."],
      ["Kujtesa për borxhet", "Numera e shkruan mesazhin për faturën e papaguar, miqësor ose më të prerë. Ti vetëm e kopjon dhe e dërgon."],
      ["Malli që nuk lëviz", "Shiko cilat produkte nuk janë shitur prej 90, 180 ose 365 ditësh."],
    ],
    featuresTitle: "Gjithçka që i duhet një biznesi me mallra.",
    features: [
      ["Stoku dhe depoja", "Mallrat në m², copë ose pako. Numera i kthen copët në m² kur blen pllaka dhe tregon çfarë është e lirë dhe çfarë e rezervuar."],
      ["Ofertat dhe faturat", "Krijo oferta, profatura dhe fatura në PDF, pa i shkruar të dhënat dy herë."],
      ["Klientët dhe borxhet", "Ofertat, dërgesat, pagesat dhe borxhi i mbetur i çdo klienti në një histori."],
      ["Dërgesat", "Planifiko dërgesat, printo fletëdërgesat dhe dërgo një pjesë sot, pjesën tjetër më vonë."],
      ["Furnitorët dhe blerjet", "Faturat e furnitorëve, pagesat e pjesshme dhe kthimet, me shumën që ke ende për të paguar."],
      ["Porositja e zgjuar", "Sugjerime se çfarë të porosisësh dhe sa, sipas shitjeve, stokut dhe rezervimeve."],
      ["Shpenzimet dhe raportet", "Shpenzimet, pagat dhe raportet e biznesit, me eksport në Excel."],
      ["Ekipi", "Llogari e veçantë për çdo punonjës, me qasje sipas rolit."],
    ],
    audienceTitle: "Për biznese që kanë stok.",
    audienceLead: "Numera u ndihmon kompanive që blejnë, ruajnë, shesin dhe dërgojnë mallra.",
    audience: ["Materiale ndërtimi", "Pllaka dhe sanitari", "Sallone ekspozimi", "Shitje me shumicë", "Distributorë", "Dyqane me pakicë"],
    originTitle: "I krijuar brenda një biznesi të vërtetë.",
    origin: [
      "Numera filloi si sistemi i Number 1, një biznes që shet materiale ndërtimi, pllaka qeramike dhe sanitari.",
      "Më parë, stoku mbahej në një vend, faturat në një tjetër dhe pagesat e klientëve në fletore. Sot janë të lidhura: kur malli dërgohet, stoku dhe kartela e klientit përditësohen bashkë.",
    ],
    faqTitle: "Pyetje të shpeshta",
    faq: [
      ["A është Numera në shqip?", "Po. Programi punon në shqip, maqedonisht dhe anglisht, edhe brenda së njëjtës kompani."],
      ["A mund të punoj me euro dhe denarë?", "Po. Pagesat dhe borxhet mund t'i regjistrosh në EUR dhe MKD."],
      ["A mund ta provoj para se të vendos?", "Po. Demoja hapet pa regjistrim dhe përmban një kompani të shpikur pllakash. Mund të rezervosh edhe një prezantim prej rreth 30 minutash."],
      ["Si e marr për kompaninë time?", "Plotëso aplikimin. Ekipi ynë e shqyrton dhe pas miratimit e aktivizon kompaninë tënde."],
      ["A e zëvendëson kontabilistin?", "Jo. Numera jep raporte për drejtimin e biznesit, por jo kontabilitet të certifikuar ose deklarata tatimore."],
    ],
    closingTitle: "Shihe Numera me produktet e tua.",
    englishNote: "Aplikimi dhe faqet e tjera janë në anglisht. Mund të na shkruash në shqip.",
  },
  mk: {
    metaTitle: "Програма за залиха, продажба и фактури",
    metaDescription:
      "Numera е софтвер за водење бизнис: залиха, понуди, фактури, испораки, плаќања и добавувачи на едно место. На македонски, во денари и евра.",
    title: "Софтвер за водење бизнис.",
    lead: "Numera ги поврзува залихата, продажбата, фактурите, испораките и плаќањата во еден систем. На македонски, албански и англиски.",
    demo: "Пробај демо",
    walkthrough: "Закажи презентација",
    whyTitle: "Зошто Numera?",
    why: [
      ["Се прилагодува на твојот бизнис", "Ти треба друго поле, поинаков документ или чекор на твој начин? Кажи ни и ќе ја прилагодиме Numera за тебе за кратко време."],
      ["Пробај пред да разговараш со нас", "Демото се отвора без регистрација и без повик. Направи фактура и види како работи."],
      ["Документи на јазикот на купувачот", "Фактури, понуди и испратници на македонски, албански или англиски, во MKD и EUR."],
      ["Капар и резервации под контрола", "Запиши аванс, чувај ја стоката резервирана и испорачувај на делови. Numera знае што останало."],
      ["Потсетници за долгови", "Numera ја пишува пораката за неплатената фактура, пријателска или построга. Ти само ја копираш и испраќаш."],
      ["Стока што не се движи", "Види кои производи не се продале 90, 180 или 365 дена."],
    ],
    featuresTitle: "Сè што му треба на бизнис со стока.",
    features: [
      ["Залиха и магацин", "Стока во м², парчиња или пакувања. Numera ги претвора парчињата во м² кога купуваш плочки и покажува што е слободно, а што резервирано."],
      ["Понуди и фактури", "Изработи понуди, профактури и фактури во PDF, без двојно внесување податоци."],
      ["Купувачи и долгови", "Понудите, испораките, плаќањата и преостанатиот долг на секој купувач во една историја."],
      ["Испораки", "Планирај испораки, печати испратници и испорачај дел денес, а остатокот подоцна."],
      ["Добавувачи и набавки", "Фактури од добавувачи, делумни плаќања и поврати, со износот што сè уште го должиш."],
      ["Паметно нарачување", "Предлози што да нарачаш и колку, според продажбата, залихата и резервациите."],
      ["Трошоци и извештаи", "Трошоци, плати и деловни извештаи, со извоз во Excel."],
      ["Тим", "Посебна сметка за секој вработен, со пристап според улогата."],
    ],
    audienceTitle: "За бизниси што имаат залиха.",
    audienceLead: "Numera им помага на компании што купуваат, складираат, продаваат и испорачуваат стока.",
    audience: ["Градежни материјали", "Плочки и санитарија", "Изложбени салони", "Големопродажба", "Дистрибутери", "Малопродажба"],
    originTitle: "Создаден во вистински бизнис.",
    origin: [
      "Numera започна како систем на Number 1, бизнис што продава градежни материјали, керамички плочки и санитарија.",
      "Претходно залихата се водеше на едно место, фактурите на друго, а плаќањата на купувачите во тетратка. Денес се поврзани: кога стоката ќе се испорача, залихата и картицата на купувачот се ажурираат заедно.",
    ],
    faqTitle: "Чести прашања",
    faq: [
      ["Дали Numera е на македонски?", "Да. Програмата работи на македонски, албански и англиски, и во рамки на иста компанија."],
      ["Може ли да работам со денари и евра?", "Да. Плаќањата и долговите може да се водат во MKD и EUR."],
      ["Може ли да ја пробам пред да одлучам?", "Да. Демото се отвора без регистрација и содржи измислена компанија за плочки. Може да закажеш и презентација од околу 30 минути."],
      ["Како да ја добијам за мојата компанија?", "Пополни ја пријавата. Нашиот тим ја разгледува и по одобрувањето ја активира твојата компанија."],
      ["Дали го заменува сметководителот?", "Не. Numera дава извештаи за водење на бизнисот, но не и сертифицирано сметководство или даночни пријави."],
    ],
    closingTitle: "Види ја Numera со твоите производи.",
    englishNote: "Пријавата и другите страници се на англиски. Може да ни пишеш на македонски.",
  },
};
