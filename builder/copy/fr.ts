/*
 * Builder copy. French is the reference: it is written first, and the other
 * languages follow from its meaning.
 *
 * Kept apart from the marketing dictionaries in lib/i18n so the builder can
 * grow to hundreds of strings without weighing those files down.
 */
export const fr = {
  nav: "Télécharger Diwan",

  /* The page's title and description, for a search engine and a shared link. The page itself opens on the first step. */
  landing: {
    title: "Téléchargez Diwan pour votre commerce",
    intro:
      "Choisissez votre commerce et téléchargez son logiciel. Vous créez votre compte dans le logiciel, au premier lancement.",
  },

  shell: {
    stepOf: "Étape {current} sur {total}",
    back: "Retour",
    next: "Continuer",
    /* The press that ends the first step: the same words as the site's own button. */
    finish: "Créer mon logiciel",
    reassure: "Une minute suffit. Pas besoin de compte.",
    preview: "Voir mon logiciel",
    previewTitle: "Votre logiciel",
    previewEmpty:
      "Votre reçu et votre écran de vente apparaîtront ici dès que vous aurez répondu.",
    close: "Fermer",
    help: "Aide sur WhatsApp",
    helpMessage: "Bonjour, j'ai besoin d'aide à l'étape {step} ({name}).",
    saved: "C'est enregistré",
    offline:
      "Hors connexion. Ce que vous écrivez sera envoyé dès le retour du réseau.",
  },

  steps: {
    business: "Votre commerce",
    serial: "Votre logiciel",
  },

  /* Where Continue was, once the last step has the serial: the end of the journey. */
  thanks: {
    title: "Merci d'avoir choisi OUAQT",
    body: "Ouvrez votre logiciel sur votre téléphone, ou installez-le sur votre ordinateur. Bon travail !",
    bodyNoShop: "Ouvrez votre logiciel sur votre téléphone, ou installez-le sur votre ordinateur. Bon travail !",
    bodyPhoneOnly: "Ouvrez votre logiciel sur votre téléphone. La version pour ordinateur arrive bientôt.",
    names: {
      pharmacy: "OUAQT Pharmacie",
      bakery: "OUAQT Boulangerie",
      restaurant: "OUAQT Restaurant",
      warehouse: "OUAQT Dépôt",
      shop: "OUAQT Boutique",
      hotel: "OUAQT Hôtel",
      transport: "OUAQT Transport",
      wash: "OUAQT Lavage",
      general: "OUAQT",
    },
  },

  packs: {
    heading: "Quel est votre commerce ?",
    required: "Choisissez votre commerce pour continuer.",
    change: "Changer",
    pharmacy: "Pharmacie",
    bakery: "Boulangerie",
    restaurant: "Restaurant ou café",
    warehouse: "Dépôt",
    shop: "Boutique ou épicerie",
    hotel: "Hôtel ou auberge",
    transport: "Transport",
    wash: "Lavage (voitures, meubles, tapis)",
    general: "Autre activité",
    soon: "Bientôt disponible",
    other: "Mon commerce n'est pas dans la liste",
  },

  lead: {
    heading: "Dites-nous ce que vous faites",
    business: "Votre activité",
    businessHelp: "Par exemple : quincaillerie, salon de coiffure, atelier.",
    phone: "Votre numéro de téléphone",
    submit: "Envoyer",
    thanks: "Merci. Nous vous prévenons dès que votre activité est prête.",
    soonHeading: "{trade} : bientôt disponible",
    soonIntro: "Ce logiciel n'est pas encore ouvert. Laissez votre numéro, nous vous prévenons dès qu'il est prêt.",
    error: "Votre message n'est pas parti. Réessayez, ou écrivez-nous sur WhatsApp.",
  },


  name: {
    heading: "Comment s'appelle votre commerce ?",
    intro: "Ce que vous écrivez ici s'affiche sur vos reçus. Seul le nom est obligatoire.",
    latin: "Nom du commerce",
    arabic: "Nom en arabe",
    required: "Écrivez le nom de votre commerce pour continuer.",
  },

  receiptDetails: {
    phone: "Téléphone",
    address: "Adresse",
  },

  logo: {
    heading: "Logo",
    help: "Prenez-le en photo ou choisissez une image.",
    choose: "Choisir une image",
    replace: "Changer l'image",
    remove: "Enlever le logo",
    working: "Préparation de votre logo",
    colour: "À l'écran",
    mono: "Sur le reçu",
    errorType: "Choisissez une image PNG, JPG ou SVG.",
    errorUnreadable: "Cette image n'a pas pu être lue. Essayez-en une autre.",
    errorTooBig: "Cette image est trop lourde même après préparation. Essayez-en une autre.",
  },

  preview: {
    live: "En direct",
    expand: "Agrandir",
    shrink: "Réduire",
    hint: "C'est votre vrai logiciel : essayez les boutons. Les produits et les chiffres sont des exemples.",
    updated: "Mis à jour : {section}",
    rotate: "Tournez votre téléphone pour voir l'écran en grand.",
    actualSize: "Taille réelle",
    fitSize: "Tout voir",
    loading: "Ouverture de votre logiciel",
  },

  save: {
    saving: "Enregistrement",
    saved: "Enregistré",
    failed: "Pas encore enregistré. Nous réessayons.",
    unavailable: "Ce que vous écrivez reste sur cet appareil pour le moment.",
  },




  account: {
    heading: "Créez votre compte",
    intro: "Pour retrouver votre logiciel depuis n'importe quel téléphone.",
    phone: "Votre numéro de téléphone",
    password: "Votre mot de passe",
    passwordHelp: "Au moins huit caractères.",
    terms: "J'accepte les conditions d'utilisation",
    termsLink: "Lire les conditions",
    create: "Créer mon compte",
    creating: "Un instant",
    errorPhone: "Écrivez un numéro de téléphone valide.",
    errorPassword: "Votre mot de passe doit faire au moins huit caractères.",
    errorTerms: "Acceptez les conditions pour continuer.",
    errorTaken: "Ce numéro a déjà un compte.",
    errorGeneric: "Votre compte n'a pas pu être créé. Réessayez, ou écrivez-nous sur WhatsApp.",
  },

  serial: {
    heading: "Votre numéro de série",
    intro: "Gardez-le : il ouvre votre logiciel sur chacun de vos appareils.",
    copy: "Copier",
    copied: "Copié",
    share: "Partager sur WhatsApp",
    shareMessage: "Mon numéro de série : {serial}. Téléchargement : {url}",
    windows: "Télécharger pour Windows",
    mac: "Télécharger pour Mac",
    macApple: "Télécharger pour Mac à puce Apple",
    macIntel: "Télécharger pour Mac à puce Intel",
    otherMacApple: "Votre Mac a une puce Apple (M1 ou plus récent) ? Télécharger cette version",
    otherMacIntel: "Votre Mac a une puce Intel ? Télécharger cette version",
    soon: "La version Windows et Mac de ce logiciel arrive bientôt. Vous pouvez déjà l'utiliser sur votre téléphone.",
    onPhone: "Pour l'installer aussi sur un ordinateur, ouvrez {site} sur cet ordinateur, choisissez « {have} » et tapez ou collez ce numéro.",
    tutorialWindows: "Voir la vidéo d'installation sur Windows",
    tutorialMac: "Voir la vidéo d'installation sur Mac",

    /* On the shop PC itself: install, then open, and never type the serial. */
    pcHeading: "Votre logiciel est prêt",
    pcIntro: "Téléchargez-le, installez-le, ouvrez-le : il s'ouvre directement sur votre commerce. Rien à taper.",
    downloadInstall: "Télécharger et installer",
    alsoMac: "C'est pour un Mac ? Télécharger pour Mac",
    alsoWindows: "C'est pour un ordinateur Windows ? Télécharger pour Windows",
    termsNote: "En téléchargeant le logiciel, vous acceptez ses {terms}.",
    termsLink: "conditions d'utilisation",
    keepNumber: "Votre numéro de série. Gardez-le : il ouvre votre logiciel sur un autre appareil ou après une réinstallation.",
    windowsWarning:
      "Windows peut afficher « Windows a protégé votre ordinateur ». Cliquez sur « Informations complémentaires », puis sur « Exécuter quand même ».",
    macWarning:
      "Ouvrez le fichier, glissez OUAQT dans Applications, puis faites un clic droit sur OUAQT et choisissez « Ouvrir ».",
    macWarningStill:
      "Si le Mac refuse encore de l'ouvrir : ouvrez Réglages Système, puis Confidentialité et sécurité, et cliquez sur « Ouvrir quand même ».",
    onMac: "Sur Mac",
    onWindows: "Sur Windows",
    alreadyInstalled:
      "OUAQT est déjà sur cet ordinateur ? Inutile de l'installer une deuxième fois : cliquez sur Télécharger, puis ouvrez OUAQT. Il vous propose d'ouvrir ce commerce.",
  },

  install: {
    downloadWindows: "Télécharger pour Windows",
    downloadMac: "Télécharger pour Mac",
    guideWindows: "Installer sur Windows",
    guideMac: "Installer sur Mac",
    guideIntro: "Quelques minutes. Windows et le Mac préviennent pour tout logiciel qu'ils ne connaissent pas encore : c'est normal, voici quoi faire.",
    once: "Ces avertissements n'apparaissent qu'à la première installation.",
    winStep1Title: "Ouvrez le fichier téléchargé",
    winStep1: "Il s'appelle OUAQT-windows-setup.exe. Vous le trouvez dans vos Téléchargements.",
    winStep2Title: "Écran bleu : « Informations complémentaires »",
    winStep2: "Windows affiche « Windows a protégé votre ordinateur ». Cliquez sur « Informations complémentaires ».",
    winStep3Title: "Puis « Exécuter quand même »",
    winStep3: "Le bouton apparaît en bas. L'installation se fait ensuite toute seule.",
    winStep4Title: "Ouvrez OUAQT",
    winStep4: "L'icône de votre logiciel apparaît sur le bureau. Double-cliquez dessus.",
    macStep1Title: "Ouvrez le fichier téléchargé",
    macStep1: "Double-cliquez sur le fichier OUAQT dans vos Téléchargements.",
    macStep2Title: "Glissez OUAQT dans Applications",
    macStep2: "Une fenêtre s'ouvre : faites glisser l'icône OUAQT sur le dossier Applications.",
    macStep3Title: "Ouvrez OUAQT une première fois",
    macStep3: "Dans Applications, double-cliquez sur OUAQT. Le Mac affiche un avertissement : cliquez sur « Terminé ».",
    macStep4Title: "Confidentialité et sécurité : « Ouvrir quand même »",
    macStep4: "Ouvrez Réglages Système (menu Pomme), puis Confidentialité et sécurité. En bas, à côté de « OUAQT a été bloqué », cliquez sur « Ouvrir quand même ».",
    macStep5Title: "Confirmez une seule fois",
    macStep5: "Le Mac demande votre mot de passe, puis cliquez sur « Ouvrir ». Ensuite, OUAQT s'ouvre normalement, à chaque fois.",
    lastTitle: "Votre logiciel s'ouvre",
    last: "Il s'ouvre directement sur votre commerce, prêt à vendre, et votre essai gratuit commence. Rien à taper.",
    artDownloads: "Téléchargements",
    artWinTitle: "Windows a protégé votre ordinateur",
    artWinBody: "Microsoft Defender SmartScreen a empêché le démarrage d'une application non reconnue.",
    artMoreInfo: "Informations complémentaires",
    artApp: "Application",
    artRunAnyway: "Exécuter quand même",
    artDontRun: "Ne pas exécuter",
    artApplications: "Applications",
    artMacTitle: "« OUAQT » n'a pas été ouvert",
    artMacBody: "Apple n'a pas pu confirmer que « OUAQT » ne contient pas de logiciel malveillant.",
    artTrash: "Placer dans la corbeille",
    artDone: "Terminé",
    artPrivacy: "Confidentialité et sécurité",
    artGeneral: "Général",
    artBlocked: "« OUAQT » a été bloqué pour protéger votre Mac.",
    artOpenAnyway: "Ouvrir quand même",
    artOpen: "Ouvrir",
    artPassword: "Mot de passe",
    artReady: "Prêt à vendre",
    artTrial: "Essai gratuit en cours",
  },

  /* The software on the owner's phone, from his account. See the desktop repository's docs/PHONE.md. */
  phoneApp: {
    heading: "Sur votre téléphone",
    intro: "Votre logiciel marche aussi sur un téléphone Android ou un iPhone, sans rien télécharger depuis un store. Il faut internet une seule fois, pour l'ouvrir. Ensuite il marche sans.",
    /* On a phone, where opening it is the page's main action. */
    leadIntro: "Il s'ouvre sur votre commerce, sans rien télécharger depuis un store. Il faut internet une seule fois, pour l'ouvrir. Ensuite il marche sans.",
    open: "Ouvrir sur ce téléphone",
    scan: "Scannez ce code avec l'appareil photo de votre téléphone. Votre commerce s'ouvre sans numéro à taper ; sur iPhone, après l'avoir ajouté à l'écran d'accueil.",
    iphone: "Sur iPhone : dans Safari, touchez le bouton Partager, puis « Sur l'écran d'accueil ». Le logiciel s'ouvre ensuite depuis son icône, et jamais dans Safari.",
    android: "Sur Android : dans Chrome, touchez « Installer » ou le menu ⋮, puis « Ajouter à l'écran d'accueil ».",
    note: "Chaque téléphone et chaque ordinateur compte pour un appareil. Ce qui est saisi sur l'un apparaît sur l'autre dès qu'ils ont internet. Chacun garde sa propre caisse.",
  },
  myAccount: {
    title: "Mon compte",
    signInHeading: "Ouvrir mon compte",
    signIn: "Ouvrir mon compte",
    signOut: "Fermer la session",
    signInError: "Numéro ou mot de passe incorrect.",
    mySoftware: "Mon logiciel",
    mySubscription: "Mon abonnement",
    myDevices: "Mes appareils",
    myRequests: "Mes demandes",
    edit: "Modifier mon logiciel",
    noBusiness: "Vous n'avez pas encore créé votre logiciel.",
    start: "Créer mon logiciel",
    soon: "Cette partie arrive bientôt. Écrivez-nous sur WhatsApp si vous avez besoin de quelque chose.",
    noRequests: "Aucune demande pour l'instant.",
  },

  licence: {
    notStarted: "Votre essai commencera à la première ouverture du logiciel, sur un ordinateur ou sur un téléphone.",
    trial: {
      one: "Essai gratuit, {count} jour restant.",
      other: "Essai gratuit, {count} jours restants.",
    },
    trialOver: "Votre essai est terminé. Le logiciel est en lecture seule jusqu'au paiement : tout ce que vous avez enregistré reste visible sur votre appareil, mais aucune vente ne peut être saisie. Dès le paiement, il se rouvre tout seul.",
    active: "Licence active jusqu'au {date}.",
    renewalDue: {
      one: "Votre licence a pris fin. Il vous reste {count} jour avant que le logiciel passe en lecture seule.",
      other: "Votre licence a pris fin. Il vous reste {count} jours avant que le logiciel passe en lecture seule.",
    },
    expired: "Votre licence a pris fin. Le logiciel garde tout ce que vous avez enregistré, mais n'accepte plus de nouvelles ventes. Dès le paiement, tout se rouvre.",
    suspended: "Votre licence est suspendue. Écrivez-nous sur WhatsApp.",
    pending: "Paiement reçu, en cours de vérification. Dès qu'il est confirmé, votre logiciel fonctionne normalement, sans rien faire de votre côté.",
    rejected: "Votre dernier paiement n'a pas pu être validé.",
  },

  pay: {
    heading: "Payer ma licence",
    amount: "Montant à payer",
    perMonth: "soit {amount} par mois",
    duration: "Payer pour",
    /* Each length he may pay for, by its plan (see LICENCE_LENGTHS). */
    lengths: {
      annual: "1 an",
      semiannual: "6 mois",
      quarterly: "3 mois",
      bimonthly: "2 mois",
      monthly: "1 mois",
    },
    wasPrice: "Tarif habituel",
    chooseApp: "Avec quelle application payez-vous ?",
    number: "Numéro {app} d'OUAQT",
    copyNumber: "Copier le numéro",
    copied: "Copié",
    step1: "Envoyez le montant depuis {app} au numéro ci-dessus.",
    step2: "Envoyez ici la capture d'écran de la confirmation.",
    screenshot: "La capture d'écran",
    choose: "Choisir la capture",
    replace: "Changer la capture",
    screenshotAlt: "La capture choisie",
    send: "Envoyer mon paiement",
    checking: "Vérification du paiement",
    checkingNote: "Nous vérifions votre capture. Cela prend quelques secondes.",
    successTitle: "Paiement réussi. Merci.",
    receivedTitle: "Paiement reçu",
    receivedBody: "Nous le vérifions, en général dans la journée. Dès qu'il est confirmé, votre logiciel fonctionne normalement, sans rien faire de votre côté.",
    problemTitle: "Le paiement n'a pas abouti",
    problemHelp: "Envoyez une nouvelle capture, ou écrivez-nous sur WhatsApp.",
    soonPrice: "Tarif bientôt disponible.",
    noNumber: "Le paiement par application sera bientôt disponible. Écrivez-nous sur WhatsApp en attendant.",
    errorImage: "Choisissez l'image de la confirmation.",
    errorSend: "L'envoi n'a pas marché. Réessayez, ou écrivez-nous sur WhatsApp.",
    failReferenceUsed: "Ce numéro de transaction nous a déjà été envoyé.",
    failImageUsed: "Cette capture nous a déjà été envoyée.",
    failNotReceipt: "Cette image ne ressemble pas à la confirmation d'un transfert. Choisissez la capture de la confirmation.",
    failAmount: "Le montant sur la capture est {found} MRU. Le montant attendu pour cette formule est {expected} MRU.",
    failAmountUnread: "Le montant n'apparaît pas sur la capture. Il doit être de {expected} MRU.",
    failRecipient: "Le paiement n'est pas allé au numéro d'OUAQT ({expected}).",
    failRecipientUnread: "Le numéro du destinataire n'apparaît pas sur la capture. Il doit être {expected}.",
    failDate: "La capture date du {found}, pas d'aujourd'hui. Envoyez la capture d'un paiement fait aujourd'hui.",
    failDateUnread: "La date n'apparaît pas sur la capture.",
    confirmedNow: "Votre licence est active. Votre logiciel se rouvre tout seul dans une minute, s'il est ouvert et relié à internet.",
    readTitle: "Lu sur votre capture",
    readAmount: "Montant",
    readDate: "Date",
    readReference: "Transaction",
    /* The page the software's code opens: the screenshot first, nothing to choose (2026-10-03). */
    uploadHeading: "Envoyez la capture d'écran de votre paiement",
    uploadIntro: "Choisissez la capture de la confirmation. Nous la vérifions tout de suite : le montant dit pour combien de temps vous avez payé.",
    notPaidTitle: "Pas encore payé ?",
    otherApps: "toute autre application",
    appsLogos: "Applications depuis lesquelles payer",
    notPaidBody: "Envoyez {amounts} au {number} depuis {apps}. Puis faites une capture d'écran de la confirmation et envoyez-la ici.",
    planAmount: "{amount} pour {plan}",
    failAmountEither: "Le montant sur la capture est {found} MRU. Il doit être exactement {expected} MRU.",
    successFor: "Votre paiement pour {plan} est réussi. Merci !",
    activeUntil: "Votre licence est active jusqu'au {date}.",
    reopensSoon: "Votre logiciel se rouvre tout seul dans une minute, s'il est ouvert et relié à internet.",
    refundTitle: "Vous avez envoyé {extra} de trop",
    refundBody: "Vous avez envoyé {sent} ; le prix pour {plan} est de {price}. Votre paiement est validé. Écrivez-nous sur WhatsApp ou depuis le site pour récupérer les {extra} restants.",
    refundMessage: "Bonjour, j'ai payé {sent} pour {plan} (numéro de série {serial}, transaction {reference}). Merci de me rembourser les {extra} en trop.",
    refundWhatsapp: "Demander le remboursement sur WhatsApp",
    refundContact: "Page contact",
    failAmountTooLow: "Le montant sur la capture est {found} MRU, moins que le prix le plus bas ({expected} MRU). Écrivez-nous sur WhatsApp pour récupérer ce montant.",
  },

  devices: {
    none: "Aucun appareil pour l'instant. Le vôtre apparaît ici dès que vous ouvrez le logiciel.",
    main: "Appareil principal",
    secondary: "Deuxième appareil",
    lastSeen: "Vu le {date}",
    added: "Ajouté le {when}",
    version: "version {version}",
    kinds: { windows: "Ordinateur Windows", mac: "Mac", phone: "Téléphone" },
    release: "Cet appareil ne fonctionne plus",
    confirm: "Libérer cet appareil ? Vous pourrez ouvrir le logiciel sur un autre.",
    cancel: "Non, garder",
    releasing: "Un instant",
    released: "Libéré. Vous pouvez ouvrir le logiciel sur un autre appareil.",
    tooMany: "Vous avez déjà libéré tous les appareils permis cette année. Écrivez-nous sur WhatsApp et nous le ferons pour vous.",
    failed: "Pas libéré. Réessayez, ou écrivez-nous sur WhatsApp.",
  },

  /*
   * The owner's one number, his numéro de série: given on the phone when the
   * first step ends, typed on the shop computer to download the software, and
   * typed into the software to activate it.
   */
  code: {
    have: "J'ai déjà mon numéro de série",
    label: "Votre numéro de série",
    placeholder: "XXXXXXXX",
    open: "Continuer",
    opening: "Un instant…",
    unknown: "Numéro introuvable. Vérifiez les caractères, ou demandez un nouvel envoi.",
    expired: "Ce numéro a expiré. Vous pouvez recommencer la configuration, ou nous écrire sur WhatsApp.",
    restart: "Recommencer",
    contact: "Écrire sur WhatsApp",
    expiredMessage: "Bonjour, mon numéro de série a expiré : {code}",
    wait: "Trop d'essais. Réessayez dans {seconds} s.",
    failed: "Le numéro n'a pas pu être vérifié. Réessayez dans un moment.",
    lost: "Vous avez perdu votre numéro ?",
    lostIntro: "Tapez le numéro de téléphone donné pendant la configuration. Votre numéro de série vous sera renvoyé sur WhatsApp.",
    lostPhone: "Numéro de téléphone",
    lostSend: "Envoyer",
    lostDone: "C'est noté. Si ce téléphone a servi à une configuration, vous recevrez le numéro de série sur WhatsApp.",
    copy: "Copier",
    copied: "Copié",
    switched: "La page est passée en {language}, la langue de votre configuration.",
    switchBack: "Revenir en {language}",
    retry: "Réessayer",
    another: "Créer un autre logiciel",
    preparing: "Préparation de votre logiciel…",
    downloadFailed: "Le logiciel n'a pas pu être préparé. Réessayez, ou écrivez-nous sur WhatsApp.",
    downloadIntro: "Essai gratuit de {days} jours. Après l'essai, vous payez sur ce site avec ce même numéro.",
  },

  /* Paying with the numéro de série, for an owner who never made an account. */
  payBySerial: {
    title: "Payer mon abonnement",
    heading: "Payer mon abonnement",
    intro: "Tapez votre numéro de série, choisissez la durée et envoyez la capture de votre paiement : votre logiciel se rouvre de lui-même dès que le paiement est vérifié.",
    link: "Payer mon abonnement",
    where: "Il est dans votre logiciel : Réglages, tout en bas, sous « Licence ».",
    unknown: "Numéro introuvable. Vérifiez-le dans votre logiciel, Réglages, sous « Licence », ou écrivez-nous sur WhatsApp.",
  },

  /* His software on another device: a link he sends himself, with the number inside it, never shown (2026-11-17). */
  otherDevice: {
    heading: "Sur un autre appareil",
    body: "Envoyez-vous ce lien et ouvrez-le sur l'autre ordinateur ou téléphone : votre logiciel s'y ouvre, sans rien taper.",
    share: "Envoyer sur WhatsApp",
    copy: "Copier le lien",
    copied: "Lien copié",
    message: "Mon logiciel OUAQT : {url}",
  },

  link: {
    unknown: "Ce lien ne mène à aucun logiciel. Téléchargez le vôtre depuis la page Diwan, ou écrivez-nous sur WhatsApp.",
    expired: "Ce lien n'a pas servi depuis trente jours et a expiré. Créez à nouveau votre logiciel, ou écrivez-nous sur WhatsApp.",
  },

} as const;

/*
 * Each group is a flat set of strings, with two exceptions that the type
 * allows for: a list (the landing's steps) and a set of plural forms, which
 * is a map of Intl.PluralRules categories to sentences.
 */
export type BuilderCopy = {
  readonly [K in keyof typeof fr]: (typeof fr)[K] extends string
    ? string
    : {
        readonly [P in keyof (typeof fr)[K]]: (typeof fr)[K][P] extends string
          ? string
          : (typeof fr)[K][P] extends readonly string[]
            ? readonly string[]
            : Readonly<Record<string, string>>;
      };
};
