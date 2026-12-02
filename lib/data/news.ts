import type { Locale } from "@/lib/i18n/config";

/*
 * OUAQT's news: what is new in Diwan, in Mizan and at OUAQT, newest first.
 *
 * Each entry becomes a page of its own (/fr/news/<slug>), is listed on
 * /fr/news, goes into the sitemap and into the RSS feed, and is described
 * for search engines as an article with its date. Adding one is adding an
 * object at the top of `news` below, in the three languages.
 *
 * Only facts that are true on the date given. A price or a trial length
 * belongs on its own page, which reads it from settings. A news entry that
 * names one goes stale the day the price changes.
 */

type Text = Record<Locale, string>;

export type NewsEntry = {
  slug: string;
  /* The day it happened, YYYY-MM-DD. */
  date: string;
  /* Which program it is about, for the label above the title. */
  topic: "diwan" | "mizan" | "ouaqt";
  title: Text;
  /* One or two sentences: the list, the search result and the feed. */
  summary: Text;
  /* The article, one paragraph per string. */
  body: Record<Locale, string[]>;
  /* Where the reader goes next. */
  link: { href: string; label: Text };
};

export const news: NewsEntry[] = [
  {
    slug: "support-day-and-night",
    date: "2026-12-01",
    topic: "ouaqt",
    title: {
      fr: "Le support OUAQT répond jour et nuit, 7 jours sur 7",
      en: "OUAQT support now answers day and night, 7 days a week",
      ar: "دعم وقت يرد ليلا ونهارا، طوال أيام الأسبوع",
    },
    summary: {
      fr: "Une question sur Diwan ou Mizan, un souci à la caisse un dimanche soir : écrivez-nous sur WhatsApp, à toute heure, en arabe, en français ou en anglais.",
      en: "A question about Diwan or Mizan, a problem at the till on a Sunday night: write to us on WhatsApp at any hour, in Arabic, French or English.",
      ar: "سؤال عن ديوان أو ميزان، أو مشكلة في الصندوق مساء يوم أحد: راسلنا على واتساب في أي ساعة، بالعربية أو الفرنسية أو الإنجليزية.",
    },
    body: {
      fr: [
        "Une boutique, une pharmacie ou un restaurant ne ferment pas à 18 heures. Leur logiciel non plus. Depuis le 1er décembre 2026, l'équipe OUAQT répond sur WhatsApp jour et nuit, 7 jours sur 7.",
        "Installation, paiement de la licence, un ticket qui ne s'imprime pas, une question de comptabilité dans Mizan : écrivez-nous dans la langue qui vous convient, arabe, français ou anglais. Pour un projet sur mesure, la première visite reste gratuite.",
      ],
      en: [
        "A shop, a pharmacy or a restaurant does not close at six, and neither does its software. Since 1 December 2026 the OUAQT team answers on WhatsApp day and night, 7 days a week.",
        "Installing, paying the licence, a receipt that will not print, an accounting question in Mizan: write to us in the language that suits you, Arabic, French or English. For a custom project, the first visit is still free.",
      ],
      ar: [
        "المتجر والصيدلية والمطعم لا تغلق أبوابها في السادسة مساء، وكذلك برامجها. منذ 1 ديسمبر 2026 يرد فريق وقت على واتساب ليلا ونهارا، طوال أيام الأسبوع.",
        "التثبيت، أو دفع الرخصة، أو وصل لا يُطبع، أو سؤال محاسبي في ميزان: راسلنا باللغة التي تناسبك، العربية أو الفرنسية أو الإنجليزية. وبالنسبة للمشاريع حسب الطلب، تبقى الزيارة الأولى مجانية.",
      ],
    },
    link: { href: "/contact", label: { fr: "Nous contacter", en: "Contact us", ar: "تواصل معنا" } },
  },
  {
    slug: "mizan-is-available",
    date: "2026-11-30",
    topic: "mizan",
    title: {
      fr: "Mizan est disponible : la gestion commerciale et la comptabilité en un seul logiciel",
      en: "Mizan is out: sales management and accounting in one program",
      ar: "ميزان متاح الآن: التسيير التجاري والمحاسبة في برنامج واحد",
    },
    summary: {
      fr: "Devis, factures, achats, stock, trésorerie et comptabilité, sur les ordinateurs de l'entreprise et sans internet. Mizan se télécharge pour Windows et Mac, avec un essai gratuit.",
      en: "Quotes, invoices, purchases, stock, cash and accounting, on the company's own computers and without internet. Mizan downloads for Windows and Mac, with a free trial.",
      ar: "عروض الأسعار والفواتير والمشتريات والمخزون والخزينة والمحاسبة، على حواسيب المؤسسة ودون إنترنت. يمكن تنزيل ميزان على ويندوز وماك، مع فترة تجربة مجانية.",
    },
    body: {
      fr: [
        "OUAQT lance Mizan, son deuxième logiciel, pour les entreprises qui vendent, achètent et tiennent des comptes : distributeurs, quincailleries et matériaux, cabinets de services, import-export, ateliers.",
        "Le devis devient bon de livraison, puis facture, sans rien retaper, et l'écriture comptable se passe toute seule derrière. Le dirigeant travaille en mode Gestion, sans débit ni crédit à l'écran. Le comptable ouvre le mode Comptable et retrouve journaux, grand livre, balance, bilan et compte de résultat.",
        "Mizan connaît Bankily, Masrvi, BimBank, SEDAD et Click comme comptes de trésorerie, le plan comptable mauritanien et le SYSCOHADA. Chaque personne a son compte et son rôle : administrateur, comptable, commercial ou caissier. Les ordinateurs de l'entreprise partagent les comptes par le réseau du bureau, jamais par nos serveurs.",
      ],
      en: [
        "OUAQT is launching Mizan, its second program, for companies that sell, buy and keep accounts: distributors, hardware and building materials, service firms, import and export, workshops.",
        "A quote becomes a delivery note, then an invoice, with nothing typed twice, and the accounting entry posts itself behind it. The owner works in Gestion mode, with no debit or credit on screen. The accountant opens Comptable mode and finds the journals, general ledger, trial balance, balance sheet and income statement.",
        "Mizan knows Bankily, Masrvi, BimBank, SEDAD and Click as cash accounts, and the Mauritanian chart of accounts and SYSCOHADA. Each person has an account and a role: administrator, accountant, sales or cashier. The company's computers share the books over the office network, never through our servers.",
      ],
      ar: [
        "تطلق وقت برنامجها الثاني، ميزان، للمؤسسات التي تبيع وتشتري وتمسك الحسابات: الموزعون، ومحلات مواد البناء والأدوات، ومكاتب الخدمات، والاستيراد والتصدير، والورشات.",
        "يتحول عرض السعر إلى وصل تسليم ثم إلى فاتورة دون إعادة كتابة أي شيء، ويُسجَّل القيد المحاسبي وحده من ورائها. يعمل صاحب المؤسسة في وضع التسيير دون مدين ولا دائن على الشاشة، ويفتح المحاسب وضع المحاسبة ليجد اليوميات ودفتر الأستاذ وميزان المراجعة والميزانية وحساب النتائج.",
        "يعرف ميزان بنكيلي ومصرفي وبيم بنك وسداد وكليك كحسابات خزينة، ويعرف المخطط المحاسبي الموريتاني وSYSCOHADA. لكل شخص حسابه ودوره: مدير أو محاسب أو تجاري أو أمين صندوق. وتتشارك حواسيب المؤسسة الحسابات عبر شبكة المكتب، لا عبر خوادمنا أبدا.",
      ],
    },
    link: { href: "/mizan", label: { fr: "Découvrir Mizan", en: "Discover Mizan", ar: "اكتشف ميزان" } },
  },
  {
    slug: "diwan-one-name",
    date: "2026-11-30",
    topic: "diwan",
    title: {
      fr: "Diwan : un seul nom et une seule icône pour le logiciel des commerces",
      en: "Diwan: one name and one icon for the software for shops",
      ar: "ديوان: اسم واحد وأيقونة واحدة لبرنامج المحلات",
    },
    summary: {
      fr: "Pharmacie, boutique, restaurant, boulangerie, hôtel, transport ou lavage : le logiciel que vous téléchargez s'appelle désormais Diwan, avec son icône, et vous créez votre compte dedans au premier lancement.",
      en: "Pharmacy, shop, restaurant, bakery, hotel, transport or wash: the software you download is now called Diwan, with its own icon, and you create your account inside it the first time it opens.",
      ar: "صيدلية أو متجر أو مطعم أو مخبزة أو فندق أو نقل أو مغسلة: البرنامج الذي تنزّله صار اسمه ديوان، بأيقونته الخاصة، وتنشئ حسابك داخله عند فتحه لأول مرة.",
    },
    body: {
      fr: [
        "Le logiciel des commerces d'OUAQT porte maintenant un seul nom, Diwan, et une seule icône sur le bureau, quel que soit le métier choisi au téléchargement.",
        "Rien ne change dans votre façon de travailler : vous choisissez votre métier, vous téléchargez, et à la première ouverture vous créez votre compte et votre commerce, avec son nom et son logo pour les tickets. Diwan fonctionne sur l'ordinateur de la boutique et sur votre téléphone, même sans internet.",
      ],
      en: [
        "OUAQT's software for shops now carries one name, Diwan, and one icon on the desktop, whatever trade was chosen at download.",
        "Nothing changes in how you work: you choose your trade, download, and the first time it opens you create your account and your shop, with its name and logo for the receipts. Diwan runs on the shop computer and on your phone, even without internet.",
      ],
      ar: [
        "صار لبرنامج المحلات من وقت اسم واحد، ديوان، وأيقونة واحدة على سطح المكتب، مهما كانت المهنة التي اخترتها عند التنزيل.",
        "لا شيء يتغير في طريقة عملك: تختار مهنتك وتنزّل البرنامج، وعند فتحه لأول مرة تنشئ حسابك ومحلك، باسمه وشعاره للوصولات. ويعمل ديوان على حاسوب المحل وعلى هاتفك، حتى دون إنترنت.",
      ],
    },
    link: { href: "/diwan", label: { fr: "Découvrir Diwan", en: "Discover Diwan", ar: "اكتشف ديوان" } },
  },
];

