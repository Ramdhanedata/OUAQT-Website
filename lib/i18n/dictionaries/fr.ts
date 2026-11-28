import type { Dictionary } from "./en";

export const fr: Dictionary = {
  meta: {
    siteTitle: "Logiciels de gestion et de comptabilité en Mauritanie : Diwan et Mizan | OUAQT",
    siteDescription: "OUAQT conçoit les logiciels de gestion des entreprises mauritaniennes : Diwan pour les commerces, Mizan pour la gestion commerciale et la comptabilité, et des systèmes sur mesure. Hors ligne, en français et en arabe.",
    diwanTitle: "Logiciel de caisse et de gestion en Mauritanie | OUAQT",
    diwanDescription: "Logiciel de caisse et de gestion de stock pour commerces et PME en Mauritanie : pharmacie, boutique, restaurant, hôtel. Créé en ligne en 5 minutes, sans internet.",
    projectsTitle: "Logiciels sur mesure en Mauritanie : 122 systèmes en service | OUAQT",
    projectsDescription: "Mines, pharmacies, hôtels, transport, restaurants et écoles : les systèmes que nous avons construits sur mesure, et ce que chacun a changé.",
    aboutTitle: "À propos d'OUAQT : logiciels de gestion conçus à Nouakchott, Mauritanie",
    aboutDescription: "OUAQT conçoit des logiciels de gestion pour les entreprises en Mauritanie : Diwan, Mizan et des systèmes sur mesure qui marchent hors ligne. Mission, valeurs, fondateur.",
    contactTitle: "Contact : logiciel de gestion à Nouakchott | OUAQT",
    contactDescription: "Une question sur Diwan, une démonstration ou un projet sur mesure : écrivez-nous. Réponse en général sous un jour ouvré, par e-mail ou sur WhatsApp.",
    termsTitle: "Licence et conditions d'utilisation | OUAQT",
    termsDescription:
      "À qui appartient un logiciel OUAQT, ce que couvre votre licence et comment elle se renouvelle.",
    privacyTitle: "Politique de confidentialité | OUAQT",
    privacyDescription:
      "Ce qu'OUAQT fait des informations personnelles, sur ce site et dans les systèmes que nous construisons.",
    pricingTitle: "Prix du logiciel de gestion et de caisse en Mauritanie | OUAQT",
    pricingDescription:
      "Le prix du logiciel de caisse et de gestion OUAQT en ouguiyas (MRU) : au mois, au trimestre ou à l'année, après l'essai gratuit. Et les tarifs du sur mesure.",
    productsTitle: "Diwan et Mizan, les logiciels d'OUAQT | OUAQT",
    productsDescription: "Diwan installe le logiciel de caisse et de gestion de votre métier en quelques minutes. Mizan tient la comptabilité d'une entreprise, du devis au bilan. Les deux marchent sans internet.",
    mizanTitle: "Mizan, logiciel de gestion commerciale et de comptabilité en Mauritanie | OUAQT",
    mizanDescription: "Devis, factures, achats, stock, trésorerie et comptabilité dans un seul logiciel hors ligne. Simple à utiliser chaque jour, avec Bankily, Masrvi et le plan comptable mauritanien.",
    shareAlt: "OUAQT : le logiciel de gestion des PME, créé en quelques minutes avec Diwan.",
  },

  common: {
    brand: "OUAQT",
    founderName: "Elboumby Aumar Ramdhane",
    location: "Nouakchott, Mauritanie",
    headquarters: "Siège à Nouakchott, Mauritanie",
    linkedin: "LinkedIn",
    facebook: "Facebook",
    whatsapp: "WhatsApp",
    company: "Entreprise",
  },

  nav: {
    productsButton: "Nos produits",
    products: "Produits",
    mizan: "Mizan",
    builder: "Diwan",
    custom: "Sur mesure",
    projects: "Réalisations",
    pricing: "Tarifs",
    about: "À propos",
    contact: "Contact",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    language: "Langue",
    homeAria: "Accueil OUAQT",
  },

  proof: {
    body: "Les équipes de terrain de GMM rapprochaient les mouvements de blocs à la main, entre carnets papier et trois langues. Aujourd'hui, c'est le système qui s'en charge.",
    cta: "Voir comment nous avons fait",
    client: "GMM · Client minier",
    metric: "Rapprochement quotidien",
    before: "Avant",
    after: "Après",
    beforeValue: "4 heures",
    afterValue: "25 min",
    reduction: "90 % de réduction",
    reductionNote: "Sur le temps de rapprochement, chiffre confirmé par GMM.",
  },

  projectsPage: {
    eyebrow: "Réalisations sur mesure",
    heading: "122 systèmes construits sur mesure, utilisés chaque jour.",
    body: "Avant Diwan, il y a eu ces projets, et il y en a encore. Chacun commence par une visite : nous apprenons comment l'entreprise fonctionne, nous reprenons ses anciens registres, et nous installons le logiciel pour ce client seul. Mines, pharmacies, hôtels, transport, restaurants et écoles : en voici une sélection.",
    all: "Tous",
  },

  pricingPage: {
    /* The builder's own prices, read from settings, shown above the rest. */
    builderTrack: {
      eyebrow: "Diwan",
      heading: "Vous le créez vous-même, vous l'installez le jour même",
      intro:
        "Vous choisissez votre commerce, vous écrivez son nom, puis vous installez votre logiciel sur l'ordinateur de la boutique ou vous l'ouvrez sur votre téléphone. Personne ne se déplace, donc il n'y a pas de frais d'installation à payer : la licence seule suffit.",
      soon: "Tarif bientôt disponible",
      trial: "Essai gratuit de {days} jours avant de payer quoi que ce soit.",
      devices: "{devices} appareils compris, ordinateur ou téléphone : par exemple l'ordinateur de la boutique et votre téléphone. Chacun fonctionne sans internet, et ce qui est saisi sur l'un apparaît sur l'autre.",
      launchNote:
        "Tarif de lancement, réservé à nos {clients} premiers clients. Votre prix reste ensuite le même pendant {years} ans.",
      launchCondition:
        "Le tarif de lancement s'applique à nos {clients} premiers clients. Au-delà, c'est le tarif standard.",
      payment: "Paiement par Bankily, Masrvi, BimBank, SEDAD ou Click. Vous voyez le montant avant de payer.",
      cta: "Créer mon logiciel",
      pay: "Déjà votre logiciel ? Payer mon abonnement",
      monthly: "soit {amount} par mois",
      licence: {
        label: "Licence",
        note: "Payez pour un mois, deux mois, trois, six ou un an : choisissez la durée, le prix suit.",
        choose: "Pour combien de temps ?",
      },
      lengths: {
        annual: { label: "1 an", cadence: "Par an" },
        semiannual: { label: "6 mois", cadence: "Tous les 6 mois" },
        quarterly: { label: "3 mois", cadence: "Tous les 3 mois" },
        bimonthly: { label: "2 mois", cadence: "Tous les 2 mois" },
        monthly: { label: "1 mois", cadence: "Chaque mois" },
      },
      perpetual: { label: "Licence perpétuelle", cadence: "Payée une fois" },
      extraDevice: { label: "Appareil supplémentaire", cadence: "Par an" },
      setupVisit: {
        label: "Visite d'installation, si vous la voulez",
        cadence: "Payée une fois",
      },
    },
    customTrack: {
      eyebrow: "Projet sur mesure",
      heading: "Ou nous venons l'installer, et nous construisons ce qui manque",
      intro:
        "Pour les métiers que Diwan ne couvre pas encore, et pour les entreprises qui veulent que nous venions faire le travail sur place.",
    },
    eyebrow: "Tarifs",
    heading: "Le logiciel que vous créez vous-même, et celui que nous construisons.",
    intro:
      "Le premier se crée en ligne, en une minute, et s'installe le jour même. Le second est construit et installé par nous, chez vous. Dans les deux cas le logiciel tourne sur vos propres appareils et n'a pas besoin d'internet pour le travail de tous les jours.",
    freeVisit: "Avant tout engagement, notre première visite pour comprendre votre fonctionnement est gratuite.",
    scope:
      "Ces tarifs sont les mêmes pour tous les logiciels OUAQT prêts à installer.",
    launchScope:
      "Le tarif de lancement est réservé à nos {clients} premiers clients. Le montant barré est le tarif standard, celui que paieront tous les clients suivants.",
    standardLabel: "Tarif standard",
    launchLabel: "Tarif de lancement",
    installation: {
      label: "Installation, formation et reprise des données",
      cadence: "Payée une fois",
    },
    annual: {
      label: "Licence annuelle",
      cadence: "Par an",
      freeze:
        "Au tarif de lancement, ce montant ne bouge pas pendant {years} ans, et vous pouvez arrêter la licence chaque année.",
    },
    extraDevice: {
      label: "Poste supplémentaire au-delà des {devices} inclus",
      cadence: "Par an",
    },
    renewal:
      "La licence se renouvelle d'elle-même chaque année. Vous pouvez l'arrêter avant la date de renouvellement.",
    lateRenewal:
      "Si le renouvellement est payé en retard, la saisie de nouvelles données est suspendue jusqu'au paiement. La consultation et l'export de vos données ne sont jamais bloqués.",
    contact: "Nous contacter",
    whatsapp: "WhatsApp",
    products: "Ces tarifs valent pour {pharmacy}, {hotel}, {transport}, {restaurant}, les boulangeries, les stations de lavage, les ateliers et les dépôts.",
    productNames: {
      pharmacy: "les pharmacies",
      hotel: "les hôtels",
      transport: "le transport",
      restaurant: "les cafés et restaurants",
    },
    bespoke: {
      eyebrow: "Sur mesure",
      heading: "Un système construit pour votre seule entreprise",
      body: "Pour une mine, une grande société de transport ou tout travail qui dépasse le logiciel standard, nous construisons sur commande et chiffrons les jours de travail sur devis.",
      maintenance:
        "La maintenance annuelle représente {rate} de la valeur du développement et commence au {month}e mois.",
      cta: "Demander un devis",
    },
    perpetual: {
      eyebrow: "Licence perpétuelle",
      heading: "Pour ceux qui préfèrent ne pas payer chaque année",
      cadence: "Payée une fois, installation comprise",
      body: "Ce montant comprend les mises à jour, le catalogue produits, l'assistance et les modifications pendant {months} mois seulement. Passé ce délai, le logiciel continue de fonctionner sans rien payer de plus, et sans aucun service.",
      cta: "Nous contacter",
    },
    included: {
      heading: "Compris dans la licence",
      lead: "Tant que la licence est renouvelée. Les nouveaux modules n'en font pas partie.",
      items: [
        "L'installation sur {devices} postes au maximum, sur le même site",
        "Le transfert du logiciel sur une machine de remplacement après une panne, un vol ou un changement de matériel, sans frais tant que le total ne dépasse pas {devices} postes",
        "Les mises à jour",
        "Le catalogue produits, pour les logiciels qui en ont un",
        "L'assistance",
        "Les modifications de l'existant sur demande, comme un champ de formulaire, la mise en page d'un ticket ou d'une étiquette, une colonne de rapport, un ordre de tri, un format d'impression, un libellé, un rôle utilisateur ou un taux de taxe",
        "La correction de tout ce qui est faux ou lent dans ce que nous avons livré",
      ],
    },
    quoted: {
      heading: "Sur devis séparé",
      lead: "Un nouveau module, c'est un écran ou un processus qui n'existe pas encore.",
      items: [
        "La comptabilité",
        "La paie",
        "Une deuxième agence",
        "Les livraisons",
        "Une application mobile",
        "La connexion à un autre système",
      ],
    },
    decides:
      "Quand vous nous demandez quelque chose, nous vous disons avant de commencer s'il s'agit d'une modification ou d'un nouveau module.",
    faq: {
      eyebrow: "Questions",
      heading: "Ce que l'on nous demande avant de signer.",
      items: [
        {
          q: "Le logiciel a-t-il besoin d'une connexion internet ?",
          a: "Non. Il tourne sur vos propres appareils, et le travail de tous les jours se fait sans connexion.",
        },
        {
          q: "Sur combien d'appareils puis-je l'utiliser, et que se passe-t-il si un appareil tombe en panne ou est remplacé ?",
          a: "Le logiciel que vous créez vous-même tourne sur {builderDevices} appareils : chaque ordinateur et chaque téléphone compte pour un, et ce qui est saisi sur l'un apparaît sur l'autre. Si l'un d'eux tombe en panne, est volé ou remplacé, vous libérez l'ancien depuis votre compte, ou vous nous écrivez, et vous installez le logiciel sur le nouveau. Un projet que nous installons couvre {devices} postes au maximum, sur le même site : si une machine tombe en panne, est volée ou remplacée, nous installons le logiciel sur la nouvelle sans frais, tant que le total ne dépasse pas {devices} postes. Dans les deux cas, chaque appareil supplémentaire s'ajoute à la licence, à l'année.",
        },
        {
          q: "Où sont stockées mes données ?",
          a: "Sur vos propres appareils, et la sauvegarde se fait sur vos propres supports. Quand vous avez deux appareils, ce qui est saisi sur l'un passe par nos serveurs, chiffré, pour arriver sur l'autre, puis en est effacé : la page Confidentialité explique comment.",
        },
        {
          q: "Que se passe-t-il si je ne renouvelle pas ?",
          a: "La saisie de nouvelles données est suspendue, et les mises à jour et l'assistance s'arrêtent. Vous pouvez toujours consulter et exporter tout ce qui est déjà enregistré.",
        },
        {
          q: "Puis-je payer en plusieurs fois ?",
          a: "Oui pour l'installation, en deux versements, le premier à la signature et le second à la mise en service. La licence perpétuelle se règle en une fois, et la licence annuelle une fois par an. Le logiciel que vous créez vous-même se paie pour un mois, deux mois, trois, six ou un an, au choix.",
        },
        {
          q: "Quelle est la différence entre une modification et un nouveau module ?",
          a: "Une modification change ce qui existe déjà, un format d'impression ou un taux de taxe par exemple, et la licence la couvre. Un nouveau module ajoute un écran ou un processus qui n'existe pas encore, et il fait l'objet d'un devis. Nous vous disons lequel des deux avant de commencer.",
        },
        {
          q: "Puis-je passer de la licence annuelle à la licence perpétuelle ?",
          a: "Oui, à tout moment. Nous déduisons du prix de la licence perpétuelle les frais d'installation déjà payés, mais pas les années de licence déjà réglées.",
        },
      ],
    },
  },

  legal: {
    updated: "Dernière mise à jour",
    updatedDate: "9 novembre 2026",
    terms: {
      title: "Licence et conditions d'utilisation",
      intro:
        "Ces conditions couvrent deux choses différentes. La première partie concerne le logiciel que vous créez vous-même sur ce site. La deuxième concerne les projets que nous construisons et installons chez vous. La troisième vaut dans les deux cas.",
      selfServePart: {
        h: "Première partie : le logiciel que vous créez en ligne",
        b: "Cette partie s'applique dès que vous créez un logiciel sur ce site.",
      },
      trial: {
        h: "L'essai gratuit",
        b: "Votre logiciel s'essaie gratuitement pendant {trialDays} jours, avec toutes ses fonctions. L'essai commence la première fois que le logiciel s'ouvre sur l'un de vos appareils, pas le jour où vous le téléchargez, et chaque appareil a droit à un seul essai gratuit par métier : un appareil qui a essayé le logiciel d'un restaurant peut encore essayer celui d'une pharmacie, mais réinstaller le même ne donne pas un nouvel essai, et passer un commerce en cours d'essai à un métier déjà essayé sur l'un de ses appareils met fin à l'essai. Ajouter un appareil au même commerce ne relance pas l'essai. À la fin, tant qu'aucune licence n'est payée, le logiciel passe en lecture seule : tout ce que vous avez enregistré reste affiché et vous pouvez toujours en enregistrer une copie, mais aucune nouvelle vente ne peut être saisie. Rien n'est effacé, et tout se rouvre dès que le paiement est confirmé.",
      },
      selfLicence: {
        h: "Ce que vous achetez",
        b: "Vous n'achetez pas le logiciel, vous achetez le droit de l'utiliser dans votre entreprise, sur {devices} appareils au maximum, chaque ordinateur et chaque téléphone comptant pour un. La licence annuelle se renouvelle chaque année par tacite reconduction et reste résiliable avant la date de renouvellement. Vous pouvez aussi la payer pour un mois, deux mois, trois ou six mois : elle se renouvelle alors de la même façon, à la fin de chaque durée payée. La licence perpétuelle se paie une fois et ne se renouvelle pas.",
      },
      payment: {
        h: "Le paiement",
        b: "Le paiement se fait depuis Bankily, Masrvi, BimBank, SEDAD ou Click, au numéro indiqué sur ce site. Vous envoyez la capture d'écran de la confirmation depuis votre logiciel, qui la relie lui-même à votre commerce. Quand la capture peut être lue et que tout y correspond, le paiement peut être confirmé tout de suite et votre logiciel se rouvre de lui-même. Sinon, nous le vérifions à la main, en général le jour même. Le montant envoyé décide de la durée : la plus longue dont il atteint le prix, parmi un mois, deux mois, trois, six et un an. Par exemple, un montant compris entre le prix de 6 mois et celui d'un an achète 6 mois. Ce qui dépasse ce prix vous est remboursé sur simple demande, et un montant inférieur au prix le plus bas n'achète rien et vous est remboursé. Si vous faites partie de nos {clients} premiers clients, le tarif de lancement appliqué à votre inscription reste le vôtre pendant {years} ans, même si nos tarifs changent entre-temps.",
      },
      grace: {
        h: "Si le renouvellement est payé en retard",
        b: "Votre licence ne s'arrête pas le jour de son échéance. Vous disposez de {graceDays} jours pendant lesquels le logiciel continue de fonctionner normalement, avec un rappel quotidien pour payer sur ce site. Passé ce délai, le logiciel passe en lecture seule, comme à la fin d'un essai. Dès que le paiement est confirmé, tout se rouvre immédiatement. Vos données ne sont jamais effacées, quel que soit le retard.",
      },
      devices: {
        h: "Vos appareils",
        b: "Votre licence couvre {devices} appareils. Chaque ordinateur et chaque téléphone compte pour un appareil distinct, quel que soit le mélange : un ordinateur et un téléphone, deux ordinateurs ou deux téléphones. Chaque appareil fonctionne sans internet et garde toutes vos données. Dès qu'ils ont internet, ce qui est saisi sur l'un apparaît sur l'autre. Chacun garde sa propre caisse. Si vous changez d'appareil, vous libérez l'ancien depuis votre compte, dans la limite d'un nombre de libérations par an indiqué dans votre compte. Au-delà, écrivez-nous et nous le faisons pour vous. Réinstaller le logiciel sur le même ordinateur ne consomme pas d'appareil.",
      },
      refunds: {
        h: "Remboursement",
        b: "L'essai gratuit est là pour que vous vérifiiez, avant de payer quoi que ce soit, que le logiciel convient à votre commerce. Une licence confirmée n'est donc pas remboursée, ni en tout ni en partie, y compris si vous cessez de l'utiliser avant son terme. Deux exceptions : un paiement envoyé deux fois ou par erreur pour la même période, et un montant supérieur au prix dû. Dans ces deux cas, écrivez-nous dans les 30 jours et nous renvoyons la différence au numéro d'où elle est venue.",
      },
      serial: {
        h: "Le lien de votre logiciel",
        b: "Le lien de votre logiciel ouvre votre commerce sur un nouvel appareil. Gardez-le au sein de votre entreprise, comme une clé : toute personne qui l'a peut ouvrir votre commerce sur un appareil, dans la limite de votre licence. Si vous pensez qu'il a circulé, prévenez-nous tout de suite. Nous passons en revue avec vous les appareils de votre commerce et nous libérons ceux que vous ne reconnaissez pas.",
      },
      install: {
        h: "L'installation sur Windows, sur Mac et sur téléphone",
        b: "Vous téléchargez le logiciel sur ce site et vous l'installez vous-même, en suivant le guide d'installation affiché sur la page de téléchargement. À la première ouverture, Windows ou macOS peut vous demander une confirmation, parce que le logiciel n'est pas encore signé par Microsoft ou par Apple. Le guide montre comment faire : sur Windows, « Informations complémentaires » puis « Exécuter quand même » ; sur Mac, Réglages Système, Confidentialité et sécurité, puis « Ouvrir quand même ». Cette confirmation n'est demandée qu'une fois et ne change rien au fonctionnement du logiciel ni à la façon dont vos données sont gardées. Si vous êtes bloqué, écrivez-nous sur WhatsApp et nous vous guidons. Sur un téléphone Android ou un iPhone, il n'y a rien à télécharger : le logiciel s'ouvre dans le navigateur depuis votre compte, et vous l'ajoutez à l'écran d'accueil. Sur iPhone, il s'ouvre uniquement depuis l'écran d'accueil, et compte ainsi pour un seul appareil. Effacer les données de ce site dans le navigateur efface aussi le commerce enregistré sur ce téléphone : enregistrez régulièrement une copie depuis Réglages.",
      },
      selfData: {
        h: "Vos données restent les vôtres",
        b: "Vos ventes, votre stock, vos mouvements et les comptes de vos clients sont gardés sur vos appareils. Quand vous avez plusieurs appareils, ils se les échangent par internet : ces données passent par nos serveurs chiffrées, avec une clé tirée de votre numéro de série. Nous ne les lisons pas, nous ne les utilisons pas, et elles sont effacées dès que vos autres appareils les ont reçues, au plus tard après 45 jours. Comme nous conservons vos numéros de série, nous pourrions techniquement les déchiffrer ; nous ne le faisons pas. Par ailleurs, ce que nous détenons se limite à ce qu'il faut pour créer votre logiciel et gérer votre licence : votre compte, le métier que vous avez choisi, la configuration qui en sort, votre logo, la liste de produits que vous avez importée au départ, vos numéros de série, vos appareils et vos paiements.",
      },
      selfSupport: {
        h: "Ce que la licence comprend",
        b: "Les mises à jour du logiciel, l'assistance par WhatsApp, et la correction de ce qui ne fonctionne pas comme annoncé. L'installation est la vôtre : vous téléchargez et vous installez. Si vous préférez que nous venions le faire, c'est une visite d'installation facturée à part. La sauvegarde de vos données se fait sur vos propres supports et relève de vous : le logiciel vous aide à la faire, nous n'en conservons aucune copie.",
      },
      selfChanges: {
        h: "Ce que la licence ne comprend pas",
        b: "Un métier que Diwan ne couvre pas encore, ou une façon de travailler que ses logiciels ne prévoient pas, relève d'un projet sur mesure et fait l'objet d'un devis séparé.",
      },
      suspension: {
        h: "La suspension d'une licence",
        b: "Nous pouvons suspendre une licence qui ne respecte pas ces conditions. Une licence suspendue fait passer le logiciel en lecture seule, comme à la fin d'un essai : tout ce qui est déjà enregistré reste visible et rien n'est effacé. Nous vous en donnons la raison, sur WhatsApp ou par téléphone, et nous levons la suspension dès que la situation est corrigée. Un manquement grave ou répété peut mettre fin à la licence, sans remboursement. Sont notamment des motifs de suspension :",
        items: [
          "une capture de paiement fausse, retouchée ou correspondant à un autre paiement",
          "le lien ou le logiciel utilisé par une autre entreprise",
          "une tentative de contourner la licence : reculer l'horloge de l'appareil, copier le logiciel sur un appareil qu'elle ne couvre pas, ou le modifier",
          "l'utilisation du logiciel pour une activité interdite par la loi",
        ],
      },
      bespokePart: {
        h: "Deuxième partie : les projets que nous construisons et installons",
        b: "Cette partie s'applique aux systèmes que nous concevons et installons chez vous. Elle accompagne le contrat écrit de votre projet. En cas de divergence, votre contrat prévaut.",
      },
      licence: {
        h: "Votre licence d'utilisation",
        b: "Vous recevez une licence non exclusive pour utiliser le logiciel au sein de votre entreprise, sur {devices} postes au maximum sur un même site. La licence annuelle se renouvelle chaque année par tacite reconduction et reste résiliable avant la date de renouvellement. La licence perpétuelle se paie une fois et ne se renouvelle pas.",
      },
      corrections: {
        h: "Corrections",
        b: "Tant que la licence annuelle est renouvelée, nous corrigeons sans frais tout ce qui est faux ou lent dans ce que nous avons livré. Avec la licence perpétuelle, ces corrections sont comprises pendant {months} mois. Elles ne couvrent pas les modifications faites par un tiers, ni les pannes de matériel ou de réseau extérieures au logiciel.",
      },
      support: {
        h: "Ce que couvre la licence",
        b: "L'installation, la formation de vos employés et la reprise des données se paient une fois, par les frais d'installation ou par le prix de la licence perpétuelle. La licence annuelle comprend ensuite les mises à jour, le catalogue produits lorsque le logiciel en a un, l'assistance et les modifications de l'existant sur demande, tant qu'elle est renouvelée. La licence perpétuelle comprend les mêmes services pendant {months} mois seulement, après quoi le logiciel continue de fonctionner sans autre paiement et sans aucun service. Un nouveau module fait toujours l'objet d'un devis séparé, et nous vous indiquons avant de commencer si votre demande est une modification ou un nouveau module.",
      },
      yourData: {
        h: "Vos données restent les vôtres",
        b: "Tout ce que votre entreprise saisit dans le système, et tout ce que nous y migrons, vous appartient. Nous ne le vendons pas, nous ne l'utilisons que pour faire fonctionner et soutenir votre système, et nous ne le mélangeons jamais aux données d'un autre client. Demandez-en une copie quand vous voulez, nous vous la remettons.",
      },
      termination: {
        h: "Retard de renouvellement et fin de la licence",
        b: "Si la licence annuelle est renouvelée en retard, la saisie de nouvelles données est suspendue jusqu'au paiement. La consultation et l'export de vos données ne sont jamais bloqués. La licence peut aussi prendre fin si ces conditions sont gravement enfreintes et que la situation n'est pas corrigée après notre signalement. Dans tous les cas, nous vous remettons une copie complète de vos données.",
      },
      commonPart: {
        h: "Troisième partie : ce qui vaut dans les deux cas",
        b: "Les règles ci-dessous s'appliquent à tout logiciel OUAQT, quelle que soit la façon dont vous l'avez obtenu.",
      },
      ownership: {
        h: "Le logiciel nous appartient",
        b: "OUAQT est propriétaire du logiciel, de son code source, de sa conception et de sa documentation, ainsi que de tout ce qui y sera ajouté par la suite. Payer une licence ou un projet ne transfère pas cette propriété.",
      },
      restrictions: {
        h: "Ce que la licence n'autorise pas",
        b: "La licence est réservée à votre entreprise. À ce titre, vous ne pouvez pas :",
        items: [
          "vendre, louer, prêter ou céder le logiciel à un tiers",
          "en donner l'accès à une autre entreprise, y compris une société liée, sans notre accord écrit",
          "copier le logiciel ou l'installer sur plus de postes que votre licence n'en couvre",
          "le décomposer, le décompiler ou tenter d'en récupérer le code source",
          "retirer ou modifier une mention ou un nom OUAQT qu'il contient",
          "l'utiliser pour créer ou aider un produit concurrent",
        ],
      },
      liability: {
        h: "Responsabilité",
        b: "Nous faisons de notre mieux pour que le logiciel fonctionne sans erreur, et nous corrigeons ce qui ne fonctionne pas comme annoncé. Il reste un outil : les prix, le stock et les informations que vous saisissez, les reçus que vous remettez et les obligations de votre métier (fiscalité, règles sanitaires et, pour une pharmacie, la délivrance et la péremption des médicaments) restent les vôtres. OUAQT ne répond pas des pertes indirectes, comme un manque à gagner, ni des données perdues lors d'une panne ou de la perte d'un appareil sans sauvegarde. Dans tous les cas, notre responsabilité est limitée à ce que vous nous avez payé pour la licence au cours des douze derniers mois.",
      },
      termsChanges: {
        h: "Modification de ces conditions",
        b: "Nous pouvons mettre ces conditions à jour à mesure que le logiciel évolue, et la date en haut de cette page indique la version en vigueur. Quand une modification touche à ce que vous payez ou à ce que votre licence permet, nous vous prévenons au moins 30 jours à l'avance, sur ce site ou sur WhatsApp, et elle s'applique à vous à partir de votre prochain renouvellement.",
      },
      law: {
        h: "Droit applicable",
        b: "Ces conditions relèvent du droit de la République Islamique de Mauritanie, et tout litige est porté devant les tribunaux de Nouakchott.",
      },
      contact: {
        h: "Nous écrire",
        b: "Toute question sur ces conditions : sur WhatsApp au {phone}, ou par e-mail à {email}.",
      },
    },
    privacy: {
      title: "Politique de confidentialité",
      intro:
        "Ce qu'OUAQT détient à votre sujet, et ce qu'il n'a jamais. Cette page couvre ce site, Diwan qui s'y trouve, et les systèmes que nous installons chez vous.",
      collect: {
        h: "Ce que ce site collecte",
        b: "Sur les pages ordinaires, ce que vous saisissez dans le formulaire de contact : votre nom, votre adresse e-mail ou votre téléphone, votre message et la langue que vous lisiez. Pour savoir combien de personnes le visitent, chaque page affichée est comptée avec un numéro tiré au hasard par l'onglet de votre navigateur, oublié à sa fermeture, la page et le type d'appareil, téléphone ou ordinateur ; un clic sur un bouton de téléchargement est compté de la même façon, avec le système choisi. Ni adresse IP, ni cookie, rien qui dise qui vous êtes. Si vous arrivez par le lien ou le code QR d'un de nos commerciaux, un cookie garde son code pendant 30 jours, pour que nous sachions qui vous a présenté OUAQT ; il ne contient rien d'autre. Ce site ne comporte ni traceur publicitaire ni outil d'analyse tiers.",
      },
      builder: {
        h: "Quand vous créez un logiciel",
        b: "Pour fabriquer votre logiciel et gérer votre licence, nous conservons : le compte que vous ouvrez, le métier que vous choisissez, la configuration qui en résulte, le nom et les coordonnées de votre commerce tels qu'ils apparaîtront sur vos reçus, votre logo, la liste de produits que vous importez au départ, les noms de vos employés si vous les saisissez, vos numéros de série, les appareils que vous activez et vos paiements. Quand vous téléchargez le logiciel, nous gardons aussi, pendant quelques heures, une marque brouillée de votre connexion à internet (jamais l'adresse elle-même) et le système choisi, pour que le logiciel reconnaisse son téléchargement et s'ouvre sans vous demander votre numéro. Cette marque est effacée dès qu'elle a servi.",
      },
      neverReceived: {
        h: "Vos ventes et vos clients",
        b: "Une fois le logiciel installé, vos ventes, votre stock, vos mouvements et les comptes de vos clients sont gardés sur vos appareils. Quand vous avez plusieurs appareils, ils se les échangent par internet : ces données passent par nos serveurs chiffrées, avec une clé tirée de votre numéro de série. Nous ne les lisons pas, nous ne les utilisons pas, et elles sont effacées dès que vos autres appareils les ont reçues, au plus tard après 45 jours. Comme nous conservons vos numéros de série, nous pourrions techniquement les déchiffrer ; nous ne le faisons pas. La liste de produits que vous importez au départ sert à préparer votre logiciel.",
      },
      ai: {
        h: "L'intelligence artificielle",
        b: "Quand vous décrivez votre façon de travailler avec vos propres mots, cette phrase peut être envoyée à un service d'intelligence artificielle pour être traduite en réglages, et sa proposition est ensuite vérifiée par nos règles avant d'être appliquée. La capture de votre paiement lui est aussi envoyée pour en relever le montant, la date et le numéro de la transaction. Ce service peut conserver ce qu'il reçoit et s'en servir pour améliorer ses produits. Rien d'autre ne lui est transmis : ni votre liste de produits, ni vos employés. Diwan fonctionne entièrement sans cette fonction, et vos réponses par boutons ne passent jamais par elle.",
      },
      payments: {
        h: "Les paiements",
        b: "Vous payez avec Bankily, Masrvi, BimBank, SEDAD ou Click, directement depuis votre téléphone. Nous ne voyons jamais votre code secret. Nous conservons la capture que vous envoyez, ce qui y est relevé (le montant, la date et le numéro de la transaction) et le montant attendu, le temps de confirmer le paiement et de justifier votre licence.",
      },
      fingerprint: {
        h: "L'empreinte de votre appareil",
        b: "Pour qu'un même appareil ne prenne pas un essai gratuit après l'autre, le logiciel calcule une empreinte : sur un ordinateur, à partir de votre carte mère, de votre disque système et de l'identifiant de votre système d'exploitation ; sur un téléphone, à partir d'un numéro tiré au hasard et gardé sur ce téléphone. Il ne nous envoie que des empreintes chiffrées, jamais les numéros eux-mêmes, et nous ne pouvons pas remonter aux numéros à partir de ce que nous recevons. Cela sert à une seule chose : savoir si cet appareil a déjà eu un essai pour ce métier. Si vous avez acheté votre appareil d'occasion, ou si vous l'avez fait réparer, écrivez-nous et nous vous ouvrons l'essai à la main.",
      },
      where: {
        h: "Où ces informations sont conservées",
        b: "Sur des serveurs situés en Irlande, chez notre hébergeur de base de données, et sur le réseau de Vercel qui sert ce site. L'un et l'autre travaillent pour nous et n'ont pas le droit d'utiliser vos informations à leurs propres fins.",
      },
      sharing: {
        h: "Qui d'autre y a accès",
        b: "Personne d'autre. Votre message de contact transite par le service qui achemine nos e-mails pour arriver dans notre boîte. Nous ne vendons jamais vos informations et nous ne les transmettons à personne à des fins commerciales.",
      },
      retention: {
        h: "Combien de temps nous les gardons",
        b: "Votre message de contact reste dans notre messagerie tant que l'échange est utile. Ce qui concerne votre logiciel et votre licence est conservé tant que votre compte existe, parce que c'est ce qui permet de réinstaller votre logiciel et de prouver ce que vous avez payé. Demandez la suppression de votre compte et nous l'effaçons.",
      },
      clientSystems: {
        h: "Les systèmes que nous installons nous-mêmes",
        b: "Quand nous concevons et installons un système pour votre entreprise, les données qu'il contient sont les vôtres, pas les nôtres. Elles restent sur vos propres ordinateurs, séparées de celles de tout autre client. Nous ne les consultons que si vous nous le demandez pour une assistance, jamais pour autre chose.",
      },
      rights: {
        h: "Vos droits",
        b: "Demandez ce que nous détenons à votre sujet, demandez-en une copie, ou demandez-nous de le supprimer. Écrivez à l'adresse ci-dessous et nous donnons suite.",
      },
      contact: {
        h: "Nous écrire",
        b: "Toute question sur cette politique, ou sur ce que nous détenons, à ouaqt.mrt@gmail.com.",
      },
    },
  },

  projectDetail: {
    back: "Toutes les réalisations",
    overview: "Aperçu",
    problem: "Le problème",
    solution: "Ce que nous avons construit",
    results: "Résultats",
    client: "Client",
    /* The same for every case study, so it is stored once. */
    roleValue: "Étude du travail sur place, conception du logiciel, reprise des anciens registres, installation",
    role: "Ce que nous avons fait",
    tools: "Ce qu'il contient",
    screenshotAlt: "capture d'écran du produit",
    /* Shown only on the case studies whose trade the builder covers. */
    builderNote: "Ce genre de logiciel se crée maintenant en ligne, en une minute.",
    builderNoteLink: "Voir le logiciel pour ce métier",
  },

  sectors: {
    Mining: "Mines",
    Pharmacy: "Pharmacie",
    Hospitality: "Hôtellerie",
    Transport: "Transport",
    Restaurant: "Restauration",
    Education: "Éducation",
  },

  about: {
    eyebrow: "À propos d'OUAQT",
    heading: "Des logiciels de gestion pour les entreprises qui font tourner la Mauritanie.",
    intro1:
      "OUAQT est une entreprise de logiciels basée à Nouakchott. Nous concevons des logiciels de gestion pour les petites et moyennes entreprises : ventes, stock, facturation, personnel, et les rapports que le patron consulte en fin de journée. Des pharmacies, des boutiques, des restaurants, des hôtels et des sociétés de transport s'en servent au quotidien.",
    intro2:
      "Nous proposons deux logiciels et un service. Avec Diwan, les commerçants créent eux-mêmes leur logiciel sur notre site, en quelques minutes. Mizan tient la gestion commerciale et la comptabilité des entreprises. Et celles dont l'activité demande quelque chose de plus particulier reçoivent un système construit et installé pour elles par notre équipe.",
    offerHeading: "Ce que nous proposons",
    offer: {
      builder: {
        title: "Diwan",
        detail: "Choisissez votre métier, saisissez le nom de votre commerce et ajoutez votre logo. Votre logiciel est prêt à installer le jour même, sur ordinateur ou sur téléphone, réglé pour vos produits, vos employés et vos langues.",
      },
      mizan: {
        title: "Mizan",
        detail: "Devis, factures, achats, stock, trésorerie et comptabilité dans un seul logiciel, pour les entreprises qui tiennent des comptes. Un mode Gestion pour le patron, un mode Comptable pour son comptable.",
      },
      custom: {
        title: "Systèmes sur mesure",
        detail: "Pour les mines, la logistique, les ONG et tout ce que Diwan ne couvre pas encore. Nous venons sur place, nous apprenons comment l'entreprise fonctionne, nous reprenons ses anciens registres et nous livrons un système fait pour ce client seul.",
      },
      offline: {
        title: "Un logiciel qui marche sans internet",
        detail: "Tout tourne sur vos propres appareils. Une connexion qui saute n'empêche jamais une vente, et les chiffres de votre commerce restent chez vous.",
      },
      support: {
        title: "Installation, formation et suivi",
        detail: "Nous vous aidons à l'installer, nous formons votre équipe, puis nous restons joignables sur WhatsApp, en arabe, en français ou en anglais.",
      },
    },
    missionEyebrow: "Notre mission",
    missionHeading: "Une économie plus solide commence par des entreprises bien gérées.",
    missionBody1:
      "Notre objectif est de rendre l'économie de la Mauritanie, et plus largement celle de l'Afrique, plus résiliente. Nous agissons là où notre effet est le plus direct : le commerce et les services, ces boutiques, pharmacies, transporteurs et prestataires dont chacun dépend tous les jours. Quand ces entreprises tiennent des comptes justes et servent leurs clients plus vite, elles gagnent en compétitivité et traversent mieux une année difficile.",
    missionBody2:
      "Nous voyons notre travail comme une part d'un effort plus large pour développer les économies émergentes, en Mauritanie, en Afrique de l'Ouest et sur tout le continent. Il s'inscrit dans les priorités de l'État mauritanien et dans les programmes des organisations régionales et internationales qui accompagnent les petites entreprises vers les outils numériques.",
    marketHeading: "Les chiffres derrière ce constat.",
    stat1: "du PIB mauritanien passe par le secteur informel",
    stat2: "de la population active occupe un emploi informel",
    stat3: "Le Code des investissements donne désormais la priorité aux PME",
    marketNote: "La Banque mondiale et la SFI financent l'accès des petites entreprises de la région au crédit et aux outils numériques. OUAQT travaille sur le versant numérique de ce même problème.",
    hultNote: "OUAQT est inscrite au EF Hult Prize 2027 Global Competition, la compétition internationale de startups pour les étudiants qui construisent des entreprises à impact social.",
    valuesHeading: "Ce qui compte pour nous",
    values: {
      owner: {
        title: "Le patron connaît son entreprise mieux que personne",
        detail: "Personne ne comprend une entreprise mieux que celui qui la dirige. Nos logiciels suivent sa façon de travailler, et nous écoutons avant de construire quoi que ce soit.",
      },
      data: {
        title: "Vos données vous appartiennent",
        detail: "Les registres restent sur les appareils du patron. Quand ils passent d'un appareil à l'autre, ils sont chiffrés, et nous n'en faisons aucun usage.",
      },
      simple: {
        title: "Simple pour tout le monde",
        detail: "Beaucoup de ceux qui utilisent nos logiciels n'avaient presque jamais touché un ordinateur. Nous concevons chaque écran en pensant à eux et nous retirons ce dont ils n'ont pas besoin.",
      },
      honest: {
        title: "Des prix clairs, des promesses tenues",
        detail: "Une seule grille tarifaire, publiée sur ce site en ouguiyas. Avant tout paiement, nous disons au client ce que le logiciel fait et ce qu'il ne fait pas.",
      },
      local: {
        title: "Conçu ici, pour ici",
        detail: "Nous travaillons en arabe, en français et en anglais, pour la façon dont on fait des affaires en Mauritanie : espèces et paiement mobile, boutiques sans connexion stable, équipes qui partagent un seul ordinateur.",
      },
    },
    youthHeading: "Pour les jeunes et les entrepreneurs",
    youthBody1:
      "Un jeune qui ouvre une boutique ou une pharmacie ne devrait pas avoir à choisir entre un cahier et un logiciel hors de prix. Diwan a été pensé pour lui. L'essai est gratuit avant tout paiement, le prix est le même pour un petit commerce que pour un grand, et le logiciel est prêt le jour de l'ouverture.",
    youthFree:
      "Dans le cadre de sa contribution au développement social et économique, OUAQT offre aux projets étudiants et aux petits entrepreneurs aux revenus modestes des abonnements et des programmes annuels entièrement gratuits, ainsi que d'autres formes d'aide, pour les aider à organiser leur activité et à la faire avancer. Pour en bénéficier, écrivez-nous en présentant votre projet.",
    youthBody2:
      "Nous pensons aussi que la prochaine génération d'entreprises mauritaniennes sera dirigée par des gens à l'aise avec la technologie. Notre fondateur donne bénévolement, avec le Global Youth Development Forum, des cours hebdomadaires gratuits de programmation et d'initiation à l'IA aux jeunes Mauritaniens. Nous aimerions voir beaucoup plus de jeunes du pays construire leurs propres logiciels.",
    whyHeading: "Pourquoi choisir OUAQT",
    why: {
      proven: {
        title: "122 systèmes en service",
        detail: "Dans les mines, la pharmacie, l'hôtellerie, le transport, la restauration et l'éducation, chacun construit autour de la façon de travailler de son client.",
      },
      offline: {
        title: "Il continue de marcher quand internet s'arrête",
        detail: "Ventes, stock et rapports tournent sur vos appareils, avec ou sans connexion.",
      },
      languages: {
        title: "Arabe, français et anglais",
        detail: "Le logiciel et notre assistance existent dans les trois langues.",
      },
      nearby: {
        title: "Une équipe à Nouakchott",
        detail: "Joignable sur WhatsApp, et pour un projet sur mesure, la première visite est gratuite.",
      },
      price: {
        title: "Des prix affichés",
        detail: "Tous nos prix sont publiés sur ce site en ouguiyas, avec un essai gratuit avant de payer quoi que ce soit.",
      },
    },
    ctaHeading: "Qu'est-ce qui ralentit votre entreprise ?",
    ctaBody: "Si une partie de votre journée dépend encore d'un tableur dont personne n'est sûr, c'est en général par là que nous commençons.",
    ctaButton: "Parlons-en",
    founderEyebrow: "Le fondateur",
    founderRole: "Fondateur & ingénieur solutions / ingénieur terrain",
    founderBio1:
      "Elboumby Aumar Ramdhane est le fondateur d'OUAQT, où il occupe le rôle d'ingénieur solutions et d'ingénieur terrain (forward-deployed engineer). Il part de ce que décrit le patron, en fait un système qui fonctionne, puis le construit et l'installe sur place, à côté des personnes qui s'en serviront tous les jours.",
    founderBio2:
      "Il travaille en arabe, en français et en anglais, et passe une grande partie de son temps sur place avec les équipes qui utilisent les systèmes d'OUAQT. Chez un client, un rapprochement qui prenait quatre heures par jour se fait aujourd'hui en 25 minutes.",
    founderQuote:
      "J'ai lancé OUAQT parce que je rencontrais sans cesse des équipes compétentes qui perdaient des heures chaque jour sur un travail que leurs logiciels auraient dû faire à leur place. Compter le stock, recopier des chiffres d'un fichier à l'autre, vérifier deux fois les mêmes nombres. Je voulais que les patrons d'ici aient des outils qui collent à leur façon de travailler, à un prix qu'une petite boutique peut payer.",
    founderContact: "Contacter le fondateur",
    credentials: {
      analytics: {
        title: "Analyse de données chez MyAiPathways",
        detail: "Travail produit et données sur la façon dont les organisations collectent leurs données et s'en servent.",
      },
      snim: {
        title: "Automatisation des processus à la SNIM",
        detail: "Un processus qui prenait trois jours, ramené à huit heures, dans l'une des plus grandes entreprises industrielles de Mauritanie.",
      },
      undp: {
        title: "Lauréat de la Knowledge Future Skills Academy du PNUD, 2025",
        detail: "Sélectionné dans la cohorte régionale, puis invité comme conférencier principal au Knowledge Summit de Dubaï la même année.",
      },
      mckinsey: {
        title: "McKinsey.org Forward Program, 2025",
        detail: "Le programme de McKinsey.org en résolution de problèmes, compétences numériques et leadership pour les jeunes professionnels.",
      },
    },
  },

  /*
   * The new home page: the builder first, custom projects second.
   * French is written first and the other two follow its meaning.
   */
  packLabels: {
    pharmacy: "Pharmacie",
    bakery: "Boulangerie",
    restaurant: "Restaurant ou café",
    warehouse: "Dépôt et stock",
    shop: "Boutique ou épicerie",
    hotel: "Hôtel ou auberge",
    transport: "Transport de voyageurs et de colis",
    wash: "Lavage de voitures ou de meubles",
    general: "Autre activité : ventes, stock et rapports",
  },

  builderHome: {
    heroEyebrow: "Diwan, le logiciel des commerces",
    heroHeading: "Gérez votre entreprise sur ordinateur et sur téléphone.",
    heroBody: "Avec Diwan, vous choisissez votre commerce et vous repartez en quelques minutes avec votre caisse, votre stock et vos rapports. Le même logiciel sur l'ordinateur de la boutique et sur votre téléphone, même sans internet.",
    heroPrimary: "Créer mon logiciel",
    heroSecondary: "Essayer la démo",
    heroReassurance: "Téléphone ou ordinateur · Sans internet · Vos données restent chez vous · Essai gratuit {days} jours",
    heroReassuranceNoTrial: "Téléphone ou ordinateur · Sans internet · Vos données restent chez vous",
    heroShotAlt: "L'écran de caisse d'un café dans un logiciel OUAQT, sur ordinateur : une commande en cours, son total et le paiement.",
    heroPhoneAlt: "Le même café sur un téléphone : la carte en liste, les commandes en attente et les onglets en bas.",
    heroChipReady: "Encaissez même sans internet",

    impactMinutes: "Moins de 5 minutes",
    impactMinutesLabel: "pour créer votre logiciel",
    impactWhere: "Téléphone ou ordinateur",
    impactWhereLabel: "votre logiciel tourne sur les deux",
    impactOffline: "Sans internet",
    impactOfflineLabel: "pour le travail de tous les jours",
    impactData: "Vos données",
    impactDataLabel: "sont gardées sur vos appareils",
    impactTrial: "{days} jours gratuits",
    impactTrialNoDays: "Essai gratuit",
    impactTrialLabel: "pour tout essayer, sans rien payer",

    builderEyebrow: "Diwan",
    builderHeading: "Diwan construit le logiciel de votre métier, à votre nom.",
    builderBody: "Le logiciel d'OUAQT pour les commerces. Au lieu d'un logiciel générique qu'il faut apprendre, Diwan assemble le vôtre : vos produits, vos prix, votre façon d'encaisser, votre équipe et vos reçus.",
    builderStep1: "Choisissez votre commerce",
    builderStep1Body: "Pharmacie, boutique, restaurant, hôtel… Puis son nom, son téléphone, son adresse et son logo, pour vos reçus. C'est tout.",
    builderStep2: "Voyez-le fonctionner",
    builderStep2Body: "Le vrai logiciel tourne à côté, à votre nom, pendant que vous écrivez. Vous l'essayez avant de le télécharger.",
    builderStep3: "Installez et commencez",
    builderStep3Body: "Téléchargez-le pour Windows ou Mac, ou ouvrez-le sur votre téléphone. Il s'ouvre directement sur votre commerce, et votre essai gratuit commence.",
    builderCta: "Créer mon logiciel",
    builderPricing: "Voir les tarifs",

    demoEyebrow: "Démo en direct",
    demoHeading: "Essayez-le ici. C'est le vrai logiciel.",
    demoBody: "Choisissez un métier, encaissez une vente, ouvrez le stock ou les rapports. Ce que vous voyez ici est votre logiciel, sur votre ordinateur comme sur votre téléphone.",
    demoLoading: "Ouverture du logiciel",
    demoNote: "Données d'exemple, pour essayer sans rien risquer.",
    demoOnComputer: "Sur ordinateur",
    demoOnPhone: "Sur téléphone",
    demoPhone: "Sur un téléphone, la version ordinateur s'affiche en petit. Choisissez « Sur téléphone » pour l'essayer en grand.",
    demoShops: {
      pharmacy: "Pharmacie du Centre",
      bakery: "Boulangerie du Port",
      restaurant: "Café Le Palmier",
      warehouse: "Dépôt Central",
      shop: "Épicerie Al Amal",
      hotel: "Hôtel Les Dunes",
      transport: "Voyages Sahel Express",
      wash: "Station de lavage Al Baraka",
      general: "Atelier Nour",
    },

    tourEyebrow: "Comment il travaille",
    tourHeading: "Une journée de travail, sur l'ordinateur comme sur le téléphone.",
    tourBody: "Les mêmes écrans, adaptés à chaque appareil. Voici une épicerie, de la première vente à la fin de la journée.",
    tourSteps: [
      {
        title: "Encaissez",
        body: "Touchez les produits, le ticket se remplit. Espèces, application ou crédit, puis le reçu.",
        computerAlt: "Une vente en cours sur ordinateur : trois produits dans le ticket et le bouton Encaisser.",
        phoneAlt: "La même vente sur téléphone : le ticket, son total et le paiement.",
      },
      {
        title: "Suivez le stock",
        body: "Il baisse à chaque vente, et les produits qui vont manquer sont signalés avant la rupture.",
        computerAlt: "L'écran du stock sur ordinateur : les produits, leurs quantités et le stock faible signalé.",
        phoneAlt: "Le stock sur téléphone, avec les produits et le stock faible signalé.",
      },
      {
        title: "Fermez la journée",
        body: "Le revenu du jour, le nombre de ventes, le plus vendu et chaque mode de paiement. À imprimer ou en PDF.",
        computerAlt: "La fenêtre de fin de journée sur ordinateur : revenu total, ventes et paiements.",
        phoneAlt: "La fin de journée sur téléphone, avec l'impression et le PDF.",
      },
      {
        title: "Lisez vos chiffres",
        body: "N'importe quel jour, semaine ou mois, comparé à la période d'avant, les meilleures ventes et l'export pour Excel.",
        computerAlt: "Les rapports sur ordinateur : le chiffre d'affaires d'hier comparé à la veille, et les sept jours jusqu'à hier.",
        phoneAlt: "L'évolution des ventes sur téléphone : chaque jour avec ses ventes, son chiffre d'affaires et son évolution.",
      },
    ],
    tourPause: "Mettre en pause",
    tourPlay: "Lire",
    tourTogetherHeading: "Deux écrans, un seul commerce.",
    tourTogether: [
      { title: "Ce que l'un saisit, l'autre le voit", body: "Une vente faite à la boutique apparaît sur votre téléphone dès que les deux ont internet." },
      { title: "Chacun travaille sans internet", body: "Sans connexion, chaque appareil continue d'encaisser, puis rattrape l'autre au retour d'internet." },
      { title: "Sans passer par un store", body: "Sur téléphone, le logiciel s'ouvre depuis un lien et se pose sur l'écran d'accueil." },
    ],

    featuresEyebrow: "Dans chaque logiciel",
    featuresHeading: "Tout ce qu'il faut pour tenir votre entreprise au quotidien.",
    features: [
      { title: "Une caisse rapide", body: "Encaissez en quelques touches, en espèces ou par application, avec un reçu imprimé." },
      { title: "Le stock à jour", body: "Il baisse à chaque vente et vous prévient avant qu'un produit ne manque." },
      { title: "Des rapports clairs", body: "Chaque jour reste enregistré : revoyez n'importe quel jour passé, comparez les semaines et les mois, et exportez pour Excel." },
      { title: "Le crédit client", body: "Les ventes à crédit et ce que chaque client vous doit, sans cahier." },
      { title: "La clôture de caisse", body: "Le soir, vous comptez et l'écart s'affiche. Aucun fond de caisse à saisir : la caisse du lendemain s'ouvre toute seule." },
      { title: "Des reçus à votre métier", body: "La table pour un restaurant, la chambre et les dates pour un hôtel, la place et le départ pour un billet." },
      { title: "Sur votre téléphone aussi", body: "Votre logiciel s'ouvre sur un ordinateur ou sur un téléphone, sans passer par un store. Chacun compte pour un appareil, et ce que vous faites sur l'un apparaît sur l'autre." },
      { title: "Français et arabe", body: "Le logiciel parle la langue de votre équipe, reçus compris." },
    ],

    tradesEyebrow: "Métiers",
    tradesHeading: "Un logiciel pour chaque métier",
    tradesBody: "Chaque métier a ses écrans, ses mots et ses reçus. Choisissez le vôtre pour commencer.",
    tradesOpen: "Disponible",
    tradesSoon: "Bientôt disponible",
    tradesStart: "Commencer",
    tradesLearnMore: "En savoir plus",
    tradesNotifyMe: "Me prévenir",
    tradeLines: {
      pharmacy: "Péremptions, lots, fournisseurs et recherche par code-barres.",
      bakery: "Production du jour, commandes à l'avance et invendus.",
      restaurant: "Tables, envoi en cuisine, sur place, à emporter et livraison.",
      warehouse: "Entrées, sorties, emplacements et unités de vente.",
      shop: "Vente à la pièce ou au poids, code-barres et crédit client.",
      hotel: "Chambres, séjours, avances et extras.",
      transport: "Départs, places numérotées, billets et colis.",
      wash: "Voitures, meubles et tapis : la file d'attente, les laveurs, les avances et les retraits.",
      general: "Produits ou services, stock et dépenses.",
    },
    tradesOther: "Mon activité n'est pas dans la liste",
    tradesOtherBody: "Pas d'inquiétude, d'autres métiers arrivent. Dites-nous ce que vous faites et laissez votre numéro : nous vous rappelons.",
    tradesOtherCta: "Laisser mon numéro",
    tradesBusiness: "Votre activité",
    tradesBusinessPlaceholder: "Par exemple : quincaillerie, salon de coiffure, garage",
    tradesLeaveNumber: "Laissez votre numéro, nous vous prévenons.",
    tradesPhone: "Votre numéro de téléphone",
    tradesSend: "Me prévenir",
    tradesSendOther: "Envoyer",
    tradesThanks: "Merci. Nous vous écrivons dès que c'est prêt.",
    tradesOtherThanks: "Merci. Nous avons bien reçu votre demande et nous vous appelons très vite.",
    tradesError: "Votre numéro n'est pas parti. Réessayez, ou écrivez-nous sur WhatsApp.",

    whyEyebrow: "Pourquoi OUAQT",
    whyHeading: "Pensé pour les PME et pour leur façon de travailler.",
    why: [
      { title: "Sans internet", body: "Le logiciel travaille sur vos appareils. Internet ne sert qu'à l'installation, aux mises à jour et au paiement de la licence." },
      { title: "Vos données restent chez vous", body: "Vos ventes, votre stock et les comptes de vos clients sont gardés sur vos appareils. Entre eux, ils voyagent chiffrés, et nous ne les lisons pas." },
      { title: "Un paiement d'ici", body: "Par Bankily, Masrvi, BimBank, SEDAD ou Click, pour un mois, deux mois, trois, six ou un an. Vous voyez le montant avant de payer." },
      { title: "Une équipe qui répond", body: "Une question, un souci : écrivez-nous sur WhatsApp. Nous répondons en général le jour même, en français ou en arabe." },
    ],

    pricingEyebrow: "Tarifs",
    pricingHeading: "Des tarifs clairs, affichés avant de payer.",
    pricingBody: "Vous essayez d'abord gratuitement, puis vous choisissez votre licence. Pas de frais d'installation : vous installez vous-même, en quelques minutes.",
    pricingAnnual: "Licence annuelle",
    pricingPerYear: "par an",
    pricingMonthly: "soit {amount} par mois",
    pricingLaunch: "Tarif de lancement",
    pricingSoon: "Tarif bientôt disponible",
    pricingTrial: "Essai gratuit de {days} jours",
    pricingDevices: "{devices} appareils compris, ordinateur ou téléphone",
    pricingUpdates: "Mises à jour et assistance comprises",
    pricingPayment: "Paiement par application mobile",
    pricingLengths: "Payez pour 1, 2, 3 ou 6 mois, ou pour un an",
    pricingCta: "Voir tous les tarifs",

    customEyebrow: "Sur mesure",
    customHeading: "Un besoin qui sort du cadre ? Nous le construisons avec vous.",
    customBody: "C'est le métier où OUAQT a commencé, et celui d'où viennent nos logiciels. Pour les entreprises dont le travail ne rentre dans aucun modèle, nous venons sur place, nous comprenons votre façon de travailler et nous construisons le système qui lui correspond.",
    customStep1: "Une visite pour comprendre",
    customStep1Body: "Nous observons une journée ordinaire avec votre équipe. Cette première visite est gratuite.",
    customStep2: "Un système autour de votre routine",
    customStep2Body: "Il suit vos étapes et votre langue, et vos anciens registres sont repris.",
    customStep3: "Un suivi après la mise en service",
    customStep3Body: "Nous formons votre équipe et nous ajustons le système quand votre façon de travailler évolue.",
    customProjects: "Voir nos réalisations",
    customTalk: "Demander un devis",

    faqEyebrow: "Questions",
    faqHeading: "Les questions qu'on nous pose",
    faq1: "Le logiciel marche-t-il sans internet ?",
    faq1Body: "Oui. Il s'installe sur l'ordinateur de l'entreprise ou s'ouvre sur votre téléphone, et travaille là. Internet ne sert qu'à l'installation, aux mises à jour et au paiement.",
    faq2: "Qui voit mes ventes et mes clients ?",
    faq2Body: "Vous seul. Vos ventes, votre stock et les comptes de vos clients sont gardés sur vos appareils. Entre vos appareils, ils passent chiffrés par nos serveurs, qui ne les lisent pas et les effacent après livraison.",
    faq3: "Sur combien d'appareils puis-je l'utiliser ?",
    faq3Body: "Deux, ordinateurs ou téléphones : par exemple l'ordinateur de la boutique et votre téléphone. Chacun compte pour un appareil et fonctionne sans internet. Dès qu'ils ont internet, ce qui est saisi sur l'un apparaît sur l'autre.",
    faq4: "Que se passe-t-il à la fin de l'essai gratuit ?",
    faq4Body: "Le logiciel s'arrête et affiche la fenêtre de paiement. Vos données restent sur votre appareil, et vous pouvez en enregistrer une copie depuis cette fenêtre. Dès que la licence est payée, il se rouvre tout seul.",
    faq5: "Et si mon métier n'est pas dans la liste ?",
    faq5Body: "Dites-le-nous depuis la liste des métiers, avec votre numéro. D'autres métiers arrivent, et si votre besoin est particulier, nous pouvons le construire sur mesure.",
    faq6: "Et si j'ai besoin d'aide ?",
    faq6Body: "Écrivez-nous sur WhatsApp. Nous répondons en général le jour même, en français ou en arabe.",

    ctaHeading: "Équipez votre entreprise dès aujourd'hui.",
    ctaBody: "Votre commerce, son nom, et votre logiciel est prêt à installer. Pour un projet sur mesure, parlons-en d'abord.",
    ctaButton: "Créer mon logiciel",
    ctaTalk: "Parler à l'équipe",
    ctaWhatsapp: "Écrire sur WhatsApp",
  },

  contact: {
    eyebrow: "Contact",
    heading: "Parlons de votre entreprise.",
    body: "Une question sur Diwan, besoin d'aide pour l'installer, ou un projet sur mesure en tête : écrivez-nous avec vos mots. Nous répondons en général sous un jour ouvré. Pour un projet sur mesure, la première visite est gratuite.",
    whatsapp: "WhatsApp",
    form: {
      name: "Nom",
      namePlaceholder: "Votre nom complet",
      contact: "E-mail ou numéro WhatsApp",
      contactPlaceholder: "vous@entreprise.com ou +222 …",
      message: "Message",
      optional: "facultatif",
      messagePlaceholder: "Par exemple : nous notons chaque vente dans un cahier et nous comptons la caisse à la main tous les soirs.",
      hint: "Votre nom et un moyen de vous joindre suffisent. Ajoutez un message seulement si vous le souhaitez.",
      submit: "Envoyer le message",
      sending: "Envoi…",
      errorSend: "L'envoi a échoué. Réessayez, ou joignez-nous directement par e-mail ou sur WhatsApp.",
      successTitle: "Message bien reçu.",
      successBody: "Merci. Nous répondons en général sous un jour ouvré. Si c'est urgent, écrivez-nous sur WhatsApp.",
      sendAnother: "Envoyer un autre message",
      errorName: "Veuillez saisir votre nom.",
      errorContactEmpty: "Indiquez un e-mail ou un numéro WhatsApp pour que nous puissions vous répondre.",
      errorContactInvalid: "Cela ne ressemble ni à un e-mail ni à un numéro de téléphone. Pouvez-vous vérifier ?",
    },
  },

  footer: {
    tagline: "Les logiciels de gestion des entreprises mauritaniennes : Diwan pour les commerces, Mizan pour la comptabilité, et du sur-mesure quand votre activité sort du cadre.",
    product: "Produit",
    company: "Entreprise",
    connect: "Nous joindre",
    brand: "OUAQT",
    rights: "Tous droits réservés.",
    terms: "Licence et conditions",
    privacy: "Politique de confidentialité",
  },

  notFound: {
    heading: "Nous ne trouvons pas cette page.",
    body: "Elle a peut-être changé d'adresse. Revenez à l'accueil, ou dites-nous ce que vous cherchiez.",
    cta: "Retour à l'accueil",
  },

  projects: {
    "gmm-mining": {
      metaTitle: "GMM : le rapprochement passé de 4 heures à 25 minutes",
      metaDescription: "Un suivi des blocs en trois langues qui a ramené le rapprochement quotidien de quatre heures à vingt-cinq minutes, sur le site de la mine.",
      title: "GMM Suivi des blocs & rapprochement",
      summary: "Un suivi des blocs en trois langues qui a ramené le rapprochement quotidien de quatre heures à vingt-cinq minutes.",
      description: "Chaque jour, GMM passait quatre heures à rapprocher les mouvements de blocs à la main. Nous avons remplacé ce travail par un système construit autour de la façon dont les équipes de terrain travaillent déjà, dans les trois langues qu'elles utilisent.",
      client: "GMM · Mines",
      problem: "Rapprocher les mouvements de blocs de la journée prenait quatre heures, à la main, entre carnets papier et tableurs. Les équipes écrivaient en français, en arabe ou en anglais selon qui était de service, et rien ne concordait vraiment en fin de journée.",
      solution: "Un système de suivi et de rapprochement construit autour de la routine réelle des équipes. Il fonctionne dans les trois langues dès le premier jour, parce que c'est ainsi que les équipes notent déjà leurs données. Nous avons repris des années de registres, pour que l'équipe démarre avec tout son historique et non avec un système vide.",
      tags: [
        "Rapprochement",
        "Français, arabe, anglais",
        "Anciens registres repris",
      ],
      tools: [
        "Organisé autour des registres de blocs de GMM",
        "Des années d'historique reprises",
        "Écrans en français, en arabe et en anglais",
        "Installé pour GMM seul",
      ],
      results: [
        "Rapprochement quotidien ramené de 4 heures à 25 minutes",
        "90 % de temps de rapprochement en moins, confirmé par GMM",
        "Utilisé en français, en arabe et en anglais par des équipes mixtes",
      ],
    },
    "pharmacy-pos": {
      metaTitle: "Logiciel de pharmacie : registres remplis tout seuls",
      metaDescription: "Une caisse de pharmacie qui remplit les registres de médicaments à la place du personnel. Le même logiciel se crée maintenant en ligne, en une minute.",
      title: "Caisse & registres de pharmacie",
      summary: "Une caisse de pharmacie qui remplit toute seule les registres de médicaments, pour que le personnel arrête de les retaper.",
      description: "Tenir les registres de médicaments, c'était des heures de la même saisie chaque jour. Le système les remplit maintenant à partir de l'historique de la pharmacie, et le personnel ne s'occupe plus que des cas particuliers.",
      client: "Pharmacie indépendante",
      problem: "Le personnel passait des heures chaque jour à saisir les registres à la main, en retapant sans cesse les mêmes informations produit. Chaque saisie était une chance de plus d'inscrire un mauvais chiffre dans un registre qui doit être juste.",
      solution: "Une caisse qui remplit les registres de médicaments à partir des saisies passées. Le logiciel prend en charge la répétition, et le personnel garde les cas particuliers et les décisions, la partie qui demande vraiment une personne.",
      tags: [
        "Caisse",
        "Registres remplis automatiquement",
        "Stock",
      ],
      tools: [
        "Organisé autour des registres de la pharmacie",
        "Des années d'historique reprises",
        "Registres remplis à partir des saisies passées",
        "Installé pour cette pharmacie seule",
      ],
      results: [
        "Deux à trois heures de saisie gagnées chaque jour, plus de 60 heures par mois",
        "Plus de 90 % d'erreurs de saisie en moins",
        "Registres remplis à partir de l'historique de la pharmacie",
      ],
    },
    "hotel-operations": {
      metaTitle: "Facturation d'hôtel : taxes et commissions calculées",
      metaDescription: "Une facturation d'hôtel où le logiciel calcule les taxes et les commissions sur chaque facture, au lieu de les reprendre à la main.",
      title: "Facturation & exploitation hôtelière",
      summary: "Une facturation d'hôtel où le logiciel calcule les taxes et les commissions sur chaque facture.",
      description: "Calculer les taxes et les commissions à la main causait sans cesse des erreurs de facturation. Le système applique les règles de l'hôtel, de la même façon, sur chaque facture.",
      client: "Hôtel · Hôtellerie",
      problem: "Les taxes et les commissions sur plusieurs services étaient calculées à la main. Des calculs minutieux et répétitifs sur chaque ligne de chaque facture, et une source régulière d'erreurs.",
      solution: "Un système de facturation et d'exploitation qui suit les vraies règles de taxes et de commissions de l'hôtel, pour que chaque ligne soit calculée de la même façon, quelle que soit la personne à la réception.",
      tags: [
        "Facturation",
        "Taxes & commissions",
        "Exploitation au quotidien",
      ],
      tools: [
        "Organisé autour des registres de l'hôtel",
        "Facturation qui suit les règles de l'hôtel",
        "Des années d'historique reprises",
        "Installé pour cet hôtel seul",
      ],
      results: [
        "Plus de 90 % d'erreurs de facturation en moins",
        "Environ deux heures de calcul en moins par jour à la réception, près de 50 heures par mois",
        "Taxes et commissions appliquées de la même façon sur chaque ligne",
      ],
    },
    "transport-manifests": {
      metaTitle: "Manifestes de transport préparés automatiquement",
      metaDescription: "Des manifestes de contrôle préparés à partir des données du voyage, au lieu d'une heure de paperasse avant chaque départ.",
      title: "Manifestes de transport & points de contrôle",
      summary: "Des manifestes de contrôle préparés à partir des données du voyage, au lieu d'une heure de paperasse avant chaque départ.",
      description: "Chaque voyage demandait environ une heure de paperasse avant que le véhicule puisse partir. Le système prépare maintenant ces documents à partir des informations que la société a déjà.",
      client: "Opérateur de transport",
      problem: "Chaque voyage demandait près d'une heure de travail à la main pour préparer les manifestes de contrôle. Ces documents doivent être exacts pour qu'un véhicule puisse partir, et ils étaient refaits à la main à chaque fois.",
      solution: "Un système qui prépare les manifestes à partir des informations de voyage et de chargement déjà saisies. Avant le départ, le personnel vérifie les documents au lieu de les rédiger.",
      tags: [
        "Points de contrôle",
        "Manifestes",
        "Voyages",
      ],
      tools: [
        "Organisé autour des registres de voyages de la société",
        "Manifestes préparés automatiquement",
        "Des années d'historique reprises",
        "Installé pour cette société seule",
      ],
      results: [
        "Paperasse avant départ ramenée d'une heure par voyage à quelques minutes",
        "Plus de 90 % d'erreurs de paperasse en moins aux points de contrôle",
        "Manifestes construits à partir des informations déjà dans le système",
      ],
    },
    "school-operations": {
      metaTitle: "SchoolOS : élèves, frais et présences au même endroit",
      metaDescription: "Un seul système pour les élèves, les enseignants, les frais, les présences et la boutique de l'école, qui fonctionne sans internet.",
      title: "SchoolOS, dossiers élèves et scolarité",
      summary: "Un seul système pour les élèves, les enseignants, les frais, les présences et la boutique de l'école, qui fonctionne sans internet sur les ordinateurs de l'école.",
      description: "Un groupe scolaire privé suivait les inscriptions, les frais, les présences et les ventes de la boutique dans des registres et des tableurs séparés. SchoolOS réunit tout au même endroit, sur les ordinateurs que le personnel utilise déjà.",
      client: "Écoles Al-Baraka · Éducation",
      problem: "Les dossiers des élèves, les frais, les présences et la caisse de la boutique étaient chacun tenus ailleurs. Pour répondre à une question simple, comme savoir quelles familles devaient encore des frais, il fallait recouper plusieurs registres à la main. Et les présences n'étaient à jour que jusqu'à la dernière recopie.",
      solution: "Un seul système pour les élèves, les enseignants, les frais, les présences, les finances et la caisse de la boutique. Il s'installe sur les ordinateurs de l'école et y garde ses données, donc il continue de fonctionner quand internet coupe. Sur un campus où l'on ne peut pas compter sur la connexion, ça compte.",
      tags: [
        "Dossiers élèves",
        "Frais de scolarité",
        "Présences",
      ],
      tools: [
        "Installé sur les ordinateurs de l'école",
        "Données gardées dans l'école",
        "Fonctionne sans internet",
        "Installé pour ce groupe scolaire seul",
      ],
      results: [
        "Deux à trois heures d'administratif gagnées chaque jour, plus de 60 heures par mois",
        "Plus de 90 % d'erreurs en moins sur les frais et les présences",
        "Fonctionne sans internet sur les ordinateurs de l'école",
      ],
    },
    "restaurant-pos": {
      metaTitle: "Caisse restaurant, café et boulangerie",
      metaDescription: "Une caisse pensée pour le vrai rythme de la salle, au service à table comme au comptoir. Bientôt disponible dans Diwan, d'OUAQT.",
      title: "Caisse restaurant & café",
      summary: "Une caisse pensée pour le vrai rythme de la salle, au service à table comme au comptoir de la boulangerie.",
      description: "Les commandes, la cuisine et la recette du jour étaient suivies à trois endroits différents. La caisse réunit tout et s'adapte au rythme de chaque établissement.",
      client: "Restaurant, café & boulangerie",
      problem: "Les commandes, la cuisine et la recette du jour étaient tenues séparément. Des tickets papier, un tiroir-caisse, et un tableur à faire concorder à la fermeture. Rien ne tombait juste tant que quelqu'un ne s'asseyait pas pour tout vérifier.",
      solution: "Une caisse faite pour cette entreprise, qui couvre les commandes, la cuisine et le rapport du jour, réglée pour chaque établissement. Y compris le comptoir de la boulangerie, où les produits et le rythme n'ont rien à voir avec le service à table.",
      tags: [
        "Caisse",
        "Commandes cuisine",
        "Rapport du jour",
      ],
      tools: [
        "Organisé autour de la carte et des ventes du restaurant",
        "Écrans de caisse pour le personnel",
        "Rapport des ventes du jour",
        "Installé pour cette entreprise seule",
      ],
      results: [
        "Comptage de fermeture ramené de plus d'une heure à quelques minutes chaque soir",
        "La recette correspond à la caisse sans vérification à la main, plus de 90 % d'erreurs en moins",
        "Commandes, cuisine et rapports du jour dans un seul système",
      ],
    },
  },


  companyHome: {
    eyebrow: "Diwan · Mizan",
    heading: "Les logiciels de gestion des entreprises mauritaniennes, du petit commerce à la grande société.",
    body: "Nos logiciels tournent sur vos propres ordinateurs, même sans internet, en français et en arabe, avec les moyens de paiement d'ici. Diwan pour les commerces, Mizan pour la gestion commerciale et la comptabilité, et des systèmes sur mesure quand votre activité sort du cadre.",
    primary: "Nos produits",
    secondary: "Parler à notre équipe",
    facts: ["Essai gratuit", "Téléphone ou ordinateur", "Fonctionne sans internet", "Vos données restent chez vous"],
    productsEyebrow: "Nos produits",
    productsHeading: "Un logiciel pour chaque type d'entreprise.",
    productsBody: "Un commerce a besoin d'une caisse et d'un stock. Une société a besoin de factures et d'une comptabilité. Chacun a son logiciel, conçu ici et soutenu par la même équipe.",
    ctaHeading: "Parlons de votre entreprise.",
    ctaBody: "Dites-nous comment vous travaillez aujourd'hui. Nous vous dirons quel logiciel vous convient, ou ce que nous pouvons construire pour vous.",
    ctaPrimary: "Voir nos produits",
    ctaWhatsapp: "Écrire sur WhatsApp",
  },
  productsPage: {
    eyebrow: "Produits",
    heading: "Deux logiciels, un pour chaque type d'entreprise.",
    intro: "Diwan installe le logiciel de votre métier en quelques minutes. Mizan tient la comptabilité d'une entreprise, du devis au bilan. Les deux tournent sur vos propres ordinateurs, même sans internet.",
    diwan: {
      tagline: "Pour les commerces et les petites entreprises",
      body: "Pharmacie, restaurant, boulangerie, boutique, hôtel, transport ou stock. Choisissez votre métier, répondez à quelques questions et téléchargez votre logiciel avec votre nom et vos produits déjà dedans.",
      discover: "Découvrir Diwan",
      download: "Télécharger Diwan",
    },
    mizan: {
      tagline: "Pour les entreprises : gestion commerciale et comptabilité",
      body: "Devis, bons de livraison, factures, achats, stock, caisse et banque, avec les écritures comptables passées pour vous. Simple à utiliser chaque jour, avec Bankily, Masrvi et les autres applications de paiement déjà dedans.",
      discover: "Découvrir Mizan",
      download: "Télécharger Mizan",
    },
  },

  mizanPage: {
    chip: "Écritures comptables automatiques",
    eyebrow: "Mizan, par OUAQT",
    heading: "La gestion commerciale et la comptabilité des entreprises, simples au quotidien.",
    intro: "Mizan réunit le travail de tous les jours d'une entreprise dans un seul logiciel : ce que vous vendez, ce que vous achetez, votre stock, votre trésorerie et votre comptabilité. Votre comptable y retrouve les documents et les états qu'il connaît déjà. Tout reste sur votre ordinateur.",
    download: "Télécharger Mizan",
    demo: "Essayer la démo",
    reassurance: ["Windows et Mac", "Fonctionne sans internet", "Vos données restent chez vous", "Français, arabe et anglais"],
    impact: [
      { value: "Un seul logiciel", label: "Ventes, achats, stock, trésorerie et comptabilité" },
      { value: "Sans internet", label: "Tout tourne sur votre ordinateur" },
      { value: "Chez vous", label: "Vos chiffres ne quittent pas votre ordinateur" },
      { value: "Deux modes", label: "Gestion pour le patron, Comptable pour le comptable" },
      { value: "Paiements d'ici", label: "Bankily, Masrvi, Sedad et les autres" },
    ],
    startEyebrow: "Pour commencer",
    startHeading: "Prêt à facturer le jour même.",
    startSteps: [
      { title: "Téléchargez Mizan", body: "Installez-le sur votre ordinateur Windows ou Mac. Il n'a pas besoin d'internet pour fonctionner." },
      { title: "Créez votre entreprise", body: "Son nom, son pays, sa devise et sa TVA. Le plan comptable se met en place tout seul : mauritanien ou SYSCOHADA." },
      { title: "Faites votre première facture", body: "Ajoutez un client et vos articles, puis facturez. L'écriture comptable et le stock suivent d'eux-mêmes." },
    ],
    demoEyebrow: "Démo en direct",
    demoHeading: "Essayez-le ici. C'est le vrai logiciel.",
    demoBody: "Ouvrez un devis, transformez-le en facture, encaissez par Bankily, puis regardez la balance. Ce que vous voyez ici est Mizan, avec une entreprise d'exemple.",
    demoNote: "Données d'exemple, pour essayer sans rien risquer.",
    faqEyebrow: "Questions",
    faqHeading: "Ce qu'on nous demande sur Mizan.",
    faq: [
      { q: "Mizan a-t-il besoin d'internet ?", a: "Non. Mizan tourne entièrement sur votre ordinateur. Internet ne sert qu'à le télécharger et à l'activer." },
      { q: "Sur quels ordinateurs marche-t-il ?", a: "Sur Windows et sur Mac. Le même logiciel, avec les mêmes écrans." },
      { q: "Mon comptable peut-il travailler dessus ?", a: "Oui. Le mode Comptable lui ouvre les journaux, le grand livre, la balance, le bilan et le compte de résultat, alimentés par tout ce que l'entreprise enregistre." },
      { q: "Puis-je gérer plusieurs entreprises ?", a: "Oui. Un même ordinateur peut tenir plusieurs entreprises, chacune avec ses propres comptes." },
      { q: "Puis-je reprendre mes clients et mes articles ?", a: "Oui, depuis un fichier Excel. Vous pouvez aussi exporter vos listes et vos états vers Excel." },
      { q: "Où sont gardées mes données ?", a: "Sur votre ordinateur, et nulle part ailleurs. Mizan fait une copie de sauvegarde que vous pouvez garder sur une clé USB." },
    ],
    faqPrice: { q: "Combien coûte Mizan ?", a: "{activation} à l'activation, puis {monthly} par mois. Un seul prix pour toute l'entreprise." },
    ctaHeading: "Votre comptabilité, enfin simple.",
    ctaBody: "Téléchargez Mizan, ou écrivez-nous : nous vous montrons comment il s'adapte à votre entreprise.",
    ctaWhatsapp: "Écrire sur WhatsApp",
    featuresHeading: "Ce que fait Mizan",
    features: [
      { title: "Ventes et achats", body: "Devis, bon de commande, bon de livraison, facture et avoir, chacun transformé dans le suivant en un clic. La même chaîne côté fournisseurs." },
      { title: "Clients et fournisseurs", body: "Conditions de paiement, plafond de crédit, soldes, factures en retard et relevés, avec une relance envoyée sur WhatsApp." },
      { title: "Stock", body: "Biens et services, prix et TVA, stock minimum, mouvements et inventaire. Les bons de livraison et de réception font bouger le stock pour vous." },
      { title: "Caisse, banque et applications de paiement", body: "La caisse, la banque et chaque application comme un compte à part : Bankily, Masrvi, Sedad et les autres. Un règlement peut solder plusieurs factures." },
      { title: "Comptabilité", body: "Journaux, grand livre, balance, bilan et compte de résultat simplifiés. Chaque facture passe son écriture, et une écriture ne se modifie jamais : elle se contre-passe." },
      { title: "Fait pour ici", body: "L'ouguiya, le plan comptable mauritanien et le SYSCOHADA pour le Sénégal et le Mali. Français, arabe et anglais, import et export Excel." },
    ],
    modesHeading: "Deux façons d'y entrer",
    modes: [
      { title: "Mode Gestion", body: "Pour le patron et son équipe. Factures, règlements et stock, sans un seul débit ni crédit à l'écran." },
      { title: "Mode Comptable", body: "Pour le comptable. Les journaux, les grands livres et la balance, alimentés par tout ce que l'entreprise enregistre." },
    ],
    priceHeading: "Tarif",
    activation: "À l'activation, une fois",
    monthly: "Par mois",
    priceNote: "Un seul prix pour toute l'entreprise, quelle que soit sa taille.",
    priceSoon: "Le tarif sera annoncé très bientôt.",
    downloadHeading: "Télécharger Mizan",
    windows: "Télécharger pour Windows",
    mac: "Télécharger pour Mac",
    soon: "Le téléchargement de Mizan ouvre très bientôt. Écrivez-nous sur WhatsApp et nous vous l'enverrons dès sa sortie.",
    stepsHeading: "Pour commencer",
    steps: [
      "Téléchargez Mizan et installez-le sur votre ordinateur.",
      "Payez l'activation par Bankily ou une autre application de paiement.",
      "Envoyez-nous le reçu sur WhatsApp et nous activons votre Mizan.",
    ],
    activate: "Activer Mizan sur WhatsApp",
    whatsappMessage: "Bonjour, je souhaite activer Mizan.",
  },
};
