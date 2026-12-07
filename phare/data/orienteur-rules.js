/* PHARE — orienteur « Ma situation » : 5 questions, règles sans verdict.
   Aucune sortie n'est une phrase de statut d'âge (test H-4). */
(function () {
  "use strict";
  window.PHARE = window.PHARE || {};

  window.PHARE.orienteurQuestions = [
    {
      id: "age",
      q: {
        fr: "Quel âge as-tu ?",
        en: "How old are you?",
        ar: "كم عمرك؟",
      },
      options: [
        {
          value: "under18",
          pic: "🧒",
          label: { fr: "Moins de 18 ans", en: "Under 18", ar: "أقل من 18 سنة" },
        },
        {
          value: "adult",
          pic: "🧑",
          label: {
            fr: "18 ans ou plus",
            en: "18 or older",
            ar: "18 سنة أو أكثر",
          },
        },
        {
          value: "unknown",
          pic: "❓",
          label: { fr: "Je ne sais pas", en: "I don't know", ar: "لا أعرف" },
        },
      ],
    },
    {
      id: "alone",
      q: {
        fr: "Es-tu avec un parent ou un adulte responsable ?",
        en: "Are you with a parent or a responsible adult?",
        ar: "هل أنت مع أحد والديك أو شخص بالغ مسؤول؟",
      },
      options: [
        {
          value: "with",
          pic: "👨‍👩‍👦",
          label: {
            fr: "Oui, avec un adulte",
            en: "Yes, with an adult",
            ar: "نعم، مع شخص بالغ",
          },
        },
        {
          value: "alone",
          pic: "🧍",
          label: {
            fr: "Non, je suis seul",
            en: "No, I am alone",
            ar: "لا، أنا وحدي",
          },
        },
        {
          value: "unknown",
          pic: "❓",
          label: { fr: "Je ne sais pas", en: "I don't know", ar: "لا أعرف" },
        },
      ],
    },
    {
      id: "sleep",
      q: {
        fr: "Où dors-tu ce soir ?",
        en: "Where are you sleeping tonight?",
        ar: "أين تنام الليلة؟",
      },
      options: [
        {
          value: "outside",
          pic: "🌙",
          label: {
            fr: "Dehors ou nulle part",
            en: "Outside or nowhere",
            ar: "في الخارج أو لا مكان",
          },
        },
        {
          value: "shelter",
          pic: "🛏️",
          label: { fr: "Dans un abri", en: "In a shelter", ar: "في مأوى" },
        },
        {
          value: "unknown",
          pic: "❓",
          label: { fr: "Je ne sais pas", en: "I don't know", ar: "لا أعرف" },
        },
      ],
    },
    {
      id: "told",
      q: {
        fr: "Qu'est-ce qu'on t'a dit ?",
        en: "What have you been told?",
        ar: "ماذا قيل لك؟",
      },
      options: [
        {
          value: "nothing",
          pic: "🤷",
          label: {
            fr: "Rien de clair",
            en: "Nothing clear",
            ar: "لا شيء واضح",
          },
        },
        {
          value: "major",
          pic: "🚫",
          label: {
            fr: "Que je suis majeur",
            en: "That I am an adult",
            ar: "أنني بالغ",
          },
        },
        {
          value: "unknown",
          pic: "❓",
          label: { fr: "Je ne sais pas", en: "I don't know", ar: "لا أعرف" },
        },
      ],
    },
    {
      id: "need",
      q: {
        fr: "De quoi as-tu besoin d'abord ?",
        en: "What do you need first?",
        ar: "ماذا تحتاج أولًا؟",
      },
      options: [
        {
          value: "safety",
          pic: "🛡️",
          label: {
            fr: "Être en sécurité",
            en: "To be safe",
            ar: "أن أكون آمنًا",
          },
        },
        {
          value: "stay",
          pic: "🏠",
          label: {
            fr: "Rester en France",
            en: "To stay in France",
            ar: "البقاء في فرنسا",
          },
        },
        {
          value: "continue",
          pic: "🧭",
          label: {
            fr: "Continuer ma route",
            en: "To continue my journey",
            ar: "متابعة طريقي",
          },
        },
        {
          value: "health",
          pic: "🩺",
          label: { fr: "Me soigner", en: "To get care", ar: "العلاج" },
        },
        {
          value: "unknown",
          pic: "❓",
          label: { fr: "Je ne sais pas", en: "I don't know", ar: "لا أعرف" },
        },
      ],
    },
  ];

  /* Sorties possibles : module, card, emergency, category (lieux), screen, link. */
  window.PHARE.orienteurRules = [
    {
      when: { age: "under18", alone: "alone", sleep: "outside" },
      show: [
        { kind: "screen", id: "aide" },
        { kind: "module", id: "mod-01" },
        { kind: "card", id: "card-01" },
        { kind: "category", id: "day" },
      ],
    },
    {
      when: { told: "major" },
      show: [
        { kind: "module", id: "mod-03" },
        { kind: "category", id: "legal" },
        { kind: "screen", id: "docs" },
        { kind: "card", id: "card-05" },
        { kind: "card", id: "card-06" },
      ],
    },
    {
      when: { need: "safety" },
      show: [
        { kind: "module", id: "mod-08" },
        { kind: "emergency", id: "num-119" },
        { kind: "emergency", id: "num-17" },
        { kind: "emergency", id: "num-112" },
        { kind: "card", id: "card-08" },
      ],
    },
    {
      when: { need: "stay" },
      show: [
        { kind: "module", id: "mod-06" },
        { kind: "screen", id: "parcours" },
      ],
    },
    {
      when: { need: "continue" },
      show: [
        { kind: "module", id: "mod-09" },
        { kind: "emergency", id: "num-196" },
        { kind: "emergency", id: "num-112" },
        { kind: "screen", id: "sea" },
      ],
    },
    {
      when: { need: "health" },
      show: [
        { kind: "module", id: "mod-04" },
        { kind: "category", id: "health" },
        { kind: "card", id: "card-07" },
      ],
    },
    {
      when: { age: "adult" },
      show: [
        { kind: "screen", id: "adult" },
        { kind: "link", id: "calais-now" },
        { kind: "category", id: "sleep" },
      ],
    },
    {
      when: {},
      show: [
        { kind: "screen", id: "aide" },
        { kind: "module", id: "mod-01" },
        { kind: "emergency", id: "num-119" },
      ],
    },
  ];
})();
