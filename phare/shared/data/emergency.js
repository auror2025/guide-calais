/* Socle commun — numéros d'urgence (contrat B.4). */
(function () {
  "use strict";
  window.PHARE = window.PHARE || {};
  window.PHARE.emergency = [
    {
      id: "num-119",
      number: "119",
      action: "call",
      priorityIn: ["phare", "calais-now"],
      label: {
        fr: "Enfants en danger",
        en: "Children in danger",
        ar: "أطفال في خطر",
      },
    },
    {
      id: "num-114",
      number: "114",
      action: "sms",
      priorityIn: ["phare", "calais-now"],
      label: {
        fr: "Urgence par SMS",
        en: "Emergency by SMS",
        ar: "طوارئ عبر الرسائل",
      },
    },
    {
      id: "num-15",
      number: "15",
      action: "call",
      priorityIn: ["phare", "calais-now"],
      label: {
        fr: "SAMU, médecin",
        en: "Ambulance, doctor",
        ar: "الإسعاف، طبيب",
      },
    },
    {
      id: "num-17",
      number: "17",
      action: "call",
      priorityIn: ["phare", "calais-now"],
      label: { fr: "Police, gendarmerie", en: "Police", ar: "الشرطة" },
    },
    {
      id: "num-112",
      number: "112",
      action: "call",
      priorityIn: ["phare", "calais-now"],
      label: {
        fr: "Urgence européenne",
        en: "European emergency",
        ar: "طوارئ أوروبية",
      },
    },
    {
      id: "num-196",
      number: "196",
      action: "call",
      priorityIn: ["phare", "calais-now"],
      label: {
        fr: "Secours en mer",
        en: "Sea rescue",
        ar: "الإنقاذ في البحر",
      },
    },
    {
      id: "num-115",
      number: "115",
      action: "call",
      priorityIn: ["phare", "calais-now"],
      label: {
        fr: "Hébergement d'urgence",
        en: "Emergency shelter",
        ar: "إيواء طارئ",
      },
    },
  ];
})();
