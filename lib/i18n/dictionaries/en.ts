/*
 * English is the source of truth. Its shape becomes the `Dictionary` type,
 * so fr.ts and ar.ts will fail typecheck if a key is missing or misspelled.
 */
export const en = {
  meta: {
    siteTitle: "Management and accounting software in Mauritania: Diwan and Mizan | OUAQT",
    siteDescription: "OUAQT makes management software for Mauritanian businesses: Diwan for shops, Mizan for invoicing and accounting, and custom systems. Offline, in French and Arabic.",
    diwanTitle: "POS and business management software in Mauritania | OUAQT",
    diwanDescription: "Till, stock and business management software for shops and SMEs in Mauritania: pharmacy, shop, restaurant, hotel. Built online in 5 minutes, works offline.",
    projectsTitle: "Custom software in Mauritania: 122 systems in daily use | OUAQT",
    projectsDescription: "Mines, pharmacies, hotels, transport, restaurants and schools: the systems we built to order, and what each one changed.",
    aboutTitle: "About OUAQT: business management software made in Nouakchott, Mauritania",
    aboutDescription: "OUAQT makes management software for businesses in Mauritania: Diwan, Mizan and custom systems that work offline. Our mission, values and founder.",
    contactTitle: "Contact: business software in Nouakchott | OUAQT",
    contactDescription: "A question about Diwan, a demo or a custom project: write to us. We usually reply within one business day, by email or on WhatsApp.",
    termsTitle: "Licence and terms of use | OUAQT",
    termsDescription:
      "Who owns an OUAQT system, what your licence covers, and how it renews.",
    privacyTitle: "Privacy policy | OUAQT",
    privacyDescription:
      "What OUAQT does with personal information, on this website and inside the systems we build.",
    pricingTitle: "Business and POS software pricing in Mauritania | OUAQT",
    pricingDescription:
      "Prices for Diwan (till and management) and Mizan (invoicing and accounting) in ouguiya (MRU): by the month, for 2, 3 or 6 months or by the year, after the free trial. And what custom projects cost.",
    productsTitle: "Diwan and Mizan, OUAQT's software | OUAQT",
    productsDescription: "Diwan sets up the till and management software of your trade in minutes. Mizan keeps a company's books, from the quote to the balance sheet. Both work offline.",
    mizanTitle: "Mizan, management and accounting software for companies in Mauritania | OUAQT",
    mizanDescription: "Quotes, invoices, purchases, stock, cash and accounting in one offline program. Simple enough for every day, with Bankily, Masrvi and the Mauritanian chart of accounts.",
    shareAlt: "OUAQT: management software for small and medium businesses, built in minutes with Diwan.",
  },

  /*
   * Names and labels that appear in components rather than prose. Kept here so
   * each language shows its own form, including the founder's name in Arabic.
   */
  common: {
    brand: "OUAQT",
    founderName: "Elboumby Aumar Ramdhane",
    location: "Nouakchott, Mauritania",
    headquarters: "Headquartered in Nouakchott, Mauritania",
    linkedin: "LinkedIn",
    facebook: "Facebook",
    whatsapp: "WhatsApp",
    company: "Company",
  },

  nav: {
    productsButton: "Our products",
    products: "Products",
    mizan: "Mizan",
    builder: "Diwan",
    custom: "Custom work",
    projects: "Our work",
    pricing: "Pricing",
    about: "About",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    homeAria: "OUAQT home",
  },

  proof: {
    body: "GMM's field teams used to reconcile bloc movements by hand, across paper logs and three languages. Today the system does that work for them.",
    cta: "See how we did it",
    client: "GMM · Mining client",
    metric: "Daily reconciliation",
    before: "Before",
    after: "After",
    beforeValue: "4 hours",
    afterValue: "25 min",
    reduction: "90% reduction",
    reductionNote: "Less time spent reconciling, a figure GMM confirmed.",
  },

  projectsPage: {
    eyebrow: "Custom work",
    heading: "122 systems built to order, in use every day.",
    body: "Before Diwan there were these projects, and there still are. Each one starts with a visit: we learn how the business runs, bring its old records across, and set the software up for that client alone. Mines, pharmacies, hotels, transport, restaurants and schools: here is a selection.",
    all: "All",
  },

  /*
   * The pricing page. Figures are never typed here: {placeholders} are filled
   * from lib/data/pricing.ts, and prices render from the same file.
   */
  pricingPage: {
    /* The builder's own prices, read from settings, shown above the rest. */
    builderTrack: {
      eyebrow: "Diwan",
      heading: "You build it yourself, you install it the same day",
      intro:
        "You choose your business, download your software and create your account inside it the first time it opens. It installs on the shop PC or opens on your phone. Nobody travels to you, so there is no installation fee to pay: the licence alone is enough.",
      soon: "Price coming soon",
      trial: "Free trial of {days} days before you pay anything.",
      devices: "{devices} devices included, computer or phone: for example the shop computer and your phone. Each works without internet, and what is entered on one appears on the other.",
      launchNote:
        "Launch price, for our first {clients} clients. Your price then stays the same for {years} years.",
      launchCondition:
        "The launch price applies to our first {clients} clients. After that, the standard price applies.",
      payment: "Payment by Bankily, Masrvi, BimBank, SEDAD or Click. You see the amount before you pay.",
      cta: "Build my software",
      pay: "Already have your software? Pay my subscription",
      monthly: "{amount} a month",
      licence: {
        label: "Licence",
        note: "Pay for one month, two months, three, six or a year: pick the length and the price follows.",
        choose: "For how long?",
      },
      lengths: {
        annual: { label: "1 year", cadence: "Per year" },
        semiannual: { label: "6 months", cadence: "Every 6 months" },
        quarterly: { label: "3 months", cadence: "Every 3 months" },
        bimonthly: { label: "2 months", cadence: "Every 2 months" },
        monthly: { label: "1 month", cadence: "Every month" },
      },
      perpetual: { label: "Perpetual licence", cadence: "Paid once" },
      extraDevice: { label: "Extra device", cadence: "Per year" },
      setupVisit: {
        label: "Installation visit, if you want one",
        cadence: "Paid once",
      },
    },
    mizanTrack: {
      eyebrow: "Mizan",
      heading: "Your company's accounting, from {monthly} a month",
      intro:
        "Download Mizan from ouaqt.com/mizan. The first time it opens, you create the company's account inside Mizan and the free trial starts. No activation fee.",
      headingNoPrice: "Your company's accounting",
      trial: "A {days}-day free trial, then the subscription you choose.",
      devices: "One price for the whole company, with up to {devices} computers sharing the same books.",
      licence: "Subscription",
      note: "One month, two, three, six or a year: pick the length and the price follows.",
      cta: "See and download Mizan",
    },
    customTrack: {
      eyebrow: "Bespoke project",
      heading: "Or we come and install it, and build what is missing",
      intro:
        "For the trades Diwan does not cover yet, and for businesses that want us to do the work on site.",
    },
    eyebrow: "Pricing",
    heading: "Diwan for shops, Mizan for accounting, and custom work.",
    intro:
      "Diwan and Mizan are downloaded and installed the same day, with a free trial. Custom software we build and install at your site. Either way the software runs on your own devices and needs no internet connection for daily work.",
    freeVisit: "Before anything is agreed, our first visit to understand how you work is free.",
    scope: "These prices are the same for every ready-to-install OUAQT product.",
    launchScope:
      "Launch pricing is for our first {clients} clients. The struck-through figure is the standard price, and it is what every client after them pays.",
    standardLabel: "Standard price",
    launchLabel: "Launch price",
    installation: {
      label: "Installation, training and data migration",
      cadence: "Paid once",
    },
    annual: {
      label: "Annual licence",
      cadence: "Per year",
      freeze:
        "At launch pricing this figure stays fixed for {years} years, and you can still cancel the licence each year.",
    },
    extraDevice: {
      label: "Each device beyond the {devices} included",
      cadence: "Per year",
    },
    renewal:
      "The licence renews automatically each year unless you cancel it before the renewal date.",
    lateRenewal:
      "If a renewal is paid late, entering new data is paused until it is paid. Reading and exporting the data you already have is never blocked.",
    contact: "Contact us",
    whatsapp: "WhatsApp",
    products: "Current pricing covers systems for {pharmacy}, {hotel}, {transport}, {restaurant}, bakeries, wash stations, as well as workshop and warehouse management systems.",
    productNames: {
      pharmacy: "pharmacies",
      hotel: "hotels",
      transport: "transportation",
      restaurant: "cafés and restaurants",
    },
    bespoke: {
      eyebrow: "Bespoke",
      heading: "A system built for your business alone",
      body: "For a mine, a large transport company or any work beyond the standard software, we build to order and quote on the days of work involved.",
      maintenance:
        "Annual maintenance is {rate} of the build value, starting in month {month}.",
      cta: "Request a quote",
    },
    perpetual: {
      eyebrow: "Perpetual licence",
      heading: "For buyers who would rather not pay every year",
      cadence: "Paid once, installation included",
      body: "That covers updates, the product catalogue, support and modifications for {months} months only. After that the software keeps running with nothing more to pay and no further service.",
      cta: "Contact us",
    },
    included: {
      heading: "Included in the licence",
      lead: "For as long as the licence is renewed it covers everything below, and new modules are not part of it.",
      items: [
        "Installation on up to {devices} devices at the same site",
        "Moving the software to a replacement machine after a breakdown, a theft or an upgrade, at no charge while the total stays within {devices}",
        "Updates",
        "The product catalogue, where the product has one",
        "Support",
        "Changes to what already exists, on request, such as a form field, a receipt or label layout, a report column, a sort order, a print format, wording, a user role or a tax rate",
        "Correcting anything wrong or slow in what we delivered",
      ],
    },
    quoted: {
      heading: "Quoted separately",
      lead: "A new module is a screen or a process that does not exist yet, and it is always quoted separately.",
      items: [
        "Accounting",
        "Payroll",
        "A second branch",
        "Deliveries",
        "A mobile app",
        "A connection to another system",
      ],
    },
    decides:
      "When you ask for something, we tell you before starting whether it is a modification or a new module.",
    faq: {
      eyebrow: "Questions",
      heading: "What buyers ask before signing.",
      items: [
        {
          q: "Does the software need an internet connection?",
          a: "No. It runs on your own devices, and daily work happens without a connection.",
        },
        {
          q: "On how many devices can I use it, and what happens if a device breaks or is replaced?",
          a: "Software you build yourself runs on {builderDevices} devices: each computer and each phone counts as one, and what is entered on one appears on the other. If one breaks down, is stolen or is replaced, you release the old one from your account, or write to us, and install the software on the new one. A project we install covers up to {devices} at the same site: if a machine breaks down, is stolen or is replaced, we install the software on the new one at no charge, as long as the total stays within {devices}. Either way, each extra device is added to the licence, by the year.",
        },
        {
          q: "Where is my data stored?",
          a: "On your own devices, and backing them up happens on your own media. When you have two devices, what is entered on one passes through our servers, encrypted, to reach the other, and is then deleted from them: the privacy page explains how.",
        },
        {
          q: "What happens if I do not renew?",
          a: "Entering new data is suspended, and updates and support stop. You can always read and export everything already recorded.",
        },
        {
          q: "Can I pay in instalments?",
          a: "Yes for installation, in two payments, the first at signature and the second when the software goes live. The perpetual licence is paid in one go, and the annual licence once a year. Software you build yourself is paid for one month, two months, three, six or a year, as you choose.",
        },
        {
          q: "What is the difference between a modification and a new module?",
          a: "A modification changes something that already exists, a print format or a tax rate for example, and the licence covers it. A new module adds a screen or a process that does not exist yet and is quoted separately. We tell you which one it is before we start.",
        },
        {
          q: "Can I switch from the annual licence to the perpetual one?",
          a: "Yes, at any time. We deduct the installation fee you already paid from the perpetual price, but not the licence years already paid.",
        },
      ],
    },
  },

  legal: {
    updated: "Last updated",
    updatedDate: "9 November 2026",
    terms: {
      title: "Licence and terms of use",
      intro:
        "These terms cover two different things. Part one is about the software you build yourself on this site. Part two is about the projects we build and install at your premises. Part three applies to both.",
      selfServePart: {
        h: "Part one: the software you build online",
        b: "This part applies as soon as you build software on this site.",
      },
      trial: {
        h: "The free trial",
        b: "Your software can be tried free for {trialDays} days, with every feature. The trial starts the first time the software opens on one of your devices, not the day you download it, and each device has one free trial per trade: a device that tried the restaurant software can still try the pharmacy one, but reinstalling the same one does not give a new trial, and switching a business during its trial to a trade already tried on one of its devices ends the trial. Adding a device to the same business does not restart the trial. At the end, until a licence is paid, the software turns read-only: everything you recorded stays on screen and you can still save a copy of it, but no new sale can be entered. Nothing is erased, and everything opens again as soon as the payment is confirmed.",
      },
      selfLicence: {
        h: "What you are buying",
        b: "You are not buying the software, you are buying the right to use it in your business, on at most {devices} devices. The annual licence renews each year and can be cancelled before the renewal date. You can also pay for one, two, three or six months: it then renews the same way, at the end of each length paid for. The perpetual licence is paid once and does not renew.",
      },
      payment: {
        h: "Payment",
        b: "Payment is made from Bankily, Masrvi, BimBank, SEDAD or Click, to the number shown on this site. You send the screenshot of the confirmation from your software, which links it to your shop itself. When the screenshot can be read and everything on it matches, the payment can be confirmed straight away and your software opens again by itself. Otherwise we check it by hand, usually the same day. The amount sent decides the length: the longest one whose price it reaches, among one month, two months, three, six and a year. For example, an amount between the 6-month price and the year's price buys 6 months. Anything above that price is refunded to you on request, and an amount below the lowest price buys nothing and is refunded to you. If you are one of our first {clients} clients, the launch price applied when you signed up stays yours for {years} years, even if our prices change in the meantime.",
      },
      grace: {
        h: "If a renewal is paid late",
        b: "Your licence does not stop on its due date. You have {graceDays} days during which the software keeps working normally, with a daily reminder to pay on this site. After that the software turns read-only, as at the end of a trial. As soon as the payment is confirmed, everything opens again immediately. Your data is never deleted, however late the payment.",
      },
      devices: {
        h: "Your devices",
        b: "Your licence covers {devices} devices. Each computer and each phone counts as one separate device, in any mix: one computer and one phone, two computers or two phones. Each device works without internet and keeps all your data. As soon as they have internet, what is entered on one appears on the other. Each keeps its own till. If you change device, you release the old one from your account, up to the number of releases a year shown in your account. Beyond that, write to us and we will do it for you. Reinstalling the software on the same computer does not use up a device.",
      },
      refunds: {
        h: "Refunds",
        b: "The free trial is there so you can check, before paying anything, that the software suits your business. A confirmed licence is therefore not refunded, in full or in part, including when you stop using it before it ends. Two exceptions: a payment sent twice or by mistake for the same period, and an amount above the price due. In both cases, write to us within 30 days and we send the difference back to the number it came from.",
      },
      serial: {
        h: "Your software's link",
        b: "Your software's link opens your shop on a new device. Keep it within your business, the way you would a key: anyone who has it can open your shop on a device, within the limit of your licence. If you think it has got out, tell us at once. We go through your shop's devices with you and release the ones you do not recognise.",
      },
      install: {
        h: "Installing on Windows and Mac",
        b: "You download the software from this site and install it yourself, following the installation guide shown on the download page. The first time it opens, Windows or macOS may ask you to confirm, because the software is not yet signed by Microsoft or Apple. The guide shows the steps: on Windows, \"More info\" then \"Run anyway\"; on a Mac, System Settings, Privacy & Security, then \"Open Anyway\". This confirmation is asked once, and it changes nothing about how the software works or how your data is kept. If you get stuck, write to us on WhatsApp and we will walk you through it. On an Android phone or an iPhone there is nothing to download: the software opens in the browser from your account, and you add it to your home screen. On an iPhone it opens from the home screen only, so it counts as one device. Clearing this site's data in the browser also erases the business saved on that phone: save a copy regularly from Settings.",
      },
      selfData: {
        h: "Your data stays yours",
        b: "Your sales, your stock, your movements and your customers' accounts are kept on your devices. When you have several devices, they exchange them over the internet: this data passes through our servers encrypted, with a key derived from your serial number. We do not read it or use it, and it is deleted as soon as your other devices have received it, after 45 days at most. Because we keep your serial numbers, we could technically decrypt it; we do not. Beyond that, what we hold is limited to what it takes to build your software and manage your licence: your account, the trade you chose, the configuration that comes out of it, your logo, the product list you imported at the start, your serial numbers, your devices and your payments.",
      },
      selfSupport: {
        h: "What the licence includes",
        b: "Software updates, support over WhatsApp, and fixing whatever does not work as stated. Installation is yours: you download and you install. If you would rather we came and did it, that is an installation visit, charged separately. Backing up your data happens on your own media and is yours to do: the software helps you do it, and we keep no copy.",
      },
      selfChanges: {
        h: "What the licence does not include",
        b: "A trade Diwan does not cover yet, or a way of working its software does not provide for, is a bespoke project and is quoted separately.",
      },
      suspension: {
        h: "Suspension of a licence",
        b: "We may suspend a licence that does not respect these terms. A suspended licence turns the software read-only, as at the end of a trial: everything already recorded stays visible and nothing is erased. We tell you why, on WhatsApp or by phone, and lift the suspension as soon as the situation is put right. A serious or repeated breach can end the licence, with no refund. Grounds for suspension include:",
        items: [
          "a payment screenshot that is false, altered or belongs to another payment",
          "the link or the software being used by another business",
          "an attempt to get round the licence: winding back the device's clock, copying the software onto a device it does not cover, or modifying it",
          "using the software for an activity the law forbids",
        ],
      },
      bespokePart: {
        h: "Part two: the projects we build and install",
        b: "This part applies to systems we design and install at your premises. It accompanies the written contract for your project. Where the two differ, your contract prevails.",
      },
      licence: {
        h: "Your licence to use it",
        b: "You receive a non-exclusive licence to use the software within your business, on at most {devices} devices at one site. The annual licence renews each year and can be cancelled before the renewal date. The perpetual licence is paid once and does not renew.",
      },
      corrections: {
        h: "Corrections",
        b: "While the annual licence is renewed, we fix anything wrong or slow in what we delivered, at no charge. With the perpetual licence those fixes are included for {months} months. They do not cover changes made by a third party, nor hardware or network failures outside the software.",
      },
      support: {
        h: "What the licence covers",
        b: "Installation, training your staff and bringing your old records across are paid once, through the installation fee or the price of the perpetual licence. The annual licence then includes updates, the product catalogue where the software has one, support, and changes to existing behaviour on request, for as long as it is renewed. The perpetual licence includes the same services for {months} months only, after which the software keeps working with no further payment and no service at all. A new module is always quoted separately, and we tell you before starting whether your request is a change or a new module.",
      },
      yourData: {
        h: "Your data stays yours",
        b: "Everything your business enters into the system, and everything we migrate into it, belongs to you. We do not sell it, we use it only to run and support your system, and we never mix it with another client's data. Ask for a copy whenever you want and we will hand it over.",
      },
      termination: {
        h: "Late renewal and the end of the licence",
        b: "If the annual licence is renewed late, entering new data is suspended until payment. Reading and exporting your data is never blocked. The licence can also end if these terms are seriously breached and the situation is not put right after we raise it. In every case, we hand you a full copy of your data.",
      },
      commonPart: {
        h: "Part three: what applies in both cases",
        b: "The rules below apply to any OUAQT software, however you obtained it.",
      },
      ownership: {
        h: "The software belongs to us",
        b: "OUAQT owns the software, its source code, its design and its documentation, along with anything added to it later. Paying for a licence or a project does not transfer that ownership.",
      },
      restrictions: {
        h: "What the licence does not allow",
        b: "The licence is for your business alone. Accordingly, you may not:",
        items: [
          "sell, rent, lend or transfer the software to anyone else",
          "give access to another business, including a related company, without our written agreement",
          "copy the software or install it on more devices than your licence covers",
          "take it apart, decompile it or try to recover its source code",
          "remove or alter any OUAQT notice or name it carries",
          "use it to create or assist a competing product",
        ],
      },
      liability: {
        h: "Responsibility",
        b: "We do our best for the software to work without error, and we fix what does not work as stated. It remains a tool: the prices, stock and information you enter, the receipts you hand out and the obligations of your trade (tax, health rules, and for a pharmacy the dispensing and expiry of medicines) remain yours. OUAQT is not liable for indirect losses, such as lost profit, or data lost through a broken or lost device with no backup. In every case, our liability is limited to what you paid us for the licence over the last twelve months.",
      },
      termsChanges: {
        h: "Changes to these terms",
        b: "We may update these terms as the software evolves, and the date at the top of this page shows the current version. When a change affects what you pay or what your licence allows, we tell you at least 30 days ahead, on this site or on WhatsApp, and it applies to you from your next renewal.",
      },
      law: {
        h: "Governing law",
        b: "These terms are governed by the law of the Islamic Republic of Mauritania, and any dispute goes before the courts of Nouakchott.",
      },
      contact: {
        h: "Contact us",
        b: "Any question about these terms: on WhatsApp at {phone}, or by email at {email}.",
      },
    },
    privacy: {
      title: "Privacy policy",
      intro:
        "What OUAQT holds about you, and what it never has. This page covers this site, Diwan on it, and the systems we install at your premises.",
      collect: {
        h: "What this site collects",
        b: "On ordinary pages, what you type into the contact form: your name, your email address or phone, your message and the language you were reading. To know how many people visit, each page shown is counted with a random number your browser tab makes up and forgets when it closes, the page and whether it is a phone or a computer; a press on a download button is counted the same way, with the system it is for. No IP address, no cookie, nothing that says who you are. If you arrive through the link or QR code of one of our sales representatives, a cookie keeps their code for 30 days, so we know who introduced you to OUAQT; it holds nothing else. This site carries no advertising tracker and no third-party analytics.",
      },
      builder: {
        h: "When you build software",
        b: "To build your software and manage your licence, we keep: the account you open, the trade you choose, the configuration that comes out of it, your business name and details as they will appear on your receipts, your logo, the product list you import at the start, your staff names if you enter them, your serial numbers, the devices you activate and your payments. When you download the software, we also keep, for a few hours, a scrambled mark of your internet connection (never the address itself) and the system you chose, so the software recognises its download and opens without asking for your number. The mark is erased as soon as it has been used.",
      },
      neverReceived: {
        h: "Your sales and your customers",
        b: "Once the software is installed, your sales, your stock, your movements and your customers' accounts are kept on your devices. When you have several devices, they exchange them over the internet: this data passes through our servers encrypted, with a key derived from your serial number. We do not read it or use it, and it is deleted as soon as your other devices have received it, after 45 days at most. Because we keep your serial numbers, we could technically decrypt it; we do not. The product list you import at the start is there to prepare your software.",
      },
      ai: {
        h: "Artificial intelligence",
        b: "When you describe the way you work in your own words, that sentence may be sent to an artificial intelligence service to be turned into settings, and what it proposes is then checked against our own rules before anything is applied. The screenshot of your payment is also sent to it to take down the amount, the date and the transaction number. That service may keep what it receives and use it to improve its products. Nothing else is sent to it: not your product list, not your staff. Diwan works entirely without this feature, and your tap answers never go through it.",
      },
      payments: {
        h: "Payments",
        b: "You pay with Bankily, Masrvi, BimBank, SEDAD or Click, straight from your phone. We never see your secret code. We keep the screenshot you send, what is taken down from it (the amount, the date and the transaction number) and the amount expected, for as long as it takes to confirm the payment and account for your licence.",
      },
      fingerprint: {
        h: "Your device's fingerprint",
        b: "So that one device cannot take one free trial after another, the software works out a fingerprint: on a computer, from your motherboard, your system disk and your operating system's own identifier; on a phone, from a random number kept on that phone. It sends us hashed fingerprints only, never the numbers themselves, and we cannot work the numbers back out from what reaches us. It is used for one thing: knowing whether this device has already had a trial for this trade. If you bought your computer second-hand, or had it repaired, write to us and we will open the trial by hand.",
      },
      where: {
        h: "Where this is kept",
        b: "On servers in Ireland, at our database host, and on the Vercel network that serves this site. Both work for us and are not allowed to use your information for their own purposes.",
      },
      sharing: {
        h: "Who else has access",
        b: "Nobody else. Your contact message passes through the service that carries our email so it can reach our inbox. We never sell your information and we pass it to nobody for commercial purposes.",
      },
      retention: {
        h: "How long we keep it",
        b: "Your contact message stays in our mailbox for as long as the exchange is useful. What concerns your software and your licence is kept for as long as your account exists, because it is what lets your software be reinstalled and what proves what you paid. Ask us to delete your account and we erase it.",
      },
      clientSystems: {
        h: "The systems we install ourselves",
        b: "When we design and install a system for your business, the data in it is yours, not ours. It stays on your own computers, separate from any other client's. We look at it only when you ask us to for support, never for anything else.",
      },
      rights: {
        h: "Your rights",
        b: "Ask what we hold about you, ask for a copy of it, or ask us to delete it. Write to the address below and we act on it.",
      },
      contact: {
        h: "Write to us",
        b: "Any question about this policy, or about what we hold, to ouaqt.mrt@gmail.com.",
      },
    },
  },

  projectDetail: {
    back: "All our work",
    overview: "Overview",
    problem: "The problem",
    solution: "What we built",
    results: "Results",
    client: "Client",
    /* The same for every case study, so it is stored once. */
    roleValue: "Studying the work on site, building the software, bringing in old records, installation",
    role: "What we did",
    tools: "What's in it",
    screenshotAlt: "product screenshot",
    /* Shown only on the case studies whose trade the builder covers. */
    builderNote: "Software like this is now built online, in a minute.",
    builderNoteLink: "See the software for this trade",
  },

  sectors: {
    Mining: "Mining",
    Pharmacy: "Pharmacy",
    Hospitality: "Hospitality",
    Transport: "Transport",
    Restaurant: "Restaurant",
    Education: "Education",
  },

  about: {
    eyebrow: "About OUAQT",
    heading: "Management software for the businesses that keep Mauritania running.",
    intro1:
      "OUAQT is a software company based in Nouakchott. We make management software for small and medium-sized businesses: sales, stock, billing, staff, and the reports an owner reads at the end of the day. Pharmacies, shops, restaurants, hotels and transport companies rely on it for their daily work.",
    intro2:
      "We offer two programs and one service. With Diwan, shop owners build their own software on our website in a few minutes. Mizan keeps a company's invoicing and accounting. And companies whose work needs something more specific get a system built and installed for them by our team.",
    offerHeading: "What we provide",
    offer: {
      builder: {
        title: "Diwan",
        detail: "Pick your trade, type your business name and add your logo. Your software is ready to install the same day, on a computer or a phone, set up for your products, your staff and your languages.",
      },
      mizan: {
        title: "Mizan",
        detail: "Quotes, invoices, purchases, stock, cash and accounting in one program, for companies that keep books. A Gestion mode for the owner, a Comptable mode for his accountant.",
      },
      custom: {
        title: "Custom systems",
        detail: "For mining, logistics, NGOs and any work Diwan does not cover yet. We come on site, learn how the business runs, bring its old records across and deliver a system made for that client alone.",
      },
      offline: {
        title: "Software that works without internet",
        detail: "Everything runs on your own devices. A dropped connection never stops a sale, and your business figures stay with you.",
      },
      support: {
        title: "Setup, training and support",
        detail: "We help you install it, train your staff, and stay reachable on WhatsApp afterwards, in Arabic, French or English.",
      },
    },
    missionEyebrow: "Our mission",
    missionHeading: "A stronger economy starts with businesses that are well run.",
    missionBody1:
      "Our objective is to make the economy of Mauritania, and of Africa more widely, more resilient. We work where our effect is most direct: trade and services, the shops, pharmacies, transporters and service companies people depend on every day. When these businesses keep accurate records and serve their customers faster, they become more competitive and better able to absorb a hard year.",
    missionBody2:
      "We see our work as one part of a larger effort to grow emerging economies in Mauritania, in West Africa and across the continent. It follows the priorities of the Mauritanian state and the programmes of regional and international organisations that support small businesses as they move to digital tools.",
    marketHeading: "The numbers behind it.",
    stat1: "of Mauritania's GDP runs through the informal sector",
    stat2: "of the workforce is in informal employment",
    stat3: "The Investment Code now names support for small and medium businesses as a priority",
    marketNote: "The World Bank and IFC are funding small businesses across the region to get finance and digital tools. OUAQT works on the digital side of that same problem.",
    hultNote: "OUAQT is registered in the EF Hult Prize 2027 Global Competition, the international startup competition for students building companies with social impact.",
    valuesHeading: "What we value",
    values: {
      owner: {
        title: "The owner knows the business best",
        detail: "Nobody understands a business better than the person who runs it. Our software follows the way they already work, and we listen before we build anything.",
      },
      data: {
        title: "Your data belongs to you",
        detail: "Records stay on the owner's own devices. When they move from one device to another they are encrypted, and we make no use of them.",
      },
      simple: {
        title: "Simple enough for anyone",
        detail: "Many of the people using our software had barely touched a computer before. We design every screen with them in mind and take out whatever they do not need.",
      },
      honest: {
        title: "Clear prices and honest promises",
        detail: "One price list, published on this site in ouguiya. Before anyone pays, we tell them what the software does and what it does not do.",
      },
      local: {
        title: "Made here, for here",
        detail: "We work in Arabic, French and English, and for the way business is done in Mauritania: cash and mobile payments, shops without a steady connection, teams sharing a single computer.",
      },
    },
    youthHeading: "For young people and entrepreneurs",
    youthBody1:
      "A young person opening a shop or a pharmacy should not have to choose between a paper notebook and software they cannot afford. Diwan was made with them in mind. There is a free trial before any payment, the price is the same for a small shop as for a large one, and the software is ready on the day they open.",
    youthFree:
      "As part of our contribution to social and economic development, OUAQT gives student projects and small entrepreneurs on a limited income free annual subscriptions and programmes, along with other kinds of help, so they can organise their work and grow their ventures. To ask for this support, write to us and tell us about your project.",
    youthBody2:
      "We also believe the next generation of Mauritanian businesses will be run by people at ease with technology. Our founder volunteers with the Global Youth Development Forum, giving free weekly courses in programming and AI literacy to young Mauritanians. We would like to see many more young people in the country building software of their own.",
    whyHeading: "Why businesses choose OUAQT",
    why: {
      proven: {
        title: "122 systems in daily use",
        detail: "Across mining, pharmacy, hotels, transport, food service and education, each one built around the way its client works.",
      },
      offline: {
        title: "It keeps working when the internet doesn't",
        detail: "Sales, stock and reports run on your own devices, with or without a connection.",
      },
      languages: {
        title: "Arabic, French and English",
        detail: "The software and our support are available in all three languages.",
      },
      nearby: {
        title: "A team in Nouakchott",
        detail: "Reachable on WhatsApp, and for a custom project the first visit is free.",
      },
      price: {
        title: "Prices you can see",
        detail: "Every price is published on this site in ouguiya, with a free trial before you pay anything.",
      },
    },
    ctaHeading: "What slows your business down?",
    ctaBody: "If part of your day still depends on a spreadsheet nobody trusts, that is usually where we start.",
    ctaButton: "Talk to us",
    founderEyebrow: "The founder",
    founderRole: "Founder & Solutions Engineer / Forward Deployed Engineer",
    founderBio1:
      "Elboumby Aumar Ramdhane is the founder of OUAQT, where he works as solutions engineer and forward-deployed engineer. He takes what an owner describes and turns it into a working system, then builds and installs it on site, next to the people who will use it every day.",
    founderBio2:
      "He works in Arabic, French and English and spends much of his time on site with the teams who use OUAQT's systems. At one client, a reconciliation that used to take four hours a day now takes 25 minutes.",
    founderQuote:
      "I started OUAQT because I kept meeting capable teams who lost hours every day to work their software should have done for them. Counting stock, copying figures between files, checking the same numbers twice. I wanted business owners here to have tools that fit the way they actually work, at a price a small shop can pay.",
    founderContact: "Contact the founder",
    credentials: {
      analytics: {
        title: "Data analysis at MyAiPathways",
        detail: "Product and data work on how organisations collect their data and put it to use.",
      },
      snim: {
        title: "Process automation at SNIM",
        detail: "Took a process that ran for three days and got it done in eight hours, at one of Mauritania's largest industrial companies.",
      },
      undp: {
        title: "UNDP Knowledge Future Skills Academy winner, 2025",
        detail: "Chosen from the regional group, then invited to give the keynote at the Knowledge Summit in Dubai the same year.",
      },
      mckinsey: {
        title: "McKinsey.org Forward Program, 2025",
        detail: "McKinsey.org's programme in problem solving, digital skills and leadership for early-career professionals.",
      },
    },
  },

  packLabels: {
    pharmacy: "Pharmacy",
    bakery: "Bakery",
    restaurant: "Restaurant or cafe",
    warehouse: "Warehouse and stock",
    shop: "Shop or grocery",
    hotel: "Hotel or guest house",
    transport: "Passenger and parcel transport",
    wash: "Car or upholstery wash",
    general: "Any other business: sales, stock and reports",
  },

  builderHome: {
    heroEyebrow: "Diwan, software for shops",
    heroHeading: "Run your business from your computer and your phone.",
    heroBody: "With Diwan, you choose your business and leave a few minutes later with your till, your stock and your reports. The same software on the shop computer and on your phone, even without internet.",
    heroPrimary: "Build my software",
    heroSecondary: "Try the demo",
    heroReassurance: "Phone or computer · Works without internet · Your data stays with you · {days} day free trial",
    heroReassuranceNoTrial: "Phone or computer · Works without internet · Your data stays with you",
    heroShotAlt: "A cafe's till screen in OUAQT software on a computer: an order in progress, its total and the payment.",
    heroPhoneAlt: "The same cafe on a phone: the menu as a list, the orders waiting, and the tabs at the bottom.",
    heroChipReady: "Takes sales even without internet",

    impactMinutes: "Under 5 minutes",
    impactMinutesLabel: "to build your software",
    impactWhere: "Phone or computer",
    impactWhereLabel: "your software runs on both",
    impactOffline: "No internet",
    impactOfflineLabel: "needed for the everyday work",
    impactData: "Your data",
    impactDataLabel: "is kept on your devices",
    impactTrial: "{days} days free",
    impactTrialNoDays: "Free trial",
    impactTrialLabel: "to try everything, with nothing to pay",

    builderEyebrow: "Diwan",
    builderHeading: "Diwan makes the software for your trade, in your name.",
    builderBody: "OUAQT's software for shops. Instead of generic software you have to learn, Diwan puts together yours: your products, your prices, how you take payment, your staff and your receipts.",
    builderStep1: "Choose your business",
    builderStep1Body: "Pharmacy, shop, restaurant, hotel… Then its name, phone, address and logo, for your receipts. That is all.",
    builderStep2: "Watch it work",
    builderStep2Body: "The real software runs beside the form, in your name, while you type. You try it before you download it.",
    builderStep3: "Install and start",
    builderStep3Body: "Download it for Windows or Mac, or open it on your phone. It opens straight on your shop, and your free trial begins.",
    builderCta: "Build my software",
    builderPricing: "See the prices",

    demoEyebrow: "Live demo",
    demoHeading: "Try it here. It is the real software.",
    demoBody: "Pick a trade, ring up a sale, open the stock or the reports. What you see here is your software, on your computer and on your phone.",
    demoLoading: "Opening the software",
    demoNote: "Sample data, so you can try it without risking anything.",
    demoOnComputer: "On a computer",
    demoOnPhone: "On a phone",
    demoPhone: "On a phone, the computer version shows small. Choose \"On a phone\" to try it full size.",
    demoShops: {
      pharmacy: "Central Pharmacy",
      bakery: "Harbour Bakery",
      restaurant: "Palm Tree Cafe",
      warehouse: "Central Depot",
      shop: "Al Amal Grocery",
      hotel: "Dunes Hotel",
      transport: "Sahel Express Travel",
      wash: "Al Baraka Wash",
      general: "Nour Workshop",
    },

    tourEyebrow: "How it works",
    tourHeading: "A working day, on the computer and on the phone.",
    tourBody: "The same screens, laid out for each device. Here is a grocery, from the first sale to the end of the day.",
    tourSteps: [
      {
        title: "Ring up sales",
        body: "Tap the products and the ticket fills up. Cash, mobile app or credit, then the receipt.",
        computerAlt: "A sale in progress on a computer: three products on the ticket and the button to take payment.",
        phoneAlt: "The same sale on a phone: the ticket, its total and the payment.",
      },
      {
        title: "Keep track of stock",
        body: "It goes down with every sale, and products about to run out are flagged before they do.",
        computerAlt: "The stock screen on a computer: the products, their quantities and the low stock flagged.",
        phoneAlt: "The stock on a phone, with the products and the low stock flagged.",
      },
      {
        title: "Close the day",
        body: "The day's takings, the number of sales, the best seller and each way of paying. Print it or save a PDF.",
        computerAlt: "The end of day window on a computer: total takings, sales and payments.",
        phoneAlt: "The end of day on a phone, with print and PDF.",
      },
      {
        title: "Read your figures",
        body: "Any day, week or month, set against the one before, your best sellers, and the export for Excel.",
        computerAlt: "The reports on a computer: yesterday's takings against the day before, and the seven days up to it.",
        phoneAlt: "Sales over time on a phone: each day with its sales, its takings and its change.",
      },
    ],
    tourPause: "Pause",
    tourPlay: "Play",
    tourTogetherHeading: "Two screens, one business.",
    tourTogether: [
      { title: "What one enters, the other sees", body: "A sale made in the shop appears on your phone as soon as both are online." },
      { title: "Each works without internet", body: "With no connection, each device keeps selling, then catches up when the internet is back." },
      { title: "No app store needed", body: "On a phone, the software opens from a link and sits on your home screen." },
    ],

    featuresEyebrow: "In every piece of software",
    featuresHeading: "Everything you need to run your business day to day.",
    features: [
      { title: "A fast till", body: "Take payment in a few taps, in cash or by mobile app, with a printed receipt." },
      { title: "Stock kept up to date", body: "It goes down with every sale and warns you before a product runs out." },
      { title: "Clear reports", body: "Every day stays recorded: look back at any past day, compare weeks and months, and export for Excel." },
      { title: "Customer credit", body: "Sales on credit and what each customer owes you, without a notebook." },
      { title: "Closing the till", body: "At night you count and the difference shows. No float to type: the next day's till opens by itself." },
      { title: "Receipts for your trade", body: "The table for a restaurant, the room and dates for a hotel, the seat and departure for a ticket." },
      { title: "On your phone too", body: "Your software opens on a computer or on a phone, with no app store. Each counts as one device, and what you do on one appears on the other." },
      { title: "French and Arabic", body: "The software speaks your staff's language, receipts included." },
    ],

    tradesEyebrow: "Trades",
    tradesHeading: "Software for every trade",
    tradesBody: "Each trade has its own screens, words and receipts. Pick yours to start.",
    tradesOpen: "Available",
    tradesSoon: "Coming soon",
    tradesStart: "Start",
    tradesLearnMore: "Read more",
    tradesNotifyMe: "Tell me when",
    tradeLines: {
      pharmacy: "Expiry dates, batches, suppliers and barcode search.",
      bakery: "The day's production, orders taken ahead and unsold goods.",
      restaurant: "Tables, orders to the kitchen, dine in, takeaway and delivery.",
      warehouse: "Goods in, goods out, locations and units of sale.",
      shop: "Sell by the piece or by weight, barcodes and customer credit.",
      hotel: "Rooms, stays, advances and extras.",
      transport: "Departures, numbered seats, tickets and parcels.",
      wash: "Cars, upholstery and carpets: the queue, the washers, advances and collections.",
      general: "Products or services, stock and expenses.",
    },
    tradesOther: "My business is not on this list",
    tradesOtherBody: "No need to worry, more trades are on the way. Tell us what you do and leave your number: we will call you back.",
    tradesOtherCta: "Leave my number",
    tradesBusiness: "Your business",
    tradesBusinessPlaceholder: "For example: hardware store, hair salon, garage",
    tradesLeaveNumber: "Leave your number and we will tell you.",
    tradesPhone: "Your phone number",
    tradesSend: "Tell me",
    tradesSendOther: "Send",
    tradesThanks: "Thank you. We will write as soon as it is ready.",
    tradesOtherThanks: "Thank you. We have your request and we will call you very soon.",
    tradesError: "Your number did not go through. Try again, or write to us on WhatsApp.",

    whyEyebrow: "Why OUAQT",
    whyHeading: "Made for small and medium businesses, and for the way they work.",
    why: [
      { title: "No internet needed", body: "The software works on your devices. Internet is only for installing, updating and paying for the licence." },
      { title: "Your data stays with you", body: "Your sales, your stock and your customers' accounts are kept on your devices. Between them they travel encrypted, and we do not read them." },
      { title: "Local payment", body: "By Bankily, Masrvi, BimBank, SEDAD or Click, for one month, two months, three, six or a year. You see the amount before you pay." },
      { title: "A team that answers", body: "A question or a problem: write to us on WhatsApp. We usually answer the same day, in French or Arabic." },
    ],

    pricingEyebrow: "Prices",
    pricingHeading: "Clear prices, shown before you pay.",
    pricingBody: "You try it free first, then choose your licence. No installation fee: you install it yourself, in a few minutes.",
    pricingAnnual: "Annual licence",
    pricingPerYear: "per year",
    pricingMonthly: "that is {amount} a month",
    pricingLaunch: "Launch price",
    pricingSoon: "Price coming soon",
    pricingTrial: "{days} day free trial",
    pricingDevices: "{devices} devices included, computer or phone",
    pricingUpdates: "Updates and support included",
    pricingPayment: "Pay by mobile app",
    pricingLengths: "Pay for 1, 2, 3 or 6 months, or for a year",
    pricingCta: "See all prices",

    customEyebrow: "Custom work",
    customHeading: "A need outside the usual? We build it with you.",
    customBody: "It is where OUAQT started, and where our software comes from. For businesses whose work fits no template, we come on site, learn how you work and build the system that matches it.",
    customStep1: "A visit to understand",
    customStep1Body: "We watch an ordinary day with your team. This first visit is free.",
    customStep2: "A system around your routine",
    customStep2Body: "It follows your steps and your language, and your old records come with you.",
    customStep3: "Support after go-live",
    customStep3Body: "We train your team and adjust the system as the way you work changes.",
    customProjects: "See our work",
    customTalk: "Ask for a quote",

    faqEyebrow: "Questions",
    faqHeading: "What people ask us",
    faq1: "Does the software work without internet?",
    faq1Body: "Yes. It installs on the business computer or opens on your phone, and works there. Internet is only for installing, updating and paying.",
    faq2: "Who sees my sales and my customers?",
    faq2Body: "Only you. Your sales, your stock and your customers' accounts are kept on your devices. Between your devices they pass encrypted through our servers, which do not read them and delete them once delivered.",
    faq3: "How many devices can I use it on?",
    faq3Body: "Two, computers or phones: for example the shop computer and your phone. Each counts as one device and works without internet. As soon as they have internet, what is entered on one appears on the other.",
    faq4: "What happens when the free trial ends?",
    faq4Body: "The software stops and shows the payment window. Your data stays on your device, and you can save a copy of it from that window. As soon as the licence is paid, it opens again by itself.",
    faq5: "What if my trade is not on the list?",
    faq5Body: "Tell us from the list of trades, with your number. More trades are on the way, and if your need is particular we can build it to order.",
    faq6: "What if I need help?",
    faq6Body: "Write to us on WhatsApp. We usually answer the same day, in French or Arabic.",

    ctaHeading: "Equip your business today.",
    ctaBody: "Your business, its name, and your software is ready to install. For a custom project, let us talk first.",
    ctaButton: "Build my software",
    ctaTalk: "Talk to the team",
    ctaWhatsapp: "Write on WhatsApp",
  },

  contact: {
    eyebrow: "Contact",
    heading: "Let us talk about your business.",
    body: "A question about Diwan, help installing it, or a custom project in mind: write to us in your own words. We usually reply within one business day. For a custom project, the first visit is free.",
    whatsapp: "WhatsApp",
    form: {
      name: "Name",
      namePlaceholder: "Your full name",
      contact: "Email or WhatsApp number",
      contactPlaceholder: "you@company.com or +222 …",
      message: "Message",
      optional: "optional",
      messagePlaceholder: "For example: we write every sale in a notebook and count the till by hand every night.",
      hint: "Your name and a way to reach you is enough. Add a message only if you want to.",
      submit: "Send message",
      sending: "Sending…",
      errorSend: "That didn't send. Please try again, or reach us directly by email or WhatsApp.",
      successTitle: "Message received.",
      successBody: "Thank you. We usually reply within one business day. If it's urgent, message us on WhatsApp.",
      sendAnother: "Send another message",
      errorName: "Please enter your name.",
      errorContactEmpty: "Add an email or a WhatsApp number so we can reach you.",
      errorContactInvalid: "That doesn't look like an email or a phone number. Please check it.",
    },
  },

  footer: {
    tagline: "Management software for Mauritanian businesses: Diwan for shops, Mizan for accounting, and custom work when your business is outside the usual.",
    product: "Product",
    company: "Company",
    connect: "Connect",
    brand: "OUAQT",
    rights: "All rights reserved.",
    terms: "Licence and terms",
    privacy: "Privacy policy",
  },

  notFound: {
    heading: "We couldn't find that page.",
    body: "It may have moved. Head back to the home page, or tell us what you were looking for.",
    cta: "Back to home",
  },

  /*
   * Project case studies. Keyed by slug so lib/data/projects.ts keeps only the
   * structural fields (slug, category, year, cover image).
   */
  projects: {
    "gmm-mining": {
      metaTitle: "GMM: daily reconciliation from 4 hours to 25 minutes",
      metaDescription: "Block tracking in three languages that brought the daily reconciliation down from four hours to twenty five minutes, on the mine site.",
      title: "GMM Bloc Tracking & Reconciliation",
      summary: "Bloc tracking in three languages that cut daily reconciliation from four hours to twenty-five minutes.",
      description: "Every day, GMM spent four hours reconciling bloc movements by hand. We replaced that with a system built around how the field crews already work, in the three languages they use.",
      client: "GMM · Mining",
      problem: "Reconciling the day's bloc movements took four hours, by hand, across paper logs and spreadsheets. Crews wrote in French, Arabic or English depending on who was on shift, so nothing matched cleanly at the end of the day.",
      solution: "A tracking and reconciliation system built around the crews' real routine. It works in all three languages from day one, because that is how the teams already record their data. We brought years of old records in, so the team started with its full history instead of an empty system.",
      tags: [
        "Reconciliation",
        "French, Arabic, English",
        "Old records brought in",
      ],
      tools: [
        "Organised around GMM's own bloc records",
        "Years of history brought in",
        "Screens in French, Arabic and English",
        "Set up for GMM alone",
      ],
      results: [
        "Daily reconciliation cut from 4 hours to 25 minutes",
        "90% less time spent reconciling, confirmed by GMM",
        "Mixed crews use it in French, Arabic and English",
      ],
    },
    "pharmacy-pos": {
      metaTitle: "Pharmacy software: registers that fill themselves",
      metaDescription: "A pharmacy till that fills the medicine registers instead of the staff. The same software can now be built online, in a minute.",
      title: "Pharmacy Till & Medicine Records",
      summary: "A pharmacy till that fills in medicine records by itself, so staff stop retyping them.",
      description: "Keeping medicine records meant hours of the same typing every day. Now the system fills them in from the pharmacy's own history, and staff only deal with the unusual cases.",
      client: "Independent pharmacy",
      problem: "Staff spent hours every day typing medicine records by hand, entering the same product details again and again. Each entry was one more chance to put a wrong number into a record that has to be right.",
      solution: "A till that fills in medicine records from past entries. The software handles the repetition, and staff handle the exceptions and the decisions, the part that really needs a person.",
      tags: [
        "Till",
        "Records filled in automatically",
        "Stock",
      ],
      tools: [
        "Organised around the pharmacy's own records",
        "Years of history brought in",
        "Records filled in from past entries",
        "Set up for this pharmacy alone",
      ],
      results: [
        "Two to three hours of typing saved every day, more than 60 hours a month",
        "More than 90% fewer entry errors",
        "Medicine records filled in from the pharmacy's own history",
      ],
    },
    "hotel-operations": {
      metaTitle: "Hotel billing with taxes and commissions worked out",
      metaDescription: "Hotel billing where the software works out the taxes and commissions on every invoice, instead of someone redoing them by hand.",
      title: "Hotel Billing & Operations",
      summary: "Hotel billing where the software works out taxes and commissions on every bill.",
      description: "Working out taxes and commissions by hand kept causing billing mistakes. The system applies the hotel's own rules, the same way, on every bill.",
      client: "Hotel · Hospitality",
      problem: "Taxes and commissions across several services were calculated by hand. Fiddly, repetitive sums on every line of every bill, and a regular source of mistakes.",
      solution: "A billing and operations system that follows the hotel's actual tax and commission rules, so every service line is calculated the same way, whoever is on the front desk.",
      tags: [
        "Billing",
        "Taxes & commissions",
        "Daily operations",
      ],
      tools: [
        "Organised around the hotel's own records",
        "Billing that follows the hotel's rules",
        "Years of history brought in",
        "Set up for this hotel alone",
      ],
      results: [
        "More than 90% fewer billing errors",
        "About two hours of calculation a day taken off the front desk, roughly 50 hours a month",
        "Taxes and commissions applied the same way on every line",
      ],
    },
    "transport-manifests": {
      metaTitle: "Transport manifests prepared for you",
      metaDescription: "Checkpoint manifests prepared from the trip's own data, instead of an hour of paperwork before every departure.",
      title: "Transport Manifests & Checkpoints",
      summary: "Checkpoint papers prepared from trip data, instead of an hour of paperwork before every departure.",
      description: "Each trip needed about an hour of paperwork before the vehicle could leave. Now the system prepares those documents from information the company already has.",
      client: "Transport operator",
      problem: "Every trip took around an hour of manual work to put the checkpoint manifests together. The papers must be correct before a vehicle can leave, and they were rebuilt by hand each time.",
      solution: "A system that prepares checkpoint manifests from the trip and cargo details already entered. Before departure, staff check the documents instead of writing them from scratch.",
      tags: [
        "Checkpoints",
        "Manifests",
        "Trips",
      ],
      tools: [
        "Organised around the company's trip records",
        "Manifests prepared automatically",
        "Years of history brought in",
        "Set up for this company alone",
      ],
      results: [
        "Departure paperwork cut from an hour a trip to a few minutes",
        "More than 90% fewer paperwork errors at checkpoints",
        "Manifests built from trip and cargo details already in the system",
      ],
    },
    "school-operations": {
      metaTitle: "SchoolOS: pupils, fees and attendance in one place",
      metaDescription: "One system for pupils, teachers, fees, attendance and the school shop, running without internet on the school's own computers.",
      title: "SchoolOS Student Records & Tuition",
      summary: "One system for students, teachers, fees, attendance and the school shop, working without internet on the school's own computers.",
      description: "A private school group kept enrolments, fees, attendance and shop sales in separate books and spreadsheets. SchoolOS brings it all together, on the computers the staff already use.",
      client: "Écoles Al-Baraka · Education",
      problem: "Student files, fees, attendance and the shop till were each kept somewhere different. Answering a simple question, like which families still owed fees, meant checking several books by hand. Attendance was only as up to date as the last person who copied it out.",
      solution: "One system for students, teachers, fees, attendance, finances and the shop till. It installs on the school's computers and keeps its data there, so it carries on working when the internet drops. On a campus where the connection can't be relied on, that matters.",
      tags: [
        "Student records",
        "Fees",
        "Attendance",
      ],
      tools: [
        "Installed on the school's own computers",
        "Data kept at the school",
        "Works without internet",
        "Set up for this school group alone",
      ],
      results: [
        "Two to three hours of admin saved every day, more than 60 hours a month",
        "More than 90% fewer errors in fees and attendance",
        "Runs without internet on the school's own computers",
      ],
    },
    "restaurant-pos": {
      metaTitle: "Restaurant, cafe and bakery till",
      metaDescription: "A till built for the real rhythm of the room, at the table and at the counter. Coming soon in Diwan by OUAQT.",
      title: "Restaurant & Café Till",
      summary: "A till built around how the room really runs, for table service and the bakery counter.",
      description: "Orders, the kitchen and the day's takings were tracked in three different places. The till brings them together and adapts to the pace of each site.",
      client: "Restaurant, café & bakery",
      problem: "Orders, the kitchen and the day's takings were kept apart. Paper tickets, a cash drawer, and a spreadsheet to reconcile at closing. Nothing matched until someone sat down and made it match.",
      solution: "A till made for this business, covering orders, the kitchen and the daily report, set up for each site. That includes the bakery counter, where the products and the pace are nothing like table service.",
      tags: [
        "Till",
        "Kitchen orders",
        "Daily reports",
      ],
      tools: [
        "Organised around the restaurant's own menu and sales",
        "Till screens for staff",
        "Daily sales report",
        "Set up for this business alone",
      ],
      results: [
        "Closing count cut from over an hour to a few minutes each night",
        "Takings match the till without checking by hand, more than 90% fewer errors",
        "Orders, kitchen and daily reports in one system",
      ],
    },
  },


  companyHome: {
    eyebrow: "Diwan · Mizan",
    heading: "Management software for Mauritanian businesses, from the corner shop to the large company.",
    body: "Our software runs on your own computers, even without internet, in French and Arabic, with the payment methods used here. Diwan for shops, Mizan for invoicing and accounting, and custom systems when your business is outside the usual.",
    primary: "Our products",
    secondary: "Talk to our team",
    facts: ["Free trial", "Phone or computer", "Works without internet", "Your data stays with you"],
    productsEyebrow: "Our products",
    productsHeading: "Software for each kind of business.",
    productsBody: "A shop needs a till and a stock. A company needs invoices and accounts. Each has its own software, made here and backed by the same team.",
    ctaHeading: "Let's talk about your business.",
    ctaBody: "Tell us how you work today. We will tell you which software fits, or what we can build for you.",
    ctaPrimary: "See our products",
    ctaWhatsapp: "Write on WhatsApp",
  },
  productsPage: {
    eyebrow: "Products",
    heading: "Two programs, one for each kind of business.",
    intro: "Diwan sets up the software of your trade in a few minutes. Mizan keeps the books of a company, from the quote to the balance sheet. Both run on your own computers, even without internet.",
    diwan: {
      tagline: "For shops and small businesses",
      body: "Pharmacy, restaurant, bakery, shop, hotel, transport or stock. Choose your trade and download your software. The first time it opens, you create your account and your shop inside it, with its name and logo.",
      discover: "Discover Diwan",
      download: "Download Diwan",
    },
    mizan: {
      tagline: "For companies: management and accounting",
      body: "Quotes, delivery notes, invoices, purchases, stock, cash and bank, with the accounting entries written for you. Simple to use every day, with Bankily, Masrvi and the other payment apps already in it.",
      discover: "Discover Mizan",
      download: "Download Mizan",
    },
  },

  mizanPage: {
    chip: "Accounting entries written for you",
    eyebrow: "Mizan by OUAQT",
    heading: "Management and accounting for companies, simple enough for every day.",
    intro: "Mizan keeps the everyday work of a company in one program: what you sell, what you buy, your stock, your cash and your books. Your accountant finds the documents and reports he already knows. Everything stays on your computer.",
    download: "Download Mizan",
    demo: "Try the demo",
    reassurance: ["Windows and Mac", "Works without internet", "Your data stays with you", "French, Arabic and English"],
    impact: [
      { value: "One program", label: "Sales, purchases, stock, cash and accounting" },
      { value: "No internet", label: "Everything runs on your computer" },
      { value: "At home", label: "Your figures never leave your computer" },
      { value: "Two modes", label: "Gestion for the owner, Comptable for the accountant" },
      { value: "Local payments", label: "Bankily, Masrvi, Sedad and the others" },
    ],
    startEyebrow: "Getting started",
    startHeading: "Ready to invoice the same day.",
    startSteps: [
      { title: "Download Mizan", body: "Install it on your Windows or Mac computer. It does not need internet to work." },
      { title: "Create your company", body: "Its name, country, currency and VAT. The chart of accounts sets itself up: Mauritanian or SYSCOHADA." },
      { title: "Make your first invoice", body: "Add a client and your items, then invoice. The accounting entry and the stock follow on their own." },
    ],
    demoEyebrow: "Live demo",
    demoHeading: "Try it here. It's the real software.",
    demoBody: "Open a quote, turn it into an invoice, take payment by Bankily, then look at the trial balance. What you see here is Mizan, with a sample company.",
    demoNote: "Sample data, so you can try it without risk.",
    faqEyebrow: "Questions",
    faqHeading: "What people ask us about Mizan.",
    faq: [
      { q: "Does Mizan need internet?", a: "No. Mizan runs entirely on your computer. Internet is only used to download and activate it." },
      { q: "Which computers does it run on?", a: "Windows and Mac. The same software, with the same screens." },
      { q: "Can my accountant work in it?", a: "Yes. Comptable mode opens the journals, general ledger, trial balance, balance sheet and income statement, fed by everything the company records." },
      { q: "Can I run several companies?", a: "Yes. One computer can keep several companies, each with its own books." },
      { q: "Can I bring in my clients and items?", a: "Yes, from an Excel file. You can also export your lists and reports to Excel." },
      { q: "Where is my data kept?", a: "On your computer and nowhere else. Mizan makes a backup copy you can keep on a USB stick." },
    ],
    faqPrice: { q: "How much does Mizan cost?", a: "A {trial} free trial, then {monthly} a month, with no activation fee. One price for the whole company." },
    ctaHeading: "Your accounts, simple at last.",
    ctaBody: "Download Mizan, or write to us and we will show you how it fits your company.",
    ctaWhatsapp: "Write on WhatsApp",
    featuresHeading: "What Mizan does",
    features: [
      { title: "Sales and purchases", body: "Quote, order, delivery note, invoice and credit note, each one turned into the next with one click. The same chain on the supplier side." },
      { title: "Clients and suppliers", body: "Payment terms, credit limits, balances, overdue invoices and statements, with a reminder sent on WhatsApp." },
      { title: "Stock", body: "Goods and services, prices and VAT, minimum stock, movements and inventory. Delivery notes and receipts move the stock for you." },
      { title: "Cash, bank and payment apps", body: "Cash, bank and each payment app as its own account: Bankily, Masrvi, Sedad and the others. One payment can settle several invoices." },
      { title: "Accounting", body: "Journals, general ledger, trial balance, simplified balance sheet and income statement. Every invoice writes its entry, and an entry is never edited, only reversed." },
      { title: "Made for here", body: "MRU, the Mauritanian chart of accounts and SYSCOHADA for Senegal and Mali. French, Arabic and English, Excel import and export." },
    ],
    modesHeading: "Two ways in",
    modes: [
      { title: "Gestion mode", body: "For the owner and his staff. Invoices, payments and stock, without a single debit or credit on the screen." },
      { title: "Comptable mode", body: "For the accountant. The journals, the ledgers and the balance, fed by everything the company records." },
    ],
    priceHeading: "Price",
    activation: "Free trial",
    monthly: "Per month",
    priceNote: "One price for the whole company, whatever its size, and no activation fee. After the free trial, the subscription is paid by the month, or for two, three, six months or a year.",
    priceSoon: "The price will be announced very soon.",
    downloadHeading: "Download Mizan",
    windows: "Download for Windows",
    mac: "Download for Mac",
    macApple: "Mac with Apple chip",
    macIntel: "Intel Mac",
    macAppleHint: "M1, M2, M3, M4, since late 2020",
    macIntelHint: "Macs from before 2020",
    windowsHint: "Windows 10 and 11, 64-bit",
    forThisComputer: "For this computer",
    otherVersions: "Other versions",
    onPhone: "Mizan installs on a computer. Open this page on the company's computer, or pick that computer's version below.",
    unsignedNote: "On first launch, Windows or macOS may show a warning: choose \"Run anyway\" on Windows, or \"Open Anyway\" in System Settings › Privacy & Security on a Mac.",
    soon: "The Mizan download opens very soon. Write to us on WhatsApp and we will send it to you as soon as it is out.",
    stepsHeading: "How to start",
    steps: [
      "Download Mizan for your computer and install it.",
      "On first launch, create your account in Mizan: the company's name, your phone and a password. The free trial starts.",
      "When the trial ends, Mizan shows you how to pay by Bankily or another app, and opens again as soon as the payment is confirmed.",
    ],
    activate: "Activate Mizan on WhatsApp",
    askUs: "A question? Write to us on WhatsApp",
    accountHeading: "Try Mizan for free",
    startIntro: "Create your company's account, then download Mizan. It opens by itself on your computer and the free trial starts.",
    companyName: "Company name",
    phone: "Phone number",
    password: "Password (at least 8 characters)",
    acceptTerms: "I accept the",
    termsLink: "terms of use",
    start: "Create my account and download",
    haveAccount: "I already have a Mizan account",
    signIn: "Sign in",
    newAccount: "Create a new account",
    errorPhone: "That phone number is not valid.",
    errorPassword: "The password needs at least 8 characters.",
    errorName: "Write your company's name.",
    errorTerms: "Accept the terms of use to continue.",
    errorTaken: "This number already has a Mizan account. Choose \"I already have a Mizan account\".",
    errorSignIn: "Wrong number or password.",
    errorGeneric: "Something went wrong. Try again, or write to us on WhatsApp.",
    readyHeading: "Your Mizan is ready",
    readyIntro: "Download it on the company's computer. On first launch it opens with your company's name, with nothing to type.",
    serialLabel: "Your serial number",
    serialNote: "Keep it: it is used on another computer, to reinstall and to pay.",
    trialNote: "The free trial lasts {days} days from the first launch. At the end, Mizan offers the subscription to carry on: everything you entered stays there.",
    whatsappMessage: "Hello, I would like to activate Mizan.",
  },
};

/*
 * No `as const` above on purpose. With it, every string would become a literal
 * type ("Home" rather than string) and no translation could ever satisfy it.
 * Widened this way, the key shape is still enforced, so fr.ts and ar.ts fail
 * typecheck on a missing or misspelled key.
 */
export type Dictionary = typeof en;
