/* PHARE — parcours 72 heures et parcours MNA (7 étapes). */
(function () {
  "use strict";
  window.PHARE = window.PHARE || {};

  window.PHARE.parcours72 = [
    {
      id: "today",
      title: { fr: "Aujourd'hui", en: "Today", ar: "اليوم" },
      items: [
        {
          fr: "Je dois dormir.",
          en: "I need to sleep.",
          ar: "أحتاج إلى النوم.",
          act: "aide",
        },
        {
          fr: "Je dois manger.",
          en: "I need to eat.",
          ar: "أحتاج إلى الأكل.",
          act: "aide",
        },
        {
          fr: "Je dois être en sécurité.",
          en: "I need to be safe.",
          ar: "أحتاج إلى الأمان.",
          act: "sea",
        },
        {
          fr: "Je dois dire que je suis mineur.",
          en: "I need to say that I am a minor.",
          ar: "أحتاج إلى قول إنني قاصر.",
          act: "minor",
        },
        {
          fr: "Je dois demander un interprète.",
          en: "I need to ask for an interpreter.",
          ar: "أحتاج إلى طلب مترجم.",
          act: "card",
          id: 1,
        },
      ],
    },
    {
      id: "tomorrow",
      title: { fr: "Demain", en: "Tomorrow", ar: "غدًا" },
      items: [
        {
          fr: "Je garde mes papiers.",
          en: "I keep my papers.",
          ar: "أحتفظ بوثائقي.",
          act: "docs",
        },
        {
          fr: "Je note les noms et les dates.",
          en: "I write down names and dates.",
          ar: "أدوّن الأسماء والتواريخ.",
          act: "docs",
        },
        {
          fr: "Je comprends l'évaluation.",
          en: "I understand the assessment.",
          ar: "أفهم التقييم.",
          act: "module",
          id: "mod-02",
        },
        {
          fr: "Je demande qui peut m'aider.",
          en: "I ask who can help me.",
          ar: "أسأل من يمكنه مساعدتي.",
          act: "module",
          id: "mod-01",
        },
      ],
    },
    {
      id: "week",
      title: { fr: "Cette semaine", en: "This week", ar: "هذا الأسبوع" },
      items: [
        {
          fr: "Je comprends la décision.",
          en: "I understand the decision.",
          ar: "أفهم القرار.",
          act: "module",
          id: "mod-02",
        },
        {
          fr: "Je sais quoi faire si on me dit majeur.",
          en: "I know what to do if they say I am an adult.",
          ar: "أعرف ماذا أفعل إذا قالوا إنني بالغ.",
          act: "major",
        },
        {
          fr: "Je pense à l'école, à la santé, à l'asile si besoin.",
          en: "I think about school, health and asylum if needed.",
          ar: "أفكر في المدرسة والصحة واللجوء إذا لزم.",
          act: "rights",
        },
        {
          fr: "Je garde un contact fiable.",
          en: "I keep a reliable contact.",
          ar: "أحتفظ بجهة اتصال موثوقة.",
          act: "where",
        },
      ],
    },
  ];

  window.PHARE.parcoursMna = [
    {
      n: 1,
      title: {
        fr: "Je rencontre quelqu'un",
        en: "I meet someone",
        ar: "ألتقي بشخص",
      },
      desc: {
        fr: "Maraude, accueil de jour : où trouver de l'aide.",
        en: "Outreach team, day centre: where to find help.",
        ar: "فريق ميداني، مركز نهاري: أين تجد المساعدة.",
      },
      module: "mod-01",
    },
    {
      n: 2,
      title: {
        fr: "Je suis mis à l'abri",
        en: "I am sheltered",
        ar: "أُوضع في مكان آمن",
      },
      desc: {
        fr: "Accueil provisoire d'urgence : hébergement, repas, interprète.",
        en: "Temporary emergency care: shelter, meals, interpreter.",
        ar: "استقبال طارئ مؤقت: مبيت، طعام، مترجم.",
      },
      module: "mod-01",
    },
    {
      n: 3,
      title: {
        fr: "On évalue mon âge et ma situation",
        en: "My age and situation are assessed",
        ar: "يُقيَّم عمري ووضعي",
      },
      desc: {
        fr: "Entretien, documents, interprète, durée, droit de dire ce que tu comprends.",
        en: "Interview, documents, interpreter, duration, right to say what you understand.",
        ar: "مقابلة، وثائق، مترجم، مدة، حق قول ما تفهمه.",
      },
      module: "mod-02",
    },
    {
      n: 4,
      title: {
        fr: "Le département décide",
        en: "The department decides",
        ar: "الإدارة تقرر",
      },
      desc: {
        fr: "Décision du président du département : ce qu'elle peut dire.",
        en: "Decision of the department president: what it can say.",
        ar: "قرار رئيس الإدارة: ما يمكن أن يقوله.",
      },
      module: "mod-02",
    },
    {
      n: 5,
      title: {
        fr: "Si on me refuse",
        en: "If I am refused",
        ar: "إذا رُفض طلبي",
      },
      desc: {
        fr: "Saisir le juge des enfants, garder tes papiers, demander un avocat.",
        en: "Ask the children's judge, keep your papers, ask for a lawyer.",
        ar: "اللجوء إلى قاضي الأطفال، الاحتفاظ بوثائقك، طلب محامٍ.",
      },
      module: "mod-03",
    },
    {
      n: 6,
      title: { fr: "Je suis protégé", en: "I am protected", ar: "أنا محمي" },
      desc: {
        fr: "Prise en charge par l'ASE, hébergement, école, référent.",
        en: "Care by child welfare (ASE), shelter, school, case worker.",
        ar: "رعاية من ASE، مبيت، مدرسة، مرافق.",
      },
      module: "mod-05",
    },
    {
      n: 7,
      title: {
        fr: "Je prépare mes 18 ans",
        en: "I prepare for 18",
        ar: "أستعد لسن 18",
      },
      desc: {
        fr: "Titre de séjour, accompagnement jeune majeur, démarches à commencer tôt.",
        en: "Residence permit, young adult support, steps to start early.",
        ar: "إقامة، مرافقة الشباب البالغين، إجراءات تبدأ مبكرًا.",
      },
      module: "mod-06",
    },
  ];
})();
