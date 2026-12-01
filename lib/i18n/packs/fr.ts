import type { PackPagesCopy } from "./en";

/*
 * The landing page for each trade, in French.
 *
 * French is the reference: this file is written first and the other two
 * follow it. The reader is a shopkeeper in Nouakchott who has a queue in
 * front of him, so the sentences are short and every one of them says
 * something he can check.
 */
export const packPagesFr: PackPagesCopy = {
  common: {
    doesHeading: "Ce que le logiciel fait",
    previewHeading: "Les écrans, avant de décider",
    previewBody:
      "Ce sont les écrans tels qu'ils sortiront chez vous, et le reçu porte votre nom dès que vous le tapez.",
    worriesHeading: "Ce qu'on nous demande",
    closingHeading: "Téléchargez le logiciel de votre commerce",
    closingBody:
      "Choisissez votre métier et téléchargez-le. Au premier lancement, vous créez votre compte et votre commerce dedans.",
    soonHeading: "Ce métier n'est pas encore ouvert",
    soonBody: "Laissez votre numéro, nous vous prévenons le jour où il l'est.",
    pricing: "Voir les tarifs",
    otherTrades: "Les autres métiers",
    trial: "Essai gratuit de {days} jours",
    byTrade: "Logiciel par métier",
    links: {
      pharmacy: "Logiciel de pharmacie",
      shop: "Logiciel de caisse boutique",
      restaurant: "Logiciel de caisse restaurant",
      bakery: "Logiciel de boulangerie",
      warehouse: "Logiciel de gestion de stock",
      hotel: "Logiciel de gestion d'hôtel",
      transport: "Logiciel de transport",
      wash: "Logiciel de lavage auto",
      general: "Logiciel de gestion commerciale",
    },
    doesEyebrow: "Fonctions",
    previewEyebrow: "Aperçu",
    worriesEyebrow: "Questions",
  },

  pharmacy: {
    title: "Logiciel de gestion de pharmacie en Mauritanie | OUAQT",
    description:
      "Le logiciel de gestion de votre pharmacie à Nouakchott : péremption, lots, vente à la boîte ou à la plaquette, crédit clients. Sans internet, essai gratuit.",
    heading: "Le logiciel de votre pharmacie, fait à votre façon de travailler",
    intro:
      "Vous téléchargez le logiciel de pharmacie et vous repartez avec tout ce qui va avec : la vente à la boîte ou à la plaquette, les dates de péremption, les numéros de lot, et les comptes des clients qui paient plus tard. Il s'installe sur l'ordinateur du comptoir ou s'ouvre sur votre téléphone, et travaille sans internet.",
    cta: "Télécharger le logiciel de ma pharmacie",
    does: [
      {
        title: "Vendre à la boîte ou à la plaquette",
        body: "Le prix suit l'unité que vous choisissez au comptoir, et le stock bouge des deux côtés sans calcul de tête.",
      },
      {
        title: "Les dates de péremption sous les yeux",
        body: "Chaque entrée porte sa date. Le logiciel vous montre ce qui approche de la fin avant que la boîte ne reste sur l'étagère.",
      },
      {
        title: "Les numéros de lot gardés",
        body: "Le lot est enregistré avec la boîte et se retrouve plus tard, sans ouvrir un classeur.",
      },
      {
        title: "Un stock qui se tient tout seul",
        body: "Chaque vente, chaque entrée et chaque retour laissent une trace. Le stock n'est jamais un chiffre tapé à la main.",
      },
      {
        title: "Les clients qui paient à la fin du mois",
        body: "Vous ouvrez un compte, vous notez ce qui est dû, et vous voyez d'un coup d'œil qui doit quoi.",
      },
      {
        title: "La caisse du soir en une minute",
        body: "Vous comptez le tiroir, le logiciel affiche ce qu'il attendait, et l'écart se voit tout de suite.",
      },
    ],
    worries: [
      {
        question: "Et si le courant saute en pleine vente ?",
        answer:
          "La vente est écrite sur le disque avant que l'écran ne passe à la suivante. Quand l'appareil redémarre, elle est là.",
      },
      {
        question: "Est-ce que mes ventes partent quelque part ?",
        answer:
          "Seulement vers vos propres appareils. Vos ventes, votre stock et les comptes de vos clients y sont gardés. Si vous en utilisez deux, ce que l'un saisit arrive sur l'autre chiffré, par nos serveurs, qui ne peuvent pas le lire et l'effacent après livraison.",
      },
      {
        question: "Je n'ai pas le temps de saisir tous mes produits",
        answer:
          "Vous envoyez votre fichier Excel tel qu'il est, même en désordre, et le logiciel le lit. Vous vérifiez les premières lignes avant que rien ne soit gardé.",
      },
      {
        question: "Mon vendeur lit mieux l'arabe",
        answer:
          "L'écran de vente se met en arabe, en français ou en anglais. La langue du logiciel se choisit séparément de la vôtre.",
      },
    ],
  },

  restaurant: {
    title: "Logiciel de caisse pour restaurant en Mauritanie | OUAQT",
    description:
      "Logiciel de caisse pour restaurant et café en Mauritanie : les tables, les commandes ouvertes pendant le repas, le ticket de cuisine, l'addition. Essai gratuit.",
    heading: "Le logiciel de caisse de votre restaurant",
    intro:
      "Les tables de votre salle, les commandes qui restent ouvertes pendant que les clients mangent, le ticket qui part en cuisine, et l'addition à la fin. Sur l'ordinateur de la salle ou sur votre téléphone, sans internet.",
    cta: "Télécharger le logiciel de mon restaurant",
    does: [
      {
        title: "Votre salle telle qu'elle est",
        body: "Vos tables, dans vos zones : la salle, la terrasse, l'étage. Vous les retrouvez à l'écran comme vous les voyez depuis la caisse.",
      },
      {
        title: "Une commande qui reste ouverte",
        body: "Le client prend une entrée, puis un plat, puis un thé. Tout s'ajoute à la même table, et le paiement se fait une seule fois, à la fin.",
      },
      {
        title: "Le ticket de cuisine",
        body: "Ce qui est commandé sort imprimé en cuisine, avec le numéro de table, pour qu'on n'ait plus à crier d'un bout à l'autre de la salle.",
      },
      {
        title: "Qui a encaissé quoi",
        body: "Chaque serveur a son code. Le soir, vous voyez ce qui est passé par chacun.",
      },
      {
        title: "La caisse du soir",
        body: "Vous comptez le tiroir, le logiciel affiche ce qu'il attendait, et l'écart se voit tout de suite.",
      },
      {
        title: "L'addition à votre nom",
        body: "Le nom du restaurant, l'adresse et le téléphone, en français ou en arabe, sur une imprimante 80 mm.",
      },
    ],
    worries: [
      {
        question: "Et si le courant saute au milieu du service ?",
        answer:
          "Les commandes ouvertes sont écrites sur le disque à chaque ajout. Au redémarrage, les tables sont comme vous les avez laissées.",
      },
      {
        question: "Est-ce que mes chiffres partent quelque part ?",
        answer:
          "Seulement vers vos propres appareils. Ils y sont gardés, et si vous en utilisez deux, ils arrivent sur l'autre chiffrés, par nos serveurs, qui ne peuvent pas les lire et les effacent après livraison.",
      },
      {
        question: "Combien de tables peut-il tenir ?",
        answer:
          "De une à deux cents. Au-delà de vingt-quatre, elles se rangent par zone pour que l'écran reste lisible.",
      },
      {
        question: "Mes serveurs ne lisent pas le français",
        answer: "L'écran se met en arabe, en français ou en anglais, au choix.",
      },
    ],
  },

  bakery: {
    title: "Logiciel de gestion de boulangerie en Mauritanie | OUAQT",
    description:
      "Logiciel de gestion de boulangerie en Mauritanie : la production du jour, les commandes avec acompte, la vente au comptoir, le crédit des habitués. Essai gratuit.",
    heading: "Le logiciel de votre boulangerie",
    intro:
      "Ce qui est sorti du four ce matin, ce qui a été vendu, ce qui reste, et les commandes que vos clients passent à l'avance. Sur l'ordinateur de la boutique ou sur votre téléphone, sans internet.",
    cta: "Télécharger le logiciel de ma boulangerie",
    does: [
      {
        title: "La production du jour",
        body: "Vous notez ce qui sort du four. Le soir, vous voyez ce qui est parti et ce qui reste, sans recompter les plateaux.",
      },
      {
        title: "Les commandes à l'avance",
        body: "Un client commande pour vendredi et laisse un acompte. La commande et l'acompte sont notés, et le reste à payer suit jusqu'à la livraison.",
      },
      {
        title: "Les habitués qui paient à la fin du mois",
        body: "Vous ouvrez un compte, vous notez ce qui est dû, et vous voyez qui doit quoi.",
      },
      {
        title: "La vente au comptoir",
        body: "L'écran est fait pour aller vite quand il y a du monde devant : les produits du jour d'abord, le reste à côté.",
      },
      {
        title: "La caisse du soir",
        body: "Vous comptez le tiroir, le logiciel affiche ce qu'il attendait, et l'écart se voit tout de suite.",
      },
      {
        title: "Le reçu à votre nom",
        body: "Le nom de la boulangerie, l'adresse et le téléphone, en français ou en arabe.",
      },
    ],
    worries: [
      {
        question: "Et si le courant saute ?",
        answer:
          "La vente est écrite sur le disque avant que l'écran ne passe à la suivante. Quand l'appareil redémarre, elle est là.",
      },
      {
        question: "Est-ce que mes chiffres partent quelque part ?",
        answer:
          "Seulement vers vos propres appareils. Ils y sont gardés, et si vous en utilisez deux, ils arrivent sur l'autre chiffrés, par nos serveurs, qui ne peuvent pas les lire et les effacent après livraison.",
      },
      {
        question: "Mes prix changent souvent",
        answer:
          "Vous changez un prix dans le logiciel, il s'applique à la vente suivante. Il n'y a aucun fichier à nous renvoyer.",
      },
      {
        question: "Mes vendeuses lisent mieux l'arabe",
        answer: "L'écran se met en arabe, en français ou en anglais, au choix.",
      },
    ],
  },

  warehouse: {
    title: "Logiciel de gestion de stock en Mauritanie | OUAQT",
    description:
      "Logiciel de gestion de stock en Mauritanie : entrées, sorties, plusieurs emplacements, et un stock qui se tient tout seul. Sans internet, essai gratuit.",
    heading: "Le logiciel de gestion de stock de votre dépôt",
    intro:
      "Le stock de chaque emplacement se déduit des entrées et des sorties : il n'est jamais un chiffre tapé à la main. Sur votre ordinateur ou votre téléphone, sans internet.",
    cta: "Télécharger le logiciel de mon dépôt",
    does: [
      {
        title: "Les entrées et les sorties",
        body: "Chaque mouvement est noté avec sa date, sa quantité et la personne qui l'a fait. Rien ne bouge sans laisser de trace.",
      },
      {
        title: "Plusieurs emplacements",
        body: "Un dépôt ou vingt. Vous voyez le stock de chacun, et ce qui est passé de l'un à l'autre.",
      },
      {
        title: "Un stock qu'on peut expliquer",
        body: "Le stock est la somme des mouvements. Quand un chiffre vous surprend, vous remontez jusqu'à la ligne qui l'a fait bouger.",
      },
      {
        title: "L'inventaire sans arrêter le dépôt",
        body: "Vous comptez, vous saisissez ce que vous avez compté, et l'écart apparaît ligne par ligne.",
      },
      {
        title: "Les clients qui emportent maintenant et paient après",
        body: "Vous ouvrez un compte, vous notez ce qui est dû, et vous voyez qui doit quoi.",
      },
      {
        title: "Vos produits, lus depuis votre fichier",
        body: "Vous envoyez votre fichier Excel tel qu'il est et le logiciel le lit.",
      },
    ],
    worries: [
      {
        question: "Et si le courant saute ?",
        answer:
          "Le mouvement est écrit sur le disque avant que l'écran ne passe à la suite. Quand l'appareil redémarre, il est là.",
      },
      {
        question: "Est-ce que mes chiffres partent quelque part ?",
        answer:
          "Seulement vers vos propres appareils. Ils y sont gardés, et si vous en utilisez deux, ils arrivent sur l'autre chiffrés, par nos serveurs, qui ne peuvent pas les lire et les effacent après livraison.",
      },
      {
        question: "Combien de produits peut-il tenir ?",
        answer:
          "Plusieurs milliers. La recherche reste immédiate à cinq mille références.",
      },
      {
        question: "Mon magasinier lit mieux l'arabe",
        answer: "L'écran se met en arabe, en français ou en anglais, au choix.",
      },
    ],
  },

  /* Written 2026-09-23 for the new trade. For Adel's review before it goes live. */
  shop: {
    title: "Logiciel de caisse boutique et épicerie en Mauritanie | OUAQT",
    description: "Logiciel de caisse pour boutique et épicerie à Nouakchott : code-barres ou cases, stock, crédit des clients, caisse du soir. Sans internet, essai gratuit.",
    heading: "Le logiciel de caisse de votre boutique",
    intro: "Vous scannez ou vous touchez l'article, le client paie, le stock baisse tout seul. Le crédit des habitués et la caisse du soir sont au même endroit. Sur votre ordinateur ou votre téléphone, sans internet.",
    cta: "Télécharger le logiciel de ma boutique",
    does: [
      {
        title: "Vendre vite",
        body: "Le code-barres, le nom ou une case à toucher : l'article est sur le ticket en une seconde, avec la monnaie à rendre.",
      },
      {
        title: "Au poids ou à la pièce",
        body: "Le sucre au kilo, le lait à la boîte, sur le même ticket.",
      },
      {
        title: "Le stock qui se tient",
        body: "Chaque vente le baisse, chaque livraison le monte, et vous voyez ce qui manque avant qu'il ne manque.",
      },
      {
        title: "Le carnet de crédit",
        body: "Ce que chaque client doit, ligne par ligne, et ce qu'il a payé.",
      },
      {
        title: "La caisse du soir",
        body: "Vous comptez le tiroir, le logiciel affiche ce qu'il attendait, et l'écart se voit tout de suite.",
      },
      {
        title: "Bankily, Masrvi, Sedad",
        body: "Le paiement mobile est noté avec le nom de l'application, et les rapports les séparent.",
      },
    ],
    worries: [
      {
        question: "Et si le courant saute ?",
        answer: "Chaque vente est écrite sur le disque avant que l'écran ne passe à la suivante. Au redémarrage, elle est là.",
      },
      {
        question: "Est-ce que mes chiffres partent quelque part ?",
        answer: "Seulement vers vos propres appareils. Ils y sont gardés, et si vous en utilisez deux, ils arrivent sur l'autre chiffrés, par nos serveurs, qui ne peuvent pas les lire et les effacent après livraison.",
      },
      {
        question: "J'ai déjà ma liste d'articles dans Excel",
        answer: "Vous envoyez le fichier tel qu'il est, et le logiciel le lit.",
      },
    ],
  },
  /* Written 2026-09-23 for the new trade. For Adel's review before it goes live. */
  hotel: {
    title: "Logiciel de gestion d'hôtel en Mauritanie | OUAQT",
    description: "Logiciel de gestion d'hôtel et d'auberge en Mauritanie : le tableau des chambres, les réservations, l'arrivée et le départ, les extras sur la note. Essai gratuit.",
    heading: "Le logiciel de gestion de votre hôtel",
    intro: "Vos chambres sur un seul écran, libres, occupées ou à nettoyer. La réservation, l'arrivée, les extras, et la note au départ. Sur l'ordinateur de la réception ou sur votre téléphone, sans internet.",
    cta: "Télécharger le logiciel de mon hôtel",
    does: [
      {
        title: "Le tableau des chambres",
        body: "Chaque chambre avec son état : libre, occupée, réservée pour aujourd'hui, à nettoyer.",
      },
      {
        title: "Les réservations",
        body: "Le nom du client, son téléphone, sa pièce d'identité et ses dates. Une chambre ne peut pas être donnée deux fois pour la même nuit.",
      },
      {
        title: "L'avance à la réservation",
        body: "Elle est notée, elle entre dans la caisse le jour où elle est payée, et elle est déduite de la note.",
      },
      {
        title: "Les extras sur la note",
        body: "Repas, boissons, blanchisserie : ajoutés à la chambre pendant le séjour, payés au départ.",
      },
      {
        title: "La note au départ",
        body: "Les nuits comptées toutes seules, les extras, l'avance déduite, et le reçu imprimé.",
      },
      {
        title: "Le taux d'occupation",
        body: "Combien de nuits vendues sur combien possibles, et ce que chaque mois a rapporté.",
      },
    ],
    worries: [
      {
        question: "Et si le courant saute ?",
        answer: "Chaque réservation et chaque paiement sont écrits sur le disque tout de suite. Au redémarrage, tout est là.",
      },
      {
        question: "Est-ce que les données de mes clients partent quelque part ?",
        answer: "Seulement vers vos propres appareils. Elles y sont gardées, et si vous en utilisez deux, elles arrivent sur l'autre chiffrées, par nos serveurs, qui ne peuvent pas les lire et les effacent après livraison.",
      },
      {
        question: "Mon réceptionniste lit l'arabe",
        answer: "L'écran se met en arabe, en français ou en anglais, au choix.",
      },
    ],
  },
  /* Written 2026-09-23 for the new trade. For Adel's review before it goes live. */
  transport: {
    title: "Logiciel de transport et colis en Mauritanie | OUAQT",
    description: "Logiciel pour compagnie de transport en Mauritanie : départs, billets par place, colis avec leur code, liste des passagers. Sans internet, essai gratuit.",
    heading: "Le logiciel de votre compagnie de transport",
    intro: "Les départs du jour, les places vendues, les colis reçus et remis. Chaque billet et chaque colis est payé et noté. Sur l'ordinateur du guichet, sans internet.",
    cta: "Télécharger le logiciel de ma compagnie",
    does: [
      {
        title: "Les départs",
        body: "Chaque trajet avec son véhicule, son chauffeur et son heure, et combien de places il reste.",
      },
      {
        title: "Le billet par place",
        body: "Le nom du voyageur et son téléphone. Une place vendue ne peut pas l'être une deuxième fois.",
      },
      {
        title: "Les colis avec leur code",
        body: "L'expéditeur, le destinataire et un code que le destinataire donne au guichet d'arrivée.",
      },
      {
        title: "Payé au départ ou à l'arrivée",
        body: "Le colis se paie par l'expéditeur ou par le destinataire, comme vous faites déjà.",
      },
      {
        title: "La liste avant le départ",
        body: "Les passagers et les colis du trajet, imprimés pour le chauffeur.",
      },
      {
        title: "Ce que chaque ligne rapporte",
        body: "Billets et colis, trajet par trajet, jour par jour.",
      },
    ],
    worries: [
      {
        question: "Et si le courant saute ?",
        answer: "Chaque billet est écrit sur le disque avant d'être imprimé. Au redémarrage, il est là.",
      },
      {
        question: "Est-ce que mes chiffres partent quelque part ?",
        answer: "Seulement vers vos propres appareils. Ils y sont gardés, et si vous en utilisez deux, ils arrivent sur l'autre chiffrés, par nos serveurs, qui ne peuvent pas les lire et les effacent après livraison.",
      },
      {
        question: "Un voyageur annule",
        answer: "Le billet est annulé avec sa raison, la place redevient libre, et la caisse le sait.",
      },
    ],
  },
  wash: {
    title: "Logiciel de lavage auto et d'ameublement en Mauritanie | OUAQT",
    description: "Logiciel de station de lavage en Mauritanie : voitures en attente, meubles et tapis déposés, laveurs, avances, reçu et rapports. Sans internet, essai gratuit.",
    heading: "Le logiciel de votre station de lavage",
    intro: "Voitures, meubles et tapis, ou les deux : vous choisissez. Chaque lavage est noté, suivi et payé, et vous voyez ce que la journée a rapporté. Sur votre ordinateur ou votre téléphone, sans internet.",
    cta: "Télécharger le logiciel de ma station",
    does: [
      {
        title: "Voitures, meubles, ou les deux",
        body: "Vous choisissez ce que vous lavez, et le logiciel ne montre que ce qui vous sert.",
      },
      {
        title: "La file d'attente",
        body: "Chaque lavage passe de En attente à En lavage, puis à Prêt. Un coup d'œil suffit.",
      },
      {
        title: "La voiture par sa plaque",
        body: "L'immatriculation, le type de véhicule et les services choisis, aux prix que vous avez fixés.",
      },
      {
        title: "Les meubles et les tapis à rendre",
        body: "Le client, son téléphone, les pièces, la date de retour, et un ticket à lui remettre.",
      },
      {
        title: "Les avances",
        body: "L'avance est notée au dépôt et déduite au retrait. Le client ne paie que le reste.",
      },
      {
        title: "Ce que fait chaque laveur",
        body: "Les rapports montrent, laveur par laveur, le nombre de lavages et ce qu'ils ont rapporté.",
      },
    ],
    worries: [
      {
        question: "Et si le courant saute ?",
        answer: "Chaque lavage est enregistré tout de suite. Au redémarrage, il est là.",
      },
      {
        question: "Est-ce que mes chiffres partent quelque part ?",
        answer: "Seulement vers vos propres appareils. Ils y sont gardés, et si vous en utilisez deux, ils arrivent sur l'autre chiffrés, par nos serveurs, qui ne peuvent pas les lire et les effacent après livraison.",
      },
      {
        question: "Un client ne revient pas chercher son tapis",
        answer: "Le lavage reste dans la liste, avec sa date et son téléphone pour l'appeler. Son avance reste notée.",
      },
    ],
  },
  /* Written 2026-09-23 for the new trade. For Adel's review before it goes live. */
  general: {
    title: "Logiciel de gestion commerciale en Mauritanie | OUAQT",
    description: "Logiciel de gestion simple pour toute activité en Mauritanie : ventes, stock si vous en avez, dépenses, rapports du jour et du mois. Essai gratuit.",
    heading: "Ventes, stock et rapports, pour votre activité",
    intro: "Un salon, un atelier, une société de services, un petit commerce : vous vendez, vous notez vos dépenses, et vous voyez ce que la journée et le mois ont rapporté. Vous gardez seulement ce qui vous sert.",
    cta: "Télécharger le logiciel de mon activité",
    does: [
      {
        title: "Produits et services",
        body: "Une coupe, une réparation, un article : tout se vend sur le même ticket.",
      },
      {
        title: "Le stock, si vous en avez",
        body: "Vous le suivez ou vous l'éteignez. Le logiciel ne montre que ce que vous utilisez.",
      },
      {
        title: "Les dépenses",
        body: "Le loyer, l'électricité, les salaires, notés avec leur catégorie.",
      },
      {
        title: "Le rapport du jour et du mois",
        body: "Les ventes moins les dépenses, pour le jour ou pour le mois.",
      },
      {
        title: "Le carnet de crédit",
        body: "Ce que chaque client doit, et ce qu'il a payé.",
      },
      {
        title: "La caisse du soir",
        body: "Vous comptez le tiroir, le logiciel affiche ce qu'il attendait, et l'écart se voit tout de suite.",
      },
    ],
    worries: [
      {
        question: "Mon activité n'est dans aucune liste",
        answer: "C'est pour elle : vous téléchargez Diwan, et vous repartez avec un logiciel pour vendre, encaisser et suivre vos clients.",
      },
      {
        question: "Est-ce que mes chiffres partent quelque part ?",
        answer: "Seulement vers vos propres appareils. Ils y sont gardés, et si vous en utilisez deux, ils arrivent sur l'autre chiffrés, par nos serveurs, qui ne peuvent pas les lire et les effacent après livraison.",
      },
      {
        question: "Et si le courant saute ?",
        answer: "Chaque vente est écrite sur le disque avant que l'écran ne passe à la suivante.",
      },
    ],
  },
};
