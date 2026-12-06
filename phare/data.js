/* PHARE - ANNUAIRE PARTAGE (v0). Genere depuis data.js de Calais Now.
   A migrer vers shared/data/ a l etape S3. */
window.PHARE_DATA = {
  v: "2026-12",
  until: "2026-12-31",
  src: "Guide des Nouveaux Arrivants - Calais - decembre 2026",
  P: {
    et: {
      n: "BD des Justes (English Toilets)",
      ad: "36B Rue du Beau Marais, 62100 Calais",
      la: 50.943076,
      lo: 1.899636,
    },
    me: {
      n: "Quai de la Meuse",
      ad: "Centre-ville, 62100 Calais",
      la: 50.955764,
      lo: 1.857071,
    },
    mo: {
      n: "Quai de la Moselle",
      ad: "4 Rue Mollien, 62100 Calais",
      la: 50.954868,
      lo: 1.857705,
    },
    r1: {
      n: "Roundabout 1",
      ad: "Cliniques du Virval, 62100 Calais",
      la: 50.941293,
      lo: 1.898737,
    },
    r2: {
      n: "Roundabout 2 (Hopital)",
      ad: "Calais",
      la: 50.939998,
      lo: 1.895815,
    },
    au: {
      n: "Auchan (Coquelles)",
      ad: "135 Rue de Bergnieulles, 62231 Sangatte",
      la: 50.9455,
      lo: 1.805917,
      far: 1,
    },
    hu: {
      n: "Rue des Huttes",
      ad: "222 Rte de Gravelines, 62100 Calais",
      la: 50.966028,
      lo: 1.894917,
    },
    mu: {
      n: "Rue des Mouettes",
      ad: "224-428 Rue des Mouettes, 62100 Calais",
      la: 50.965902,
      lo: 1.899407,
    },
    gare: {
      n: "Gare de Calais Ville",
      ad: "46 Av. du President Wilson, 62100 Calais",
      la: 50.953446,
      lo: 1.851006,
    },
    fo: {
      n: "Fontinettes",
      ad: "Calais",
    },
    sc: {
      n: "Secours Catholique",
      ad: "39 Rue de Moscou, 62100 Calais",
      la: 50.958656,
      lo: 1.857728,
    },
    pa: {
      n: "PASS",
      ad: "1601 Bd des Justes, 62100 Calais",
    },
    re: {
      n: "La Ressourcerie",
      ad: "262 Rue des Huttes, 62100 Calais",
      la: 50.967166,
      lo: 1.894401,
    },
    co: {
      n: "Coallia (SPADA)",
      ad: "1 All. du Chargement, 59660 Villeneuve-d'Ascq",
    },
    caes: {
      n: "CAES",
      ad: "224 Rte de Gravelines, 62100 Calais",
      la: 50.964452,
      lo: 1.896131,
    },
    mer: {
      n: "Maison d'Entraide et de Ressources",
      ad: "3 Rue de Croy, 62100 Calais",
      la: 50.959301,
      lo: 1.853367,
    },
    cfc: {
      n: "Conteneurs CFC",
      ad: "Plusieurs sites a Calais",
      la: 50.955111,
      lo: 1.856258,
    },
    hro: {
      n: "Equipe HRO (maraudes)",
    },
    rwc: {
      n: "Refugee Women's Centre (mobile)",
    },
    msfdc: {
      n: "MSF Day Center",
    },
    out: {
      n: "Maraudes / sites de vie",
    },
    off: {
      n: "Service sans adresse fixe",
    },
    bus: {
      n: "Reseau SITAC",
    },
    s115: {
      n: "SAMU 115 (telephone)",
    },
  },
  S: [
    {
      i: 1,
      p: "r1",
      c: "food",
      o: "Salam",
      l: ["Petit-dejeuner (Salam)", "Breakfast (Salam)", "فطور (سلام)"],
      d: [
        "Petit-dejeuner distribue par Salam. Ordre de passage 1. Couvertures et produits d'hygiene sur demande.",
        "Breakfast by Salam. Queue number 1. Blankets and hygiene products on request.",
        "فطور من منظمة سلام. رقم الدور 1. بطانيات ومستلزمات نظافة عند الطلب.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          ap: 1,
        },
      ],
    },
    {
      i: 2,
      p: "r1",
      c: "food",
      o: "La Vie Active",
      l: ["Petit-dejeuner", "Breakfast", "فطور"],
      d: [
        "Petit-dejeuner de La Vie Active.",
        "Breakfast by La Vie Active.",
        "فطور من لا في أكتيف.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          a: "10:15",
        },
      ],
    },
    {
      i: 3,
      p: "r1",
      c: "food",
      o: "La Vie Active",
      l: ["Repas", "Meal", "وجبة"],
      d: [
        "Repas de La Vie Active.",
        "Meal by La Vie Active.",
        "وجبة من لا في أكتيف.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          a: "14:00",
        },
      ],
    },
    {
      i: 4,
      p: "au",
      c: "food",
      o: "La Vie Active",
      l: ["Petit-dejeuner", "Breakfast", "فطور"],
      d: [
        "Petit-dejeuner de La Vie Active. Auchan est loin du centre-ville.",
        "Breakfast by La Vie Active. Auchan is far from the town centre.",
        "فطور من لا في أكتيف. أوشان بعيد عن وسط المدينة.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          a: "09:00",
          b: "11:00",
        },
      ],
    },
    {
      i: 5,
      p: "au",
      c: "food",
      o: "La Vie Active",
      l: ["Dejeuner", "Lunch", "غداء"],
      d: [
        "Dejeuner de La Vie Active.",
        "Lunch by La Vie Active.",
        "غداء من لا في أكتيف.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          a: "14:00",
          b: "16:30",
        },
      ],
    },
    {
      i: 6,
      p: "mu",
      c: "food",
      o: "Salam",
      l: ["Petit-dejeuner (Salam)", "Breakfast (Salam)", "فطور (سلام)"],
      d: [
        "Petit-dejeuner Salam. Ordre de passage 4. Couvertures et hygiene sur demande.",
        "Salam breakfast. Queue number 4. Blankets and hygiene on request.",
        "فطور سلام. رقم الدور 4. بطانيات ومستلزمات نظافة عند الطلب.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          ap: 1,
        },
      ],
    },
    {
      i: 7,
      p: "mu",
      c: "food",
      o: "La Vie Active",
      l: ["Petit-dejeuner", "Breakfast", "فطور"],
      d: [
        "Petit-dejeuner de La Vie Active.",
        "Breakfast by La Vie Active.",
        "فطور من لا في أكتيف.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          a: "09:00",
          b: "11:00",
        },
      ],
    },
    {
      i: 8,
      p: "mu",
      c: "food",
      o: "La Vie Active",
      l: ["Dejeuner", "Lunch", "غداء"],
      d: [
        "Dejeuner de La Vie Active.",
        "Lunch by La Vie Active.",
        "غداء من لا في أكتيف.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          a: "14:00",
          b: "16:00",
        },
      ],
    },
    {
      i: 9,
      p: "hu",
      c: "food",
      o: "Salam",
      l: ["Petit-dejeuner (Salam)", "Breakfast (Salam)", "فطور (سلام)"],
      d: [
        "Petit-dejeuner Salam. Ordre de passage 3.",
        "Salam breakfast. Queue number 3.",
        "فطور سلام. رقم الدور 3.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          ap: 1,
        },
      ],
    },
    {
      i: 10,
      p: "gare",
      c: "food",
      o: "Salam",
      l: ["Petit-dejeuner (Salam)", "Breakfast (Salam)", "فطور (سلام)"],
      d: [
        "Petit-dejeuner Salam a la gare. Ordre de passage 1.",
        "Salam breakfast at the station. Queue number 1.",
        "فطور سلام في المحطة. رقم الدور 1.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          ap: 1,
        },
      ],
    },
    {
      i: 11,
      p: "et",
      c: "food",
      o: "RCK",
      l: ["Repas chaud", "Hot meal", "وجبة ساخنة"],
      d: [
        "Repas chaud de RCK, du lundi au vendredi.",
        "Hot meal by RCK, Monday to Friday.",
        "وجبة ساخنة من RCK من الاثنين إلى الجمعة.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5],
          a: "15:45",
          b: "17:00",
        },
      ],
    },
    {
      i: 12,
      p: "mo",
      c: "food",
      o: "Salam",
      l: ["Petit-dejeuner (Salam)", "Breakfast (Salam)", "فطور (سلام)"],
      d: [
        "Petit-dejeuner Salam au Quai de la Moselle. Ordre de passage 2.",
        "Salam breakfast at Quai de la Moselle. Queue number 2.",
        "فطور سلام في رصيف موسيل. رقم الدور 2.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          ap: 1,
        },
      ],
    },
    {
      i: 13,
      p: "me",
      c: "food",
      o: "RCK",
      l: ["Repas chaud", "Hot meal", "وجبة ساخنة"],
      d: [
        "Repas chaud RCK. Pas de distribution les 21, 23 et 25 decembre.",
        "RCK hot meal. No distribution on 21, 23 and 25 December.",
        "وجبة ساخنة من RCK. لا توزيع في 21 و23 et 25 décembre.",
      ],
      x: ["2026-12-21", "2026-12-23", "2026-12-25"],
      s: [
        {
          d: [1, 3, 5],
          a: "12:45",
          b: "13:45",
        },
      ],
    },
    {
      i: 14,
      p: "fo",
      c: "food",
      o: "Salam",
      l: ["Petit-dejeuner (Salam)", "Breakfast (Salam)", "فطور (سلام)"],
      d: [
        "Petit-dejeuner Salam aux Fontinettes. Ordre de passage 6.",
        "Salam breakfast at Fontinettes. Queue number 6.",
        "فطور سلام في فونتينيت. رقم الدور 6.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          ap: 1,
        },
      ],
    },
    {
      i: 15,
      p: "r2",
      c: "water",
      o: "La Vie Active",
      l: ["Jerricans d'eau", "Jerry cans", "جركانات ماء"],
      d: [
        "Distribution d'eau. Apportez votre jerrican.",
        "Water distribution. Bring your own jerry can.",
        "توزيع ماء. أحضر جركان الماء الخاص بك.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          a: "09:00",
          b: "11:30",
        },
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          a: "14:00",
          b: "18:00",
        },
      ],
    },
    {
      i: 16,
      p: "au",
      c: "water",
      o: "La Vie Active",
      l: ["Jerricans d'eau", "Jerry cans", "جركانات ماء"],
      d: [
        "Distribution d'eau a Auchan. Apportez votre jerrican.",
        "Water distribution at Auchan. Bring your own jerry can.",
        "توزيع ماء في أوشان. أحضر جركان الماء الخاص بك.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          a: "09:00",
          b: "11:30",
        },
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          a: "14:00",
          b: "16:00",
        },
      ],
    },
    {
      i: 17,
      p: "hu",
      c: "water",
      o: "La Vie Active",
      l: ["Jerricans d'eau", "Jerry cans", "جركانات ماء"],
      d: [
        "Distribution d'eau a Rue des Huttes. Apportez votre jerrican.",
        "Water distribution at Rue des Huttes. Bring your own jerry can.",
        "توزيع ماء في شارع هوت. أحضر جركان الماء الخاص بك.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          a: "09:00",
          b: "11:00",
        },
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          a: "14:00",
          b: "16:00",
        },
      ],
    },
    {
      i: 18,
      p: "cfc",
      c: "water",
      o: "CFC",
      l: ["Conteneurs d'eau", "Water containers", "خزانات ماء"],
      d: [
        "Conteneurs CFC sur plusieurs sites : Pegasus, Hyppogriffe, BMX, Jean Bouin, centre-ville, Bd des Justes, H3, H2. Appelez le +33 6 05 88 38 19 si le conteneur est vide. Savon, sacs-poubelle et ruban disponibles. Apportez votre jerrican.",
        "CFC containers at several sites: Pegasus, Hyppogriffe, BMX, Jean Bouin, town centre, Bd des Justes, H3, H2. Call +33 6 05 88 38 19 if the container is empty. Soap, bin bags and tape available. Bring your own jerry can.",
        "خزانات CFC في عدة مواقع: بيغاسوس، هيبوغريف، BMX، جان بوان، وسط المدينة، بولفار دي جوست، H3، H2. اتصل بـ +33 6 05 88 38 19 إذا كان الخزان فارغا. صابون وأكياس قمامة وشريط لاصق متوفرة. أحضر جركان الماء الخاص بك.",
      ],
      t: "+33605883819",
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          na: 1,
        },
      ],
    },
    {
      i: 19,
      p: "hu",
      c: "toilet",
      o: "Ville de Calais",
      grp: "toilets",
      l: ["Toilettes", "Toilets", "مراحيض"],
      d: [
        "Toilettes a Rue des Huttes, 222 Rte de Gravelines. Horaires non precises.",
        "Toilets at Rue des Huttes, 222 Rte de Gravelines. Times not specified.",
        "مراحيض في شارع هوت، 222 طريق غرافلين. الأوقات غير محددة.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          na: 1,
        },
      ],
    },
    {
      i: 20,
      p: "et",
      c: "toilet",
      o: "Ville de Calais",
      grp: "toilets",
      l: [
        "Toilettes (English Toilets)",
        "Toilets (English Toilets)",
        "مراحيض (English Toilets)",
      ],
      d: [
        "Toilettes au 36B Rue du Beau Marais. Horaires non precises.",
        "Toilets at 36B Rue du Beau Marais. Times not specified.",
        "مراحيض في 36B شارع بو ماريه. الأوقات غير محددة.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          na: 1,
        },
      ],
    },
    {
      i: 21,
      p: "au",
      c: "shower",
      o: "La Vie Active",
      u: "m",
      l: ["Bus douches (hommes)", "Shower bus (men)", "حافلة استحمام (رجال)"],
      d: [
        "Douches pour les hommes. Bus gratuit depuis les sites.",
        "Showers for men. Free bus from the living sites.",
        "حمامات للرجال. حافلة مجانية من مواقع السكن.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5],
          a: "08:30",
          b: "12:00",
        },
      ],
    },
    {
      i: 22,
      p: "hu",
      c: "shower",
      o: "La Vie Active",
      u: "m",
      l: ["Bus douches (hommes)", "Shower bus (men)", "حافلة استحمام (رجال)"],
      d: [
        "Douches pour les hommes. Bus gratuit.",
        "Showers for men. Free bus.",
        "حمامات للرجال. حافلة مجانية.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5],
          a: "08:30",
          b: "12:00",
        },
      ],
    },
    {
      i: 23,
      p: "r2",
      c: "shower",
      o: "La Vie Active",
      u: "m",
      l: ["Bus douches (hommes)", "Shower bus (men)", "حافلة استحمام (رجال)"],
      d: [
        "Douches pour les hommes au Roundabout 2.",
        "Showers for men at Roundabout 2.",
        "حمامات للرجال في دوار 2.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5],
          a: "08:30",
          b: "12:00",
        },
      ],
    },
    {
      i: 24,
      p: "sc",
      c: "shower",
      o: "La Vie Active",
      u: "w",
      l: [
        "Douches femmes & enfants",
        "Showers women & children",
        "حمامات نساء وأطفال",
      ],
      d: [
        "Douches femmes et enfants. Tous les sites La Vie Active l'apres-midi. Un van peut venir vous chercher au Secours Catholique avant 14h30. Savon, shampooing, sous-vetements et nourriture sur place.",
        "Showers for women and children. All La Vie Active sites in the afternoon. A van can pick you up at Secours Catholique before 14:30. Soap, shampoo, underwear and food available.",
        "حمامات للنساء والأطفال. جميع مواقع لا في أكتيف بعد الظهر. يمكن لحافلة أن تقلكم من سوكور كاتوليك قبل 14:30. صابون وشامبو وملابس داخلية وطعام في المكان.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5],
          a: "14:00",
        },
      ],
    },
    {
      i: 25,
      p: "et",
      c: "charge",
      o: "CHIP",
      w: 1,
      l: [
        "Recharge & informations (CHIP)",
        "Charging & information (CHIP)",
        "شحن ومعلومات (CHIP)",
      ],
      d: [
        "Recharge telephone, informations et WiFi avec CHIP.",
        "Phone charging, information and WiFi with CHIP.",
        "شحن الهاتف ومعلومات وواي فاي avec CHIP.",
      ],
      g: ["wifi", "chargeTag"],
      s: [
        {
          d: [1],
          a: "10:30",
          b: "13:00",
        },
        {
          d: [3],
          a: "14:30",
          b: "16:30",
        },
        {
          d: [4],
          a: "10:30",
          b: "16:30",
        },
        {
          d: [5],
          a: "10:30",
          b: "13:00",
        },
      ],
    },
    {
      i: 26,
      p: "et",
      c: "charge",
      o: "Secours Catholique",
      l: ["Recharge telephone", "Phone charging", "شحن الهاتف"],
      d: [
        "Recharge telephone avec le Secours Catholique.",
        "Phone charging with Secours Catholique.",
        "شحن الهاتف مع سوكور كاتوليك.",
      ],
      g: ["chargeTag"],
      s: [
        {
          d: [2],
          a: "10:00",
          b: "12:00",
        },
      ],
    },
    {
      i: 27,
      p: "et",
      c: "charge",
      o: "Care4Calais",
      w: 1,
      l: [
        "Recharge, coiffure, anglais",
        "Charging, haircut, English",
        "شحن، حلاقة، إنجليزية",
      ],
      d: [
        "Recharge, coiffure, boissons chaudes, WiFi et cours d'anglais avec Care4Calais.",
        "Charging, haircut, hot drinks, WiFi and English classes with Care4Calais.",
        "شحن وحلاقة ومشروبات ساخنة وواي فاي ودروس إنجليزية avec Care4Calais.",
      ],
      g: ["wifi", "hair", "tea", "english"],
      s: [
        {
          d: [2],
          a: "14:00",
          b: "17:00",
        },
        {
          d: [4],
          a: "14:00",
          b: "17:00",
        },
        {
          d: [6],
          a: "14:00",
          b: "17:00",
        },
      ],
    },
    {
      i: 28,
      p: "et",
      c: "charge",
      o: "Croix-Rouge",
      l: ["Recharge telephone", "Phone charging", "شحن الهاتف"],
      d: [
        "Recharge telephone avec la Croix-Rouge.",
        "Phone charging with the Red Cross.",
        "شحن الهاتف avec la Croix-Rouge.",
      ],
      g: ["chargeTag"],
      s: [
        {
          d: [3],
          a: "10:45",
          b: "12:45",
        },
      ],
    },
    {
      i: 29,
      p: "me",
      c: "charge",
      o: "Care4Calais",
      w: 1,
      l: [
        "Recharge, coiffure, boissons",
        "Charging, haircut, drinks",
        "شحن، حلاقة، مشروبات",
      ],
      d: [
        "Recharge, coiffure, boissons chaudes et WiFi avec Care4Calais.",
        "Charging, haircut, hot drinks and WiFi with Care4Calais.",
        "شحن وحلاقة ومشروبات ساخنة وواي فاي avec Care4Calais.",
      ],
      g: ["wifi", "hair", "tea"],
      s: [
        {
          d: [7],
          a: "14:00",
          b: "17:00",
        },
      ],
    },
    {
      i: 30,
      p: "sc",
      c: "charge",
      o: "Secours Catholique",
      w: 1,
      l: ["Recharge telephone", "Phone charging", "شحن الهاتف"],
      d: [
        "Recharge telephone au centre de jour.",
        "Phone charging at the day centre.",
        "شحن الهاتف في المركز النهاري.",
      ],
      g: ["wifi", "chargeTag"],
      s: [
        {
          d: [1, 3, 5],
          a: "13:30",
          b: "17:00",
        },
      ],
    },
    {
      i: 31,
      p: "pa",
      c: "health",
      o: "PASS",
      l: ["Consultation medicale", "Medical consultation", "استشارة طبية"],
      d: [
        "Consultations medicales gratuites. Ni argent ni papiers necessaires.",
        "Free medical appointments. No money or documents needed.",
        "استشارات طبية مجانية. لا حاجة الى مال ou papiers.",
      ],
      g: ["free", "noDocs"],
      s: [
        {
          d: [1, 2, 3, 4, 5],
          a: "09:00",
          b: "12:00",
        },
        {
          d: [1, 2, 3, 4, 5],
          a: "13:30",
          b: "16:30",
        },
      ],
    },
    {
      i: 32,
      p: "pa",
      c: "health",
      o: "PASS",
      l: ["Dentiste", "Dentist", "طبيب أسنان"],
      d: [
        "Dentiste. 10 patients par jour, arrivez tot. Le PDF indique les 3, 10, 17 et 24 novembre : dates a confirmer.",
        "Dentist. 10 patients per day, arrive early. The PDF lists 3, 10, 17 and 24 November: dates to confirm.",
        "طبيب أسنان. 10 patients par jour, arrivez tot. Le PDF indique les 3, 10, 17 et 24 novembre : dates a confirmer.",
      ],
      s: [
        {
          d: [2],
          a: "08:30",
          b: "12:00",
        },
        {
          d: [2],
          a: "13:30",
          b: "16:00",
        },
      ],
    },
    {
      i: 33,
      p: "pa",
      c: "health",
      o: "PASS",
      l: ["Gynecologue", "Gynaecologist", "طبيب نساء"],
      d: [
        "Consultations gynecologiques, contraception, depistage IST, frottis, pose et retrait de sterilet et implant, traitement post-exposition. Pas d'echographie.",
        "Gynaecological check-ups, contraception, STI screening, smear tests, IUD and implant insertion and removal, post-exposure treatment. No ultrasound scans.",
        "فحوص نسائية، منع حمل، فحص الأمراض المنقولة جنسيا، مسحة، تركيب وإزالة اللولب والغرسة،治疗 post-exposition. Pas d'echographie.",
      ],
      s: [
        {
          d: [4],
          a: "13:30",
          b: "16:30",
        },
      ],
    },
    {
      i: 34,
      p: "pa",
      c: "health",
      o: "PASS",
      l: ["Assistante sociale", "Social worker", "مساعدة اجتماعية"],
      d: [
        "Permanence de l'assistante sociale du PASS.",
        "PASS social worker.",
        "مسistance sociale du PASS.",
      ],
      s: [
        {
          d: [1, 3, 4],
          a: "14:00",
          b: "16:00",
        },
      ],
    },
    {
      i: 35,
      p: "pa",
      c: "health",
      o: "PASS",
      l: ["Psychologue", "Psychologist", "طبيب نفسي"],
      d: [
        "Psychologue au PASS. 6 rendez-vous par jour. Arabe, anglais, francais.",
        "Psychologist at PASS. 6 appointments per day. Arabic, English, French.",
        "طبيب نفسي au PASS. 6 rendez-vous par jour. Arabe, anglais, francais.",
      ],
      s: [
        {
          d: [4, 5],
          a: "09:30",
          b: "16:30",
        },
      ],
    },
    {
      i: 36,
      p: "sc",
      c: "health",
      o: "MSF",
      l: ["Psychologue (MSF)", "Psychologist (MSF)", "طبيب نفسي (MSF)"],
      d: [
        "Permanence psychologue MSF au Secours Catholique, cote femmes et familles.",
        "MSF psychologist at Secours Catholique, women and families side.",
        "طبيب نفسي من MSF au Secours Catholique, côté femmes et familles.",
      ],
      s: [
        {
          d: [3],
          a: "13:30",
          b: "16:30",
        },
      ],
    },
    {
      i: 37,
      p: "et",
      c: "health",
      o: "MSF",
      l: ["Atelier sante mentale", "Mental health workshop", "ورشة صحة نفسية"],
      d: [
        "Atelier sante mentale de MSF.",
        "MSF mental health workshop.",
        "ورشة santé mentale de MSF.",
      ],
      s: [
        {
          d: [2],
          a: "10:30",
          b: "12:00",
        },
      ],
    },
    {
      i: 38,
      p: "et",
      c: "health",
      o: "FAST",
      l: ["Premiers soins", "First aid", "إسعافات أولية"],
      d: [
        "Premiers soins : plaies, brulures, blessures et maladies legeres. Orientation vers le PASS si necessaire.",
        "Basic medical treatment: wounds, burns, injuries and minor illnesses. Referral to PASS if needed.",
        "إسعافات أولية: plaies, brulures, blessures et maladies legeres. Orientation vers le PASS si nécessaire.",
      ],
      s: [
        {
          d: [2],
          a: "14:00",
          b: "16:30",
        },
        {
          d: [6],
          a: "14:00",
          b: "16:30",
        },
      ],
    },
    {
      i: 39,
      p: "mo",
      c: "health",
      o: "FAST",
      l: ["Premiers soins", "First aid", "إسعافات أولية"],
      d: [
        "Premiers soins le dimanche au Quai de la Moselle.",
        "First aid on Sunday at Quai de la Moselle.",
        "إسعافات أولية يوم الأحد في رصيف موسيل.",
      ],
      s: [
        {
          d: [7],
          a: "14:00",
          b: "16:30",
        },
      ],
    },
    {
      i: 40,
      p: "out",
      c: "health",
      o: "FAST",
      l: ["Maraude premiers soins", "First aid outreach", "جولة إسعافات أولية"],
      d: [
        "Maraude FAST autour de Hyppogriffe, Fontinettes, Pegasus, BMX et Rue des Huttes.",
        "FAST outreach around Hyppogriffe, Fontinettes, Pegasus, BMX and Rue des Huttes.",
        "جولة FAST autour de Hyppogriffe, Fontinettes, Pegasus, BMX et Rue des Huttes.",
      ],
      s: [
        {
          d: [4],
          a: "10:00",
          b: "16:30",
        },
      ],
    },
    {
      i: 41,
      p: "out",
      c: "health",
      o: "Croix-Rouge",
      l: ["Maraude infirmiere", "Nurse outreach", "جولة تمريض"],
      d: [
        "Maraude infirmiere de la Croix-Rouge a BMX, Hyppogriffe et Jean Bouin.",
        "Red Cross nurse outreach at BMX, Hyppogriffe and Jean Bouin.",
        "جولة تمريض من الصليب الأحمر في BMX et Hyppogriffe et Jean Bouin.",
      ],
      s: [
        {
          d: [2],
          ap: 1,
        },
      ],
    },
    {
      i: 42,
      p: "sc",
      c: "health",
      o: "FAST",
      l: ["Permanence infirmiere", "Nurse service", "خدمة تمريض"],
      d: [
        "Permanence infirmiere FAST au Secours Catholique, cote hommes.",
        "FAST nurse at Secours Catholique, men side.",
        "خدمة تمريض FAST au Secours Catholique, côté hommes.",
      ],
      s: [
        {
          d: [1, 3],
          a: "13:30",
          b: "17:00",
        },
      ],
    },
    {
      i: 43,
      p: "sc",
      c: "health",
      o: "MSF",
      l: [
        "Information & soutien MSF",
        "MSF information & support",
        "معلومات ودعم MSF",
      ],
      d: [
        "Information, accompagnement vers les structures medicales et sociales, consultations psychologiques et groupes de parole. MSF oriente aussi vers le PASS.",
        "Information, support to medical and social services, psychological consultations and talking groups. MSF also refers to PASS.",
        "معلومات ومرافقة الى les services médicaux et sociaux, consultations psychologiques et groupes de parole. MSF oriente aussi vers le PASS.",
      ],
      t: "+33761338046",
      s: [
        {
          d: [1, 2, 3, 4, 5],
          na: 1,
        },
      ],
    },
    {
      i: 44,
      p: "et",
      c: "cloth",
      o: "Care4Calais",
      u: "c",
      l: [
        "Vetements femmes & enfants",
        "Clothes women & children",
        "ملابس نساء وأطفال",
      ],
      d: [
        "Ensembles de vetements complets pour femmes et enfants, par cycles. Pas de commande specifique.",
        "Full clothing sets for women and children, in cycles. No specific requests.",
        "مجموعات ملابس كاملة للنساء والأطفال، على دفعات. لا طلبات خاصة.",
      ],
      s: [
        {
          d: [2],
          a: "14:00",
          b: "17:00",
        },
      ],
    },
    {
      i: 45,
      p: "et",
      c: "cloth",
      o: "Care4Calais",
      u: "m",
      l: ["Vetements hommes", "Clothes men", "ملابس رجال"],
      d: [
        "Ensembles de vetements complets pour hommes, par cycles. Pas de commande specifique.",
        "Full clothing sets for men, in cycles. No specific requests.",
        "مجموعات ملابس كاملة للرجال، على دفعات. لا طلبات خاصة.",
      ],
      s: [
        {
          d: [6],
          a: "14:00",
          b: "17:00",
        },
      ],
    },
    {
      i: 46,
      p: "mo",
      c: "cloth",
      o: "Care4Calais",
      l: ["Vetements pour tous", "Clothes for everyone", "ملابس للجميع"],
      d: [
        "Distribution de vetements pour tous. Boissons chaudes, coiffure, couture, reparation de velos, jeux et cours d'anglais.",
        "Clothing distribution for everyone. Hot drinks, haircuts, sewing, bike repairs, games and English classes.",
        "توزيع ملابس للجميع. مشروبات ساخنة وحلاقة وخياطة وإصلاح دراجات وألعاب ودروس إنجليزية.",
      ],
      g: ["tea", "hair", "sewing", "bike", "english", "games"],
      s: [
        {
          d: [7],
          a: "14:00",
          b: "17:00",
        },
      ],
    },
    {
      i: 47,
      p: "sc",
      c: "cloth",
      o: "La Capuche",
      l: ["Tentes (WhatsApp)", "Tents (WhatsApp)", "خيام (واتساب)"],
      d: [
        "Tentes via WhatsApp. Telephone disponible lundi, mercredi et vendredi. Liste d'attente. L'equipe La Capuche est au Secours Catholique pour les questions.",
        "Tents via WhatsApp. Phone available Monday, Wednesday and Friday. Waiting list. The La Capuche team is at Secours Catholique for questions.",
        "خيام عبر واتساب. الهاتف متاح الاثنين والأربعاء والجمعة. liste d'attente. Équipe La Capuche au Secours Catholique pour les questions.",
      ],
      t: "+33620355250",
      s: [
        {
          d: [1, 3, 5],
          a: "13:30",
          b: "17:00",
        },
      ],
    },
    {
      i: 48,
      p: "caes",
      c: "sleep",
      o: "CAES (Etat)",
      l: ["Bus hebergement CAES", "CAES shelter bus", "حافلة إيواء CAES"],
      d: [
        "Bus pour le centre CAES. Depart Rue des Huttes, arret ZI des Dunes. Sejour jusqu'a 2 semaines. Apres 2 semaines, demande d'asile necessaire. Places tres limitees ; parfois moins de 2 semaines.",
        "Bus to the CAES centre. Departs Rue des Huttes, stop ZI des Dunes. Stay up to 2 weeks. After 2 weeks you must claim asylum. Very limited places; sometimes less than 2 weeks.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5],
          a: "08:30",
        },
      ],
    },
    {
      i: 49,
      p: "s115",
      c: "sleep",
      o: "SAMU 115",
      l: ["Hebergement d'urgence", "Emergency shelter", "إيواء طارئ"],
      d: [
        "Hebergement d'urgence pour une nuit. Appelez le 115 apres 14h. Gratuit, 24h/24. Places limitees. Utopia 56 peut aider.",
        "Emergency shelter for one night. Call 115 after 14:00. Free, 24/7. Limited places. Utopia 56 can help.",
        "إيواء طارئ لليلة واحدة. اتصل بـ115 بعد الساعة 14. مجاني، 24/24.Places Limited.可以 لـUtopia 56 المساعدة.",
      ],
      t: "115",
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          a: "00:00",
          b: "23:59",
        },
      ],
    },
    {
      i: 50,
      p: "sc",
      c: "legal",
      o: "La Cimade",
      l: [
        "Conseil juridique & asile",
        "Legal advice & asylum",
        "استشارة قانونية ولجوء",
      ],
      d: [
        "Conseil juridique et aide a la demande d'asile. Uniquement les 7 et 21 decembre, 14h-15h.",
        "Legal advice and asylum application support. Only 7 and 21 December, 14:00-15:00.",
        "استشارة قانونية ودعم طلب اللجوء. فقط 7 و21 décembre، 14:00-15:00.",
      ],
      s: [
        {
          dt: ["2026-12-07", "2026-12-21"],
          a: "14:00",
          b: "15:00",
        },
      ],
    },
    {
      i: 51,
      p: "sc",
      c: "legal",
      o: "CNB",
      l: ["Avocats (CNB)", "Lawyers (CNB)", "محامون (CNB)"],
      d: [
        "Consultations gratuites avec des avocats pour l'asile et le sejour en France. Les 4 et 18 decembre, 14h-17h.",
        "Free consultations with lawyers for asylum and residence in France. 4 and 18 December, 14:00-17:00.",
        "استشارات مجانية مع محامين للجوء والإقامة في فرنسا. 4 et 18 décembre، 14:00-17:00.",
      ],
      s: [
        {
          dt: ["2026-12-04", "2026-12-18"],
          a: "14:00",
          b: "17:00",
        },
      ],
    },
    {
      i: 52,
      p: "co",
      c: "legal",
      o: "Coallia (SPADA)",
      l: [
        "Demande d'asile (France)",
        "Asylum claim (France)",
        "طلب لجوء (فرنسا)",
      ],
      d: [
        "Rendez-vous avant l'enregistrement de la demande d'asile. Allez directement sur place le matin.",
        "Appointments before registering an asylum claim. Go directly in the morning.",
        "مواعيد قبل تسجيل طلب اللجوء. اذهب directement صباحا.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5],
          a: "09:00",
          b: "11:30",
        },
      ],
    },
    {
      i: 53,
      p: "r2",
      c: "legal",
      o: "OFII",
      l: ["OFII (asile)", "OFII (asylum)", "OFII (لجوء)"],
      d: [
        "OFII a Calais. Present a cote de la recharge du Secours Catholique le mardi matin, au Roundabout 2. Ecrivez a maraudes@ofii.fr ou asile.lille@ofii.fr.",
        "OFII in Calais. Next to the Secours Catholique charging session on Tuesday morning, at Roundabout 2. Email maraudes@ofii.fr or asile.lille@ofii.fr.",
        "OFII à Calais. à côté de la session de chargement de SOKor le mardi matin, au Dwar 2. Rassel maraudes@ofii.fr ou asile.lille@ofii.fr.",
      ],
      em: "maraudes@ofii.fr",
      s: [
        {
          d: [2],
          ap: 1,
        },
      ],
    },
    {
      i: 54,
      p: "re",
      c: "legal",
      o: "La Ressourcerie",
      l: ["Recuperer ses affaires", "Retrieve belongings", "استرجاع الأغراض"],
      d: [
        "Si la police a pris vos affaires, essayez de les retrouver le lendemain.",
        "If the police took your belongings, try to find them the next day.",
        "إذا أخذت الشرطة أغراضك، حاول استرجاعها في اليوم التالي.",
      ],
      s: [
        {
          d: [1, 2, 3, 4, 5],
          a: "13:30",
          b: "15:30",
        },
      ],
    },
    {
      i: 55,
      p: "hro",
      c: "legal",
      o: "Human Rights Observers",
      l: [
        "HRO : evictions & police",
        "HRO: evictions & police",
        "HRO: الإخلاء والشرطة",
      ],
      d: [
        "Observateurs des droits humains. Expulsions, violences policieres, alertes WhatsApp « Police is Coming ». Appel, message ou WhatsApp.",
        "Human rights observers. Evictions, police violence, « Police is Coming » WhatsApp alerts. Call, message or WhatsApp.",
        "مراقبو حقوق الإنسان. الإخلاء والعنف الشرطي وتنبيهات واتساب « Police is Coming ». اتصال أو رسالة او واتساب.",
      ],
      t: "+33651466881",
      wa: 1,
      s: [
        {
          d: [1, 2, 3, 4, 5],
          a: "05:30",
          b: "18:00",
        },
      ],
    },
    {
      i: 56,
      p: "off",
      c: "legal",
      o: "Captain Support",
      l: [
        "Soutien aux personnes detenues",
        "Support for detainees",
        "دعم المحتجزين",
      ],
      d: [
        "Soutien aux personnes detenues, notamment apres une tentative de traversee. Contact par email.",
        "Support for detainees, especially after a crossing attempt. Contact by email.",
        "دعم المحتجزين، خاصة efter en crossing attempt. Contact per email.",
      ],
      em: "captainsupportfrance@riseup.net",
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          na: 1,
        },
      ],
    },
    {
      i: 57,
      p: "off",
      c: "legal",
      o: "Calais Anti-CRA",
      l: [
        "Personne au CRA de Coquelles",
        "Person at Coquelles CRA",
        "شخص في مركز احتجاز كوكل",
      ],
      d: [
        "Aide pour retrouver et contacter une personne detenue au CRA de Coquelles.",
        "Help to find and contact someone detained at the Coquelles CRA.",
        "مساعدة في العثور على شخص محتجز في Centro de Coquelles et le contacter.",
      ],
      em: "calaisanticra@anche.no",
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          na: 1,
        },
      ],
    },
    {
      i: 58,
      p: "off",
      c: "legal",
      o: "Care4Calais UK",
      l: [
        "Soutien et detention au Royaume-Uni",
        "Support and detention in the UK",
        "الدعم والاحتجاز في المملكة المتحدة",
      ],
      d: [
        "Soutien a distance au Royaume-Uni : WhatsApp et formulaire en ligne. Si vous etes detenu au Royaume-Uni et menace d'un retour en France, envoyez un SMS avec votre nom et votre langue au +44 7482 847775.",
        "Remote support in the UK: WhatsApp and online form. If you are detained in the UK and told you will be returned to France, send an SMS with your name and language to +44 7482 847775.",
        "دعم عن بعد في المملكة المتحدة: واتساب ونموذج عبر الإنترنت. إذا كنت محتجزا في المملكة المتحدة وهددت بالترحيل إلى فرنسا، أرسل رسالة نصية باسمك ولغتك إلى +44 7482 847775.",
      ],
      t: "+447519773268",
      url: "https://care4calais.org/",
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          na: 1,
        },
      ],
    },
    {
      i: 59,
      p: "sc",
      c: "legal",
      o: "Refugee Legal Support",
      l: [
        "Asile au Royaume-Uni (RLS)",
        "UK asylum (RLS)",
        "اللجوء في المملكة المتحدة (RLS)",
      ],
      d: [
        "Conseil juridique pour les nouveaux arrivants au Royaume-Uni. Les 7 et 14 decembre au Secours Catholique. Horaire non precise.",
        "Legal advice for new arrivals to the UK. 7 and 14 December at Secours Catholique. Time not specified.",
        "استشارة قانونية للقادمين الجدد الى le Royaume-Uni. 7 et 14 décembre، time non précis.",
      ],
      s: [
        {
          dt: ["2026-12-07", "2026-12-14"],
          na: 1,
        },
      ],
    },
    {
      i: 60,
      p: "off",
      c: "legal",
      o: "Right to Remain",
      l: [
        "Guide asile UK",
        "UK asylum guide",
        "دليل اللجوء في المملكة المتحدة",
      ],
      d: [
        "Guide gratuit et progressif du systeme d'asile britannique, en plusieurs langues.",
        "Free step-by-step guide to the UK asylum system, in several languages.",
        "دليل مجاني خطوة بخطوة لنظام اللجوء البريطاني، بعدة لغات.",
      ],
      url: "https://www.righttoremain.org.uk/toolkit/",
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          na: 1,
        },
      ],
    },
    {
      i: 62,
      p: "off",
      c: "legal",
      o: "Welcome to Europe",
      l: ["Informations Europe", "Europe information", "معلومات أوروبا"],
      d: [
        "Informations gratuites et impartiales pour les refugies en Europe : anglais, francais, arabe, farsi.",
        "Free, impartial information for refugees in Europe: English, French, Arabic, Farsi.",
        "معلومات مجانية ومحايدة للاجئين في أوروبا: الإنجليزية والفرنسية والعربية والفارسية.",
      ],
      url: "https://w2eu.info/",
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          na: 1,
        },
      ],
    },
    {
      i: 63,
      p: "off",
      c: "legal",
      o: "Watizat",
      l: [
        "Informations asile France",
        "France asylum information",
        "معلومات اللجوء في فرنسا",
      ],
      d: [
        "Informations generales sur l'asile en France.",
        "General information on asylum in France.",
        "معلومات عامة sur اللجوء en France.",
      ],
      url: "https://watizat.org/en/",
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          na: 1,
        },
      ],
    },
    {
      i: 64,
      p: "off",
      c: "legal",
      o: "Alarm Phone",
      l: ["Risques en mer", "Risks at sea", "مخاطر البحر"],
      d: [
        "Reduction des risques en mer et conseils de securite dans la Manche.",
        "Risk reduction at sea and safety advice in the Channel.",
        "تقليل المخاطر في البحر ونصائح السلامة dans la Manche.",
      ],
      url: "https://alarmphone.org/en/safety-at-sea/channel/",
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          na: 1,
        },
      ],
    },
    {
      i: 65,
      p: "sc",
      c: "women",
      o: "Refugee Women's Centre",
      u: "w",
      l: [
        "Permanence femmes & familles",
        "Women & families service",
        "خدمة النساء والعائلات",
      ],
      d: [
        "Permanence du Refugee Women's Centre au Secours Catholique. Soutien, distribution materielle, accompagnement social et medical. WhatsApp pour les changements.",
        "Refugee Women's Centre at Secours Catholique. Support, material distribution, social and medical accompaniment. WhatsApp for changes.",
        "مكتب Refugee Women's Centre au Secours Catholique. دعم وتوزيع مواد et accompagnement social et médical. واتساب pour les changements.",
      ],
      t: "+33671511815",
      wa: 1,
      s: [
        {
          d: [1],
          a: "13:30",
          b: "17:00",
        },
        {
          d: [2],
          a: "13:30",
          b: "17:00",
        },
        {
          d: [5],
          a: "13:30",
          b: "17:00",
        },
      ],
    },
    {
      i: 66,
      p: "out",
      c: "women",
      o: "Refugee Women's Centre",
      u: "w",
      l: [
        "Passages dans les sites",
        "Visits to living sites",
        "زيارات مواقع السكن",
      ],
      d: [
        "Passages du Refugee Women's Centre dans les sites de vie. Produits d'hygiene, aide et informations. Ferme les 24, 25 et 31 decembre et le 1er janvier.",
        "Refugee Women's Centre visits to living sites. Hygiene products, support and information. Closed 24, 25 and 31 December and 1 January.",
        "زيارات Refugee Women's Centre لمواقع السكن. منتجات النظافة et aide et informations. Fermé 24, 25 et 31 décembre et 1 janvier.",
      ],
      x: ["2026-12-24", "2026-12-25", "2026-12-31", "2027-01-01"],
      s: [
        {
          d: [2],
          a: "11:00",
          b: "12:00",
        },
        {
          d: [4],
          a: "11:00",
          b: "12:00",
        },
        {
          d: [4],
          a: "13:30",
          b: "17:00",
        },
        {
          d: [5],
          a: "11:00",
          b: "12:00",
        },
      ],
    },
    {
      i: 67,
      p: "sc",
      c: "women",
      o: "Secours Catholique",
      u: "w",
      l: [
        "Espace femmes & enfants",
        "Women & children space",
        "مساحة النساء والأطفال",
      ],
      d: [
        "Espace femmes et enfants : activites creatives, cuisine, couture. Douches possibles via La Vie Active. Le 25 decembre : ferme. Pour le 21 et le 23, le PDF se contredit : verifiez sur place.",
        "Women and children space: creative activities, cooking, sewing. Showers possible via La Vie Active. 25 December: closed. For 21 and 23 the PDF contradicts itself: check on site.",
        "مساحة للنساء والأطفال: أنشطة إبداعية et cuisine, couture. حمامات possibles via La Vie Active. 25 décembre: Fermé. بخصوص 21 et 23 le PDF se contredit : vérifiez sur place.",
      ],
      x: ["2026-12-25"],
      s: [
        {
          d: [1, 3, 5],
          a: "13:30",
          b: "17:00",
        },
      ],
    },
    {
      i: 68,
      p: "sc",
      c: "day",
      o: "Secours Catholique",
      w: 1,
      l: ["Centre de jour", "Day centre", "مركز نهاري"],
      d: [
        "The, cafe, recharge, information et soutien pour l'asile, soutien medical. Couture le mercredi. Ferme le 25 decembre. Pour le 21 et le 23, le PDF se contredit : verifiez sur place.",
        "Tea, coffee, charging, information and asylum support, medical support. Sewing on Wednesdays. Closed 25 December. For 21 and 23 the PDF contradicts itself: check on site.",
        "شاي et café, chargement, informations et soutien pour l'asile, soutien médical. Couture le mercredi. Fermé 25 déc. Pour le 21 et le 23 le PDF se contredit : vérifiez sur place.",
      ],
      g: ["wifi", "tea", "sewing", "chargeTag"],
      x: ["2026-12-25"],
      s: [
        {
          d: [1, 3, 5],
          a: "13:30",
          b: "17:00",
        },
      ],
    },
    {
      i: 69,
      p: "sc",
      c: "day",
      o: "Secours Catholique",
      u: "c",
      l: [
        "Mardi femmes & familles",
        "Tuesday women & families",
        "ثلاثاء النساء والعائلات",
      ],
      d: [
        "Le centre de jour est reserve aux femmes et aux familles le mardi apres-midi.",
        "The day centre is for women and families only on Tuesday afternoons.",
        "المركز النهاري مخصص للنساء والعائلات بعد ظهر الثلاثاء.",
      ],
      s: [
        {
          d: [2],
          a: "13:30",
          b: "17:00",
        },
      ],
    },
    {
      i: 70,
      p: "mer",
      c: "day",
      o: "MER",
      l: [
        "Domiciliation & aide administrative",
        "Address setup & admin help",
        "عنوان ومساعدة إدارية",
      ],
      d: [
        "Domiciliation et aide a la redaction de CV, lettres et documents administratifs. Peut etre annule si les benevoles manquent ; un panneau l'indique sur place.",
        "Address setup and help writing CVs, letters and administrative documents. May be cancelled if volunteers are short; a sign is posted on site.",
        "تثبيت العنوان et aide à la rédaction de CV, lettres et documents administratifs. Peut être annulé si les bénévoles manquent ; un panneau l'indique sur place.",
      ],
      s: [
        {
          d: [2, 4],
          a: "14:30",
          b: "16:00",
        },
      ],
    },
    {
      i: 71,
      p: "bus",
      c: "travel",
      o: "SITAC",
      res: 1,
      l: [
        "Bus gratuit dans Calais",
        "Free bus in Calais",
        "حافلة مجانية dans كاليه",
      ],
      d: [
        "Les bus de Calais sont gratuits. Cartes et horaires sur le site du reseau.",
        "Buses in Calais are free. Maps and timings on the network website.",
        "حافلات كاليه مجانية. الخرائط et les horaires sur le site du réseau.",
      ],
      url: "https://www.sitac-calais-opale-bus.fr/horaires.php",
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          na: 1,
        },
      ],
    },
    {
      i: 72,
      p: "out",
      c: "family",
      o: "Croix-Rouge",
      l: ["Liens familiaux", "Family links", "روابط عائلية"],
      d: [
        "Appels internationaux et WiFi pour garder le contact. Si vous avez perdu contact avec un proche, appelez. Presence a BMX, Hyppogriffe et Jean Bouin le mardi 11h-13h ; English Toilets le mercredi 10h45-12h45 ; Secours Catholique le mercredi 13h30-16h30.",
        "International calls and WiFi to stay in touch. If you have lost contact with a loved one, call. At BMX, Hyppogriffe and Jean Bouin Tuesday 11:00-13:00; English Toilets Wednesday 10:45-12:45; Secours Catholique Wednesday 13:30-16:30.",
        "مكالمات دولiale et WiFi pour garder le contact. Si vous avez perdu le contact avec une personne aimée, appelez. At BMX, Hyppogriffe et Jean Bouin mardi 11:00-13:00 ; English Toilets mercredi 10:45-12:45 ; SOKor Catholique mercredi 13:30-16:30.",
      ],
      t: "+33645463993",
      s: [
        {
          d: [2],
          a: "11:00",
          b: "13:00",
        },
        {
          d: [3],
          a: "10:45",
          b: "12:45",
        },
        {
          d: [3],
          a: "13:30",
          b: "16:30",
        },
      ],
    },
    {
      i: 73,
      p: "off",
      c: "minor",
      o: "FTDA",
      u: "min",
      l: ["Hebergement mineurs", "Shelter for minors", "إيواء القاصرين"],
      d: [
        "Hebergement pour mineurs uniquement, jusqu'a 5 nuits a Arras ou Saint-Martin-Boulogne. Contact WhatsApp.",
        "Housing for minors only, up to 5 nights in Arras or Saint-Martin-Boulogne. Contact by WhatsApp.",
        "إيواء للقاصرين seulement، حتى 5 nuits à Arras ou Saint-Martin-Boulogne. Contact per WhatsApp.",
      ],
      t: "+33761447929",
      wa: 1,
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          na: 1,
        },
      ],
    },
    {
      i: 74,
      p: "sc",
      c: "minor",
      o: "ECPAT",
      u: "min",
      l: ["Protection des mineurs", "Child protection", "حماية القاصرين"],
      d: [
        "Protection des enfants et adolescents : activites, informations sur les droits, soutien individuel, acces a l'aide a l'enfance. Mercredi et vendredi apres-midi au Secours Catholique. Indisponible la semaine du 21 decembre.",
        "Protection for children and adolescents: activities, rights information, individual support, access to child protection services. Wednesday and Friday afternoons at Secours Catholique. Not available the week of 21 December.",
        "حماية الأطفال والمراهقين: أنشطة ومعلومات sur les droits et soutien individuel, accès à l'aide à l'enfance. Mercredi et vendredi après-midi au Secours Catholique. Non disponible la semaine du 21 décembre.",
      ],
      x: ["2026-12-21", "2026-12-22", "2026-12-23", "2026-12-24", "2026-12-25"],
      s: [
        {
          d: [3, 5],
          na: 1,
        },
      ],
    },
    {
      i: 75,
      p: "off",
      c: "minor",
      o: "MSF",
      u: "min",
      l: ["MSF Day Center", "MSF Day Center", "مركز MSF النهاري"],
      d: [
        "Accueil de jour MSF reserve aux moins de 18 ans. Adultes non admis. Repos, activites, information et soutien. Pas de distribution de tentes, telephones, SIM ou vetements.",
        "MSF day centre for under-18s only. Adults not admitted. Rest, activities, information and support. No tents, phones, SIM cards or clothes distributed.",
        "مركز MSF النهاري مخصص لمن هم دون 18 عاما. لا يسمح للبالغين. راحة et activités, information et soutien. Pas de distribution de tentes, téléphones, cartes SIM ou vêtements.",
      ],
      t: "+33761338046",
      s: [
        {
          d: [1, 2, 3, 4, 5],
          na: 1,
        },
      ],
    },
    {
      i: 76,
      p: "sc",
      c: "minor",
      o: "Kaleidoscope",
      u: "min",
      l: [
        "Kaleidoscope (mercredi)",
        "Kaleidoscope (Wednesday)",
        "Kaleidoscope (الأربعاء)",
      ],
      d: [
        "Activites et ateliers pour les moins de 18 ans : bois, musique, sport, design. Soutien et information.",
        "Activities and workshops for under-18s: woodwork, music, sports, design. Support and information.",
        "أنشطة وورشات لمن هم دون 18 عاما: خشب et musique, sport, design. Soutien et information.",
      ],
      s: [
        {
          d: [3],
          a: "13:30",
          b: "16:30",
        },
      ],
    },
    {
      i: 77,
      p: "et",
      c: "minor",
      o: "Kaleidoscope",
      u: "min",
      l: [
        "Kaleidoscope (vendredi)",
        "Kaleidoscope (Friday)",
        "Kaleidoscope (الجمعة)",
      ],
      d: [
        "Kaleidoscope avec CHIP aux English Toilets.",
        "Kaleidoscope with CHIP at English Toilets.",
        "Kaleidoscope avec CHIP aux English Toilets.",
      ],
      s: [
        {
          d: [5],
          a: "11:00",
          b: "13:00",
        },
      ],
    },
    {
      i: 78,
      p: "msfdc",
      c: "minor",
      o: "Kaleidoscope",
      u: "min",
      l: [
        "Kaleidoscope (lundi)",
        "Kaleidoscope (Monday)",
        "Kaleidoscope (lundi)",
      ],
      d: [
        "Kaleidoscope au MSF Day Center.",
        "Kaleidoscope au MSF Day Center.",
        "Kaleidoscope au MSF Day Center.",
      ],
      s: [
        {
          d: [1],
          a: "14:30",
          b: "16:30",
        },
      ],
    },
    {
      i: 79,
      p: "off",
      c: "minor",
      o: "Project Play",
      u: "c",
      l: ["Jeux pour enfants", "Play for children", "ألعاب للأطفال"],
      d: [
        "Sessions de jeu pour les enfants et leurs familles. Sur WhatsApp. Indisponible du 21 decembre au 3 janvier.",
        "Play sessions for children and their families. On WhatsApp. Not available from 21 December to 3 January.",
        "جلسات لعب للأطفال et leurs familles. Sur WhatsApp. Non disponible du 21 décembre au 3 janvier.",
      ],
      t: "+33745409765",
      wa: 1,
      s: [
        {
          d: [1, 2, 3, 4, 5, 6, 7],
          na: 1,
        },
      ],
    },
  ],
  EM: [
    {
      k: "e1",
      n: "112",
      t: "112",
    },
    {
      k: "e2",
      n: "15",
      t: "15",
    },
    {
      k: "e3",
      n: "17",
      t: "17",
    },
    {
      k: "e4",
      n: "18",
      t: "18",
    },
    {
      k: "e5",
      n: "115",
      t: "115",
    },
    {
      k: "e6",
      n: "119",
      t: "119",
    },
    {
      k: "e7",
      n: "114",
      t: "114",
    },
    {
      k: "e8",
      n: "U56",
      t: "+33753918596",
    },
    {
      k: "e9",
      n: "AP",
      t: "+33486517161",
    },
    {
      k: "e10",
      n: "RWC",
      t: "+33671511815",
    },
  ],
  CALAIS_NOW_URL: "https://axycible-calais.netlify.app/",
};
