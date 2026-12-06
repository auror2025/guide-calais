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
      key: "En France, si tu as moins de 18 ans et que tu es seul, tu as le droit d'être protégé. Ta nationalité n'est pas importante.",
      points: [
        "La loi protège tous les enfants seuls.",
        "Pendant qu'on vérifie ton âge, tu as le droit d'être logé et nourri. On appelle cela l'accueil provisoire.",
        "Tu as le droit d'avoir un interprète qui parle ta langue.",
        "Tu as le droit de donner ton avis et d'être écouté.",
      ],
      ask: [
        "Un endroit pour dormir en sécurité.",
        "À manger et à boire.",
        "Voir un docteur si je suis malade ou fatigué.",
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
      key: "Voici les étapes, de la rue jusqu'à tes 18 ans.",
      points: [
        "Chaque étape est importante pour ton avenir.",
        "Tu peux poser des questions sur ton dossier à tout moment.",
        'Personne ne peut te promettre que la réponse sera "oui" ou "non" à l\'avance.',
        "On peut te demander tes empreintes pour vérifier si tu as déjà demandé de l'aide ailleurs.",
      ],
      ask: [
        "Où en est mon dossier ?",
        "Est-ce que je peux avoir un interprète ?",
      ],
      help: [
        { label: "Les permanences juridiques", kind: "cat", value: "legal" },
      ],
      status: "a_valider",
    },
    {
      id: "m3",
      n: 3,
      t: "On me dit que je ne suis pas mineur (Recours)",
      key: "Si le département pense que tu es majeur (plus de 18 ans), tu as le droit de ne pas être d'accord.",
      points: [
        "Tu peux demander au juge des enfants de regarder ton dossier.",
        "Devant le juge, tu dois obligatoirement avoir un avocat. C'est gratuit pour toi.",
        "Garde bien tes papiers originaux. Fais des photos de tes documents avec ton téléphone.",
        "Le test des os (examen osseux) ne peut se faire que sur décision du juge, avec l'accord de la personne, et le doute doit profiter à la personne.",
      ],
      ask: [
        "Parler au juge des enfants.",
        "Demander un avocat gratuit.",
        "Une copie de la décision écrite pour la montrer à une association.",
      ],
      warning:
        "Ne laisse pas passer les jours. Demande de l'aide tout de suite.",
      legal:
        "À valider : article 388 du Code civil, délais, aide juridictionnelle.",
      help: [
        { label: "Les avocats", kind: "cat", value: "legal" },
        { label: "Le Défenseur des droits", kind: "cat", value: "legal" },
        { label: "Les permanences juridiques", kind: "cat", value: "legal" },
      ],
      status: "a_valider",
    },
    {
      id: "m4",
      n: 4,
      t: "Me soigner",
      key: "En France, tu as le droit d'être soigné, même si tu n'as pas d'argent ou pas de papiers.",
      points: [
        "En cas de grand danger ou d'accident, appelle le 15 ou le 112.",
        "À l'hôpital, il existe un service spécial pour t'aider : la PASS.",
        "Les médecins n'ont pas le droit de raconter ta vie à la police (secret médical).",
        "Tu peux aussi demander à parler à quelqu'un si tu es triste ou si tu as peur (psy).",
      ],
      ask: [
        "Voir un docteur gratuitement.",
        "Un interprète pour expliquer où j'ai mal.",
        "Que mes soins restent confidentiels (privés).",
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
      key: "Tous les enfants en France ont le droit d'aller à l'école pour apprendre un métier ou une langue.",
      points: [
        "L'école est obligatoire jusqu'à 16 ans et possible jusqu'à 18 ans.",
        "On va tester ton niveau pour savoir dans quelle classe te mettre.",
        "Il existe des classes spéciales pour apprendre le français (UPE2A).",
        "Tu peux faire un apprentissage (travailler et apprendre en même temps) si tu es protégé par l'ASE.",
      ],
      ask: [
        "Une inscription à l'école.",
        "Des cours pour apprendre à lire et écrire le français.",
        "Une formation pour apprendre un métier.",
      ],
      help: [
        {
          label: "Les accueils de jour pour jeunes",
          kind: "cat",
          value: "day",
        },
      ],
      legal:
        "À valider : conditions de l'apprentissage pour un jeune pris en charge.",
      status: "a_valider",
    },
    {
      id: "m6",
      n: 6,
      t: "Demander l'asile",
      key: "Si tu as peur de retourner dans ton pays parce que tu es en danger, tu peux demander la protection de la France.",
      points: [
        "Un adulte spécial (Administrateur Ad Hoc) va t'aider pour faire les papiers.",
        "L'OFPRA (le bureau de l'asile) va t'inviter à un entretien.",
        "Tu devras raconter ton histoire. Un interprète sera là pour t'aider.",
        "Si l'OFPRA dit non, tu peux faire un recours avec un avocat.",
      ],
      ask: [
        "Déposer une demande d'asile.",
        "Avoir mon Administrateur Ad Hoc avec moi.",
        "Un avocat.",
      ],
      help: [
        {
          label: "Les associations spécialisées (France Terre d'Asile, etc.)",
          kind: "cat",
          value: "legal",
        },
        { label: "Ton éducateur", kind: "cat", value: "day" },
      ],
      legal: "À valider : réformes récentes de la procédure d'asile.",
      status: "a_valider",
    },
    {
      id: "m7",
      n: 7,
      t: "Face à la police et aux autorités",
      key: "La police peut te contrôler, mais tu as des droits que les policiers doivent respecter.",
      points: [
        'Dis tout de suite : "Je suis mineur" (moins de 18 ans).',
        "Ne signe jamais un papier si tu ne comprends pas tout ce qui est écrit.",
        "Tu as le droit à un interprète gratuit.",
        "Tu as le droit de demander à parler à un avocat ou à une association.",
      ],
      ask: ["Un interprète.", "Un avocat.", "Garder une copie des papiers."],
      help: [
        { label: "Les avocats", kind: "cat", value: "legal" },
        { label: "Le Défenseur des droits", kind: "cat", value: "legal" },
      ],
      legal: "À valider.",
      status: "a_valider",
    },
    {
      id: "m8",
      n: 8,
      t: "Violences, exploitation, traite",
      key: "Personne n'a le droit de te forcer à travailler, de te menacer ou de te toucher sans ton accord.",
      points: [
        "Si quelqu'un garde tes papiers ou ton téléphone pour te forcer à faire des choses, c'est interdit par la loi.",
        "Même si tu as une dette de voyage, personne n'a le droit de te maltraiter.",
        "Si tu es victime, tu ne seras pas puni par la police pour avoir demandé de l'aide.",
        "Les violences sexuelles sont des crimes graves.",
      ],
      ask: [
        "Être caché et protégé dans un endroit sûr.",
        "Parler à un adulte en qui j'ai confiance.",
        "Déposer une plainte.",
      ],
      warning: "Tu n'es pas responsable. Demande de l'aide.",
      legal: "À valider : protection des victimes de traite.",
      help: [
        { label: "Le 3919 (violences faites aux femmes)", tel: "3919" },
        { label: "Le 119 (enfants en danger)", tel: "119" },
        { label: "Le 17 (Police)", tel: "17" },
        { label: "Le Défenseur des droits", kind: "cat", value: "legal" },
      ],
      status: "a_valider",
    },
    {
      id: "m9",
      n: 9,
      t: "La mer et la traversée",
      key: "La mer est très dangereuse. Ta vie est plus importante que tout.",
      points: [
        "L'eau est très froide et il y a beaucoup de courants.",
        "Si le bateau est en danger, n'attends pas. Appelle les secours.",
        "Le numéro d'urgence en mer est le 196. C'est plus rapide que le 112.",
        "Si tu as une radio VHF, utilise le Canal 16.",
      ],
      ask: [
        "Appeler le 196.",
        "Donner ta position GPS (avec ton téléphone).",
        'Dire aux secours : "Il y a des enfants à bord".',
      ],
      warning: "L'application informe. Elle ne décide pas à ta place.",
      legal: "À valider avec les acteurs du secours en mer.",
      help: [
        { label: "Le CROSS maritime", kind: "cat", value: "emergency" },
        { label: "Le 196 (urgence en mer)", tel: "196" },
        { label: "Le 112 (numéro d'urgence)", tel: "112" },
      ],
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