export function newsBySlug(slug: string): NewsEntry | undefined {
  return news.find((entry) => entry.slug === slug);
}

/* The words around the news, in each language. */
export const newsCopy: Record<
  Locale,
  { nav: string; eyebrow: string; heading: string; intro: string; title: string; description: string; readMore: string; back: string; topics: Record<NewsEntry["topic"], string>; feedTitle: string }
> = {
  fr: {
    nav: "Actualités",
    eyebrow: "Actualités",
    heading: "Ce qui change chez OUAQT, dans Diwan et dans Mizan.",
    intro: "Les nouveaux logiciels, les nouvelles fonctions et ce qui change pour nos clients, daté et expliqué simplement.",
    title: "Actualités : nouveautés de Diwan, Mizan et OUAQT | OUAQT",
    description: "Les nouveautés d'OUAQT : sorties de Diwan et Mizan, nouvelles fonctions, support et annonces, en Mauritanie.",
    readMore: "Lire la suite",
    back: "Toutes les actualités",
    topics: { diwan: "Diwan", mizan: "Mizan", ouaqt: "OUAQT" },
    feedTitle: "OUAQT : actualités",
  },
  en: {
    nav: "News",
    eyebrow: "News",
    heading: "What is new at OUAQT, in Diwan and in Mizan.",
    intro: "New programs, new features and what changes for our clients, dated and explained plainly.",
    title: "News: what is new in Diwan, Mizan and OUAQT | OUAQT",
    description: "OUAQT news: Diwan and Mizan releases, new features, support and announcements, in Mauritania.",
    readMore: "Read more",
    back: "All news",
    topics: { diwan: "Diwan", mizan: "Mizan", ouaqt: "OUAQT" },
    feedTitle: "OUAQT news",
  },
  ar: {
    nav: "المستجدات",
    eyebrow: "المستجدات",
    heading: "ما الجديد في وقت، وفي ديوان وميزان.",
    intro: "البرامج الجديدة والخصائص الجديدة وما يتغير لزبائننا، بتاريخه وبشرح بسيط.",
    title: "المستجدات: جديد ديوان وميزان ووقت | OUAQT",
    description: "مستجدات وقت: إصدارات ديوان وميزان، والخصائص الجديدة، والدعم والإعلانات، في موريتانيا.",
    readMore: "اقرأ المزيد",
    back: "كل المستجدات",
    topics: { diwan: "ديوان", mizan: "ميزان", ouaqt: "وقت" },
    feedTitle: "وقت: المستجدات",
  },
};

/* A date as a reader of this language writes it: "30 novembre 2026", "30 November 2026", "30 نوفمبر 2026". */
export function newsDate(date: string, lang: Locale): string {
  const tag = lang === "ar" ? "ar-MR-u-nu-latn" : lang === "fr" ? "fr-FR" : "en-GB";
  return new Intl.DateTimeFormat(tag, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}
