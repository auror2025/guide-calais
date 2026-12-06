/* PHARE - CONTENUS DES DROITS (v0).
   Tous les modules sont au statut "a_valider" : relecture juridique obligatoire
   avant publication. Le texte reste en francais simple ; les traductions
   seront ajoutees apres relecture par un locuteur. */
window.PHARE_RIGHTS = {
  modules: [
    {
      id: "m1",
      n: 1,
      t: "Je suis mineur : qu'est-ce que ça change ?",
      key: "En France, un enfant seul doit être protégé, quelle que soit sa nationalité.",
      points: [
        "La protection de l'enfance s'applique à tout mineur isolé.",
        "Pendant l'évaluation de ton âge, tu es présumé mineur.",
        "Tu as droit à un interprète.",
        "Tu as le droit d'être entendu et de dire ce que tu comprends.",
      ],
      ask: [
        "Un endroit pour dormir.",
        "À manger.",
        "Des soins.",
        "Un interprète.",
      ],
      help: [
        { label: "La maraude", kind: "cat", value: "legal" },
        { label: "Le 119", tel: "119" },
        { label: "Les permanences juridiques", kind: "cat", value: "legal" },
      ],
      legal: "Textes à vérifier avec le relecteur juridique.",
      status: "a_valider",
    },
    {
      id: "m2",
      n: 2,
      t: "Le parcours pas à pas",
      key: "Voici les étapes, de la première rencontre à tes 18 ans.",
      points: [
        "Chaque étape est une fiche.",
        "Tu peux revenir en arrière à tout moment.",
        "Personne ne peut te promettre une décision.",
      ],
      ask: ["Demander où tu en es.", "Demander un interprète."],
      help: [
        { label: "Les permanences juridiques", kind: "cat", value: "legal" },
      ],
      status: "a_valider",
    },
    {
      id: "m3",
      n: 3,
      t: "On me dit que je ne suis pas mineur",
      key: "Tu peux contester cette décision.",
      points: [
        "Tu peux saisir le juge des enfants.",
        "Garde tous tes documents, même en photo.",
        "Note les dates et les noms.",
        "Demande un avocat.",
        "Un examen osseux ne peut se faire que sur décision du juge, avec ton accord.",
        "Le doute doit profiter à la personne.",
      ],
      ask: [
        "Parler au juge des enfants.",
        "Garder une copie de tes papiers.",
        "Demander l'aide juridictionnelle.",
      ],
      help: [
        { label: "Les permanences juridiques", kind: "cat", value: "legal" },
        { label: "Le 119", tel: "119" },
      ],
      warning:
        "Ne laisse pas passer les jours. Demande de l'aide tout de suite.",
      legal:
        "À valider : article 388 du Code civil, délais, aide juridictionnelle.",
      status: "a_valider",
    },
    {
      id: "m4",
      n: 4,
      t: "Me soigner",
      key: "Tu peux être soigné, même sans papiers.",
      points: [
        "En urgence, appelle le 15 ou le 112.",
        "La PASS à l'hôpital peut t'aider.",
        "Tu peux demander un interprète.",
        "Les soins psychologiques et l'écoute existent aussi.",
        "Vaccination et dépistage sont possibles.",
      ],
      ask: [
        "Une consultation sans payer.",
        "La confidentialité.",
        "Un interprète.",
      ],
      help: [
        { label: "Les lieux de soins", kind: "cat", value: "health" },
        { label: "Le 15", tel: "15" },
      ],
      legal: "À valider pour les dispositifs locaux.",
      status: "a_valider",
    },
    {
      id: "m5",
      n: 5,
      t: "Aller à l'école, apprendre",
      key: "Tout enfant en France a le droit d'apprendre.",
      points: [
        "Tu as droit à l'instruction.",
        "Ton niveau scolaire peut être évalué.",
        "Des cours de français existent.",
        "L'apprentissage et la formation professionnelle sont possibles.",
      ],
      ask: ["Une école.", "Des cours de français.", "Une formation."],
      help: [{ label: "Les lieux de jour", kind: "cat", value: "day" }],
      legal:
        "À valider : conditions de l'apprentissage pour un jeune pris en charge.",
      status: "a_valider",
    },
    {
      id: "m6",
      n: 6,
      t: "Demander l'asile",
      key: "Si tu as peur de rentrer dans ton pays, tu peux demander une protection.",
      points: [
        "Un administrateur ad hoc t'accompagne si tu es mineur.",
        "L'OFPRA examine la demande.",
        "Tu seras reçu en entretien, avec un interprète.",
        "Ton éducateur peut t'aider.",
        "En cas de refus, un recours existe.",
      ],
      ask: ["Déposer une demande.", "Un interprète.", "Un avocat."],
      help: [
        { label: "Les permanences juridiques", kind: "cat", value: "legal" },
        { label: "Les lieux de jour", kind: "cat", value: "day" },
      ],
      legal: "À valider : réformes récentes de la procédure d'asile.",
      status: "a_valider",
    },
    {
      id: "m7",
      n: 7,
      t: "Face à la police et aux autorités",
      key: "Tu as des droits, même pendant un contrôle.",
      points: [
        "Tu as droit à un interprète.",
        "Ne signe rien sans comprendre.",
        "Dis que tu es mineur si c'est le cas.",
        "Demande un avocat ou une association.",
        "Tu peux contacter le Défenseur des droits ensuite.",
      ],
      ask: ["Un interprète.", "Un avocat.", "Garder une copie des papiers."],
      help: [
        { label: "Les permanences juridiques", kind: "cat", value: "legal" },
        { label: "Le 119", tel: "119" },
      ],
      legal: "À valider.",
      status: "a_valider",
    },
    {
      id: "m8",
      n: 8,
      t: "Violences, exploitation, traite",
      key: "Personne n'a le droit de te forcer, de te menacer ou de garder tes papiers.",
      points: [
        "Une dette de voyage ne justifie pas de te retenir.",
        "Personne ne peut confisquer tes papiers.",
        "Le travail sans paiement est interdit.",
        "Les menaces contre ta famille sont graves.",
        "Les violences sexuelles sont interdites.",
      ],
      ask: ["Être mis en sécurité.", "Parler à quelqu'un.", "Un hébergement."],
      help: [
        { label: "Le 119", tel: "119" },
        { label: "Le 17", tel: "17" },
        { label: "Le 112", tel: "112" },
      ],
      warning: "Tu n'es pas responsable. Demande de l'aide.",
      legal: "À valider : protection des victimes de traite.",
      status: "a_valider",
    },
    {
      id: "m9",
      n: 9,
      t: "La mer et la traversée",
      key: "En mer, ta vie compte. En danger, appelle le 112.",
      points: [
        "La Manche est froide, avec des courants et des navires.",
        "Au 112, dis où tu es et combien vous êtes.",
        "Précise s'il y a des enfants à bord.",
        "Décris ton état et celui des autres.",
        "Un gilet de sauvetage peut sauver une vie.",
      ],
      ask: [
        "Appeler le 112.",
        "Donner ta position.",
        "Signaler les enfants à bord.",
      ],
      help: [{ label: "Le 112", tel: "112" }],
      warning: "L'application informe. Elle ne décide pas à ta place.",
      legal: "À valider avec les acteurs du secours en mer.",
      status: "a_valider",
    },
  ],

  steps: [
    {
      n: 1,
      t: "Je rencontre quelqu'un",
      d: "Maraude, accueil de jour : où trouver de l'aide.",
    },
    {
      n: 2,
      t: "Je suis mis à l'abri",
      d: "Accueil provisoire d'urgence : hébergement, repas, interprète.",
    },
    {
      n: 3,
      t: "On évalue mon âge et ma situation",
      d: "Entretien, documents, interprète, durée, droit de dire ce que tu comprends.",
    },
    {
      n: 4,
      t: "Le département décide",
      d: "Décision du président du département : ce qu'elle peut dire.",
    },
    {
      n: 5,
      t: "Si on me refuse",
      d: "Saisir le juge des enfants, garder tes papiers, demander un avocat.",
    },
    {
      n: 6,
      t: "Je suis protégé",
      d: "Prise en charge par l'ASE, hébergement, école, référent.",
    },
    {
      n: 7,
      t: "Je prépare mes 18 ans",
      d: "Titre de séjour, accompagnement jeune majeur, démarches à commencer tôt.",
    },
  ],

  cards: [
    "Je suis mineur. Je suis seul. J'ai besoin d'être protégé.",
    "J'ai besoin d'un interprète dans ma langue.",
    "Je ne comprends pas ce papier. Je ne veux pas le signer maintenant.",
    "Je veux parler à un avocat ou à une association.",
    "Je veux contester la décision sur mon âge.",
    "J'ai besoin d'un médecin.",
    "Je suis en danger. Aidez-moi.",
    "Je n'ai pas d'endroit pour dormir ce soir.",
  ],

  glossary: [
    ["ASE", "Le service du département qui protège les enfants."],
    [
      "Mise à l'abri",
      "Un endroit sûr pour dormir et manger pendant quelques jours.",
    ],
    ["Évaluation", "Des entretiens pour savoir ton âge et si tu es seul."],
    [
      "Juge des enfants",
      "Le juge qui protège les enfants. Tu peux lui écrire.",
    ],
    [
      "Avocat",
      "Une personne qui défend tes droits. Elle peut être gratuite pour toi.",
    ],
    [
      "Administrateur ad hoc",
      "Un adulte qui t'accompagne quand tes parents ne sont pas là.",
    ],
    ["OFPRA", "Le bureau qui décide des demandes d'asile."],
    ["CNDA", "Le tribunal qui revoit une décision de l'OFPRA."],
    ["Contrat jeune majeur", "Une aide qui peut continuer après tes 18 ans."],
    [
      "Défenseur des droits",
      "Une institution qui t'aide si une administration ne respecte pas tes droits.",
    ],
  ],

  docs: [
    "Acte de naissance ou extrait, original ou photo",
    "Carte d'identité ou passeport, original ou photo",
    "Tout papier reçu en France (convocation, décision, attestation)",
    "Nom et téléphone de mon éducateur ou de mon référent",
    "Dates et lieux de mes rendez-vous importants",
    "Nom de mon avocat, s'il y en a un",
  ],
};
