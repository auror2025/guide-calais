/* PHARE — application : coque, écrans et gestion des actions. */
(function () {
  "use strict";

  var D = window.PHARE;
  var S = D.store.state;
  var t = D.i18n.t;
  var content = D.i18n.content;
  var esc = D.dom.esc;
  var $ = D.dom.$;
  var router = D.router;
  var rp = D.renderPlace;
  var rc = D.renderCard;
  var rm = D.renderModule;

  var LANGS = [
    { id: "fr", label: "Français" },
    { id: "en", label: "English" },
    { id: "ar", label: "العربية" },
    { id: "ps", label: "پښتو" },
    { id: "prs", label: "دری" },
    { id: "ti", label: "ትግርኛ" },
  ];

  var SENSITIVE = { major: 1, ori: 1, oriResults: 1 };

  function isSensitive(screen, params) {
    return router.isSensitive(screen, params);
  }

  /* ── Coque ─────────────────────────────────────────────── */

  function shortTitle() {
    var map = {
      home: t("tabNow"),
      aide: t("shortAide"),
      minor: t("minorShort"),
      major: t("shortMajor"),
      show: t("tabShow"),
      card: t("shortCard"),
      ori: t("situation"),
      oriResults: t("situation"),
      p72: t("shortP72"),
      parcours: t("shortParcours"),
      rights: t("tabRights"),
      module: t("tabRights"),
      where: t("tabWhere"),
      place: t("shortPlace"),
      docs: t("docsMenu"),
      gloss: t("glossMenu"),
      glossTerm: t("glossMenu"),
      sea: t("shortSea"),
      about: t("about"),
      team: t("teamAccess"),
      menu: t("menu"),
      adult: t("shortAdult"),
      neutral: t("panicTitle"),
    };
    return map[S.screen] || t("app");
  }

  function header() {
    return (
      '<header class="top"><div class="w">' +
      '<button class="ib" data-act="lang" aria-label="' +
      esc(t("langMenu")) +
      '">🌐</button>' +
      '<span class="ht">' +
      esc(shortTitle()) +
      "</span>" +
      '<span class="hr">' +
      '<button class="ib" data-act="menu" aria-label="' +
      esc(t("menu")) +
      '">☰</button>' +
      '<button class="ib quit" data-act="quit" aria-label="' +
      esc(t("quit")) +
      '">✕</button>' +
      "</span></div></header>"
    );
  }

  function tabIcon(kind) {
    var paths = {
      home: '<path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-6H9v6H5a2 2 0 0 1-2-2z"/>',
      rights:
        '<path d="M4 4h7a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4z"/><path d="M20 4h-4a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h4z"/>',
      where:
        '<path d="M12 22s7-7.5 7-13a7 7 0 1 0-14 0c0 5.5 7 13 7 13z"/><circle cx="12" cy="9" r="2.5"/>',
      show: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h10M7 14h6"/>',
    };
    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      paths[kind] +
      "</svg>"
    );
  }

  function tabs() {
    var items = [
      ["home", "tabNow", "home"],
      ["rights", "tabRights", "rights"],
      ["where", "tabWhere", "where"],
      ["show", "tabShow", "show"],
    ];
    var active = S.screen;
    if (active === "aide" || active === "minor" || active === "major")
      active = "home";
    if (active === "module" || active === "parcours" || active === "p72")
      active = "rights";
    if (active === "place") active = "where";
    if (active === "card") active = "show";
    var h = '<nav class="tabs" aria-label="' + esc(t("menu")) + '">';
    for (var i = 0; i < items.length; i++) {
      var on = active === items[i][0] ? " on" : "";
      h +=
        '<button class="tab' +
        on +
        '" data-act="tab" data-id="' +
        items[i][0] +
        '" aria-label="' +
        esc(t(items[i][1])) +
        '"><span>' +
        tabIcon(items[i][0]) +
        "</span>" +
        esc(t(items[i][1])) +
        "</button>";
    }
    return h + "</nav>";
  }

  function backBar() {
    if (!S.stack.length) return "";
    if (S.screen === "neutral" || S.screen === "lang" || S.screen === "welcome")
      return "";
    return (
      '<button class="back" data-act="back">← ' + esc(t("back")) + "</button>"
    );
  }

  function shell(body) {
    return (
      header() + '<main class="w pad">' + backBar() + body + "</main>" + tabs()
    );
  }

  /* ── Écrans ────────────────────────────────────────────── */

  function langScreen() {
    var h =
      '<main class="w pad"><div class="brand"><span class="mark big"></span><h1>PHARE</h1><p>' +
      esc(t("tagline")) +
      '</p></div><h2 class="h2">' +
      esc(t("langTitle")) +
      '</h2><p class="muted">' +
      esc(t("langNote")) +
      '</p><div class="langs">';
    for (var i = 0; i < LANGS.length; i++) {
      h +=
        '<div class="lang-row"><button class="lang" data-act="setlang" data-id="' +
        LANGS[i].id +
        '">' +
        esc(LANGS[i].label) +
        '</button><button class="ib" data-act="speak" data-id="lang-' +
        LANGS[i].id +
        '" aria-label="' +
        esc(t("listen")) +
        '">🔊</button></div>';
    }
    return h + "</div></main>";
  }

  function welcomeScreen() {
    var step = S.params.step || 0;
    var keys = [
      ["welcome1t", "welcome1d"],
      ["welcome2t", "welcome2d"],
      ["welcome3t", "welcome3d"],
    ];
    var icons = ["⚖️", "🔒", "✕"];
    var h =
      '<main class="w pad welcome"><div class="brand small"><span class="mark big"></span></div><div class="wicon" aria-hidden="true">' +
      icons[step] +
      '</div><h1 class="h1">' +
      esc(t(keys[step][0])) +
      '</h1><p class="lead">' +
      esc(t(keys[step][1])) +
      '</p><div class="dots">';
    for (var i = 0; i < 3; i++)
      h += '<i class="' + (i === step ? "on" : "") + '"></i>';
    h +=
      '</div><button class="btn ghost" data-act="speak" data-id="welcome">' +
      esc(t("listen")) +
      "</button>";
    h += '<button class="btn primary" data-act="wnext">';
    h += esc(step === 2 ? t("start") : t("next"));
    h +=
      '</button><button class="btn ghost" data-act="wskip">' +
      esc(t("skip")) +
      "</button></main>";
    return h;
  }

  function tile(act, id, icon, label, sub, danger, speakId) {
    return (
      '<div class="tilerow"><button class="tile' +
      (danger ? " danger" : "") +
      '" data-act="' +
      act +
      '" data-id="' +
      esc(id) +
      '"><span class="ticon" aria-hidden="true">' +
      icon +
      "</span><span>" +
      esc(label) +
      (sub ? '<br><span class="sub">' + esc(sub) + "</span>" : "") +
      "</span></button>" +
      (speakId
        ? '<button class="ib tileaudio" data-act="speak" data-id="' +
          esc(speakId) +
          '" aria-label="' +
          esc(t("listen")) +
          '">🔊</button>'
        : "") +
      "</div>"
    );
  }

  function homeScreen() {
    return (
      '<h1 class="h1">' +
      esc(t("homeTitle")) +
      '</h1><p class="muted">' +
      esc(t("homeSub")) +
      '</p><div class="tiles">' +
      tile(
        "go",
        "aide",
        "🤝",
        t("tileAide"),
        t("tileAideSub"),
        false,
        "home-aide",
      ) +
      tile(
        "go",
        "minor",
        "🛡️",
        t("tileMinor"),
        t("tileMinorSub"),
        false,
        "home-minor",
      ) +
      tile(
        "go",
        "major",
        "⚖️",
        t("tileMajor"),
        t("tileMajorSub"),
        false,
        "home-major",
      ) +
      tile(
        "go",
        "show",
        "💬",
        t("tileShow"),
        t("tileShowSub"),
        false,
        "home-show",
      ) +
      '</div><button class="btn ghost tonight" data-act="ori-start">' +
      esc(t("tonight")) +
      '</button><p class="mini">' +
      esc(t("tonightSub")) +
      "</p>"
    );
  }

  function emgButtons() {
    var h = '<div class="emg">';
    for (var i = 0; i < D.emergency.length; i++) {
      var e = D.emergency[i];
      var href = (e.action === "sms" ? "sms:" : "tel:") + e.number;
      h +=
        '<a class="emgbtn" href="' +
        esc(href) +
        '"><b>' +
        esc(e.number) +
        "</b><span>" +
        esc(content(e.label).text) +
        "</span></a>";
    }
    return h + "</div>";
  }

  function aideScreen() {
    var openSleep = rp.filtered("", "sleep").filter(function (p) {
      return rp.openNow(p);
    });
    var h =
      '<h1 class="h1">' +
      esc(t("aideTitle")) +
      '</h1><p class="muted">' +
      esc(t("aideSub")) +
      '</p><button class="btn ghost" data-act="speak" data-id="aide">' +
      esc(t("listen")) +
      "</button>";
    h += '<div class="grid2">';
    h +=
      '<button class="btn primary" data-act="catgo" data-id="sleep">🛏️ ' +
      esc(t("sleep")) +
      "</button>";
    h +=
      '<button class="btn primary" data-act="catgo" data-id="food">🍲 ' +
      esc(t("food")) +
      "</button>";
    h +=
      '<button class="btn primary" data-act="catgo" data-id="health">🩺 ' +
      esc(t("health")) +
      "</button>";
    h +=
      '<button class="btn danger" data-act="module" data-id="mod-08">⚠️ ' +
      esc(t("dangerBtn")) +
      "</button>";
    h +=
      '<button class="btn ghost" data-act="go" data-id="sea">🌊 ' +
      esc(t("seaBtn")) +
      "</button>";
    h += '<a class="btn ghost" href="tel:112">📞 ' + esc(t("callBtn")) + "</a>";
    h += "</div>";
    if (!openSleep.length) {
      h += '<p class="notice">' + esc(t("noOpenSleep")) + "</p>";
      var closedSleep = rp.filtered("", "sleep").slice(0, 3);
      if (closedSleep.length)
        h +=
          '<div class="cards mt-sm">' +
          closedSleep.map(rp.card).join("") +
          "</div>";
      var e115 = D.emergency.filter(function (x) {
        return x.id === "num-115";
      })[0];
      if (e115)
        h +=
          '<a class="btn ghost" href="tel:' +
          esc(e115.number) +
          '"><b>' +
          esc(e115.number) +
          "</b> · " +
          esc(content(e115.label).text) +
          "</a>";
    }
    h += '<h2 class="h2">' + esc(t("emergencyTitle")) + "</h2>";
    h += '<p class="mini">' + esc(t("emergencySub")) + "</p>" + emgButtons();
    h +=
      '<p class="mini mt"><a href="' +
      esc(D.calaisNowUrl) +
      '" target="_blank" rel="noopener noreferrer">' +
      esc(t("calaisMore")) +
      "</a></p>";
    return h;
  }

  function helpRefs(refs) {
    var h = "";
    for (var i = 0; i < refs.length; i++) {
      var ref = refs[i];
      if (ref.kind === "emergency") {
        var e = D.emergency.filter(function (x) {
          return x.id === ref.id;
        })[0];
        if (!e) continue;
        h +=
          '<a class="btn ghost" href="' +
          esc((e.action === "sms" ? "sms:" : "tel:") + e.number) +
          '"><b>' +
          esc(e.number) +
          "</b> · " +
          esc(content(e.label).text) +
          "</a>";
      } else if (ref.kind === "category") {
        h +=
          '<button class="btn ghost" data-act="catgo" data-id="' +
          esc(ref.id) +
          '">' +
          esc(rp.catLabel(ref.id)) +
          "</button>";
      }
    }
    return h;
  }

  function minorScreen() {
    var mod = D.modules.filter(function (m) {
      return m.id === "mod-01";
    })[0];
    var h =
      '<h1 class="h1">' +
      esc(t("minorTitle")) +
      '</h1><p class="key">' +
      esc(content(mod.keyPhrase).text) +
      "</p>";
    h += '<h2 class="h2">' + esc(t("points")) + '</h2><ul class="list">';
    var points = content(mod.know).text;
    for (var i = 0; i < points.length; i++)
      h += "<li>" + esc(points[i]) + "</li>";
    h += "</ul>";
    h += '<h2 class="h2">' + esc(t("askBlock")) + '</h2><ul class="list">';
    var asks = content(mod.canAsk).text;
    for (var j = 0; j < asks.length; j++) h += "<li>" + esc(asks[j]) + "</li>";
    h += "</ul>";
    h +=
      '<button class="btn primary" data-act="speak" data-id="minor">' +
      esc(t("listen")) +
      "</button>";
    h +=
      '<h2 class="h2">' +
      esc(t("helpBlock")) +
      "</h2>" +
      helpRefs(mod.whoHelps);
    h +=
      '<button class="btn ghost" data-act="go" data-id="parcours">' +
      esc(t("seePath")) +
      "</button>";
    h += '<p class="mini">' + esc(t("minorFoot")) + "</p>";
    return h;
  }

  function majorScreen() {
    var mod = D.modules.filter(function (m) {
      return m.id === "mod-03";
    })[0];
    var h =
      '<h1 class="h1">' +
      esc(t("majorTitle")) +
      '</h1><p class="key">' +
      esc(content(mod.keyPhrase).text) +
      "</p>";
    h += '<p class="warn">' + esc(content(mod.warning).text) + "</p>";
    h += '<h2 class="h2">' + esc(t("majorActions")) + '</h2><ul class="list">';
    var asks = content(mod.canAsk).text;
    for (var i = 0; i < asks.length; i++) h += "<li>" + esc(asks[i]) + "</li>";
    h += "</ul>";
    h +=
      '<h2 class="h2">' +
      esc(t("majorContacts")) +
      "</h2>" +
      helpRefs(mod.whoHelps);
    h += '<h2 class="h2">' + esc(t("resultCards")) + '</h2><div class="chips">';
    for (var j = 0; j < mod.cards.length; j++) {
      var c = D.cards.filter(function (x) {
        return x.id === mod.cards[j];
      })[0];
      if (c)
        h +=
          '<button class="chip" data-act="card" data-id="' +
          esc(c.id) +
          '">' +
          esc(c.number) +
          ". " +
          esc(c.text.fr) +
          "</button>";
    }
    h += "</div>";
    h +=
      '<button class="btn primary" data-act="speak" data-id="major">' +
      esc(t("listen")) +
      "</button>";
    h += '<p class="mini">' + esc(t("legalNote")) + "</p>";
    return h;
  }

  function showScreen() {
    return (
      '<h1 class="h1">' +
      esc(t("showTitle")) +
      '</h1><p class="muted">' +
      esc(t("showHint")) +
      "</p>" +
      rc.list() +
      '<p class="mini">' +
      esc(t("cardLangNote")) +
      "</p>"
    );
  }

  function cardScreen() {
    var id = S.params.id;
    var card = D.cards.filter(function (c) {
      return c.id === id;
    })[0];
    if (!card) return '<p class="empty">' + esc(t("noResults")) + "</p>";
    return rc.full(card, S.textScale === "big");
  }

  function oriScreen() {
    var q = D.orienteur.question();
    if (!q) {
      return '<p class="empty">' + esc(t("noResults")) + "</p>";
    }
    var n = D.orienteur.current().step + 1;
    var h =
      '<h1 class="h1">' +
      esc(t("orTitle")) +
      '</h1><p class="muted">' +
      esc(t("orIntro")) +
      '</p><div class="or-progress"><i></i></div><p class="kicker">' +
      esc(t("orProgress", { n: n })) +
      '</p><h2 class="or-q">' +
      esc(content(q.q).text) +
      '</h2><button class="btn ghost" data-act="speak" data-id="ori-q">' +
      esc(t("listen")) +
      '</button><div class="or-opts">';
    for (var i = 0; i < q.options.length; i++) {
      var o = q.options[i];
      h +=
        '<button class="or-opt" data-act="ori" data-id="' +
        esc(o.value) +
        '"><span class="pic">' +
        esc(o.pic) +
        "</span>" +
        esc(content(o.label).text) +
        "</button>";
    }
    h += "</div>";
    if (D.orienteur.current().step > 0)
      h +=
        '<button class="btn ghost" data-act="ori-back">' +
        esc(t("orBack")) +
        "</button>";
    h += '<p class="mini mt-sm">' + esc(t("orPrivacy")) + "</p>";
    return h;
  }

  function resultRef(ref) {
    if (ref.kind === "module") {
      var m = D.modules.filter(function (x) {
        return x.id === ref.id;
      })[0];
      if (!m) return "";
      return (
        '<button class="card" data-act="module" data-id="' +
        esc(m.id) +
        '"><span class="num">' +
        esc(m.number) +
        '</span><span class="cb"><span class="ttl">' +
        esc(content(m.title).text) +
        "</span></span></button>"
      );
    }
    if (ref.kind === "card") {
      var c = D.cards.filter(function (x) {
        return x.id === ref.id;
      })[0];
      if (!c) return "";
      return (
        '<button class="card cardl" data-act="card" data-id="' +
        esc(c.id) +
        '"><span class="num">' +
        esc(c.number) +
        '</span><span class="cb"><span class="ttl">' +
        esc(c.text.fr) +
        "</span></span></button>"
      );
    }
    if (ref.kind === "emergency") {
      var e = D.emergency.filter(function (x) {
        return x.id === ref.id;
      })[0];
      if (!e) return "";
      return (
        '<a class="btn ghost" href="' +
        esc((e.action === "sms" ? "sms:" : "tel:") + e.number) +
        '"><b>' +
        esc(e.number) +
        "</b> · " +
        esc(content(e.label).text) +
        "</a>"
      );
    }
    if (ref.kind === "category") {
      return (
        '<button class="btn ghost" data-act="catgo" data-id="' +
        esc(ref.id) +
        '">' +
        esc(rp.catLabel(ref.id)) +
        "</button>"
      );
    }
    if (ref.kind === "screen") {
      var labels = {
        aide: "aideTitle",
        docs: "docsTitle",
        sea: "seaTitle",
        parcours: "pathTitle",
        adult: "adultTitle",
        rights: "rightsTitle",
        where: "whereTitle",
      };
      return (
        '<button class="btn ghost" data-act="go" data-id="' +
        esc(ref.id) +
        '">' +
        esc(t(labels[ref.id] || ref.id)) +
        "</button>"
      );
    }
    if (ref.kind === "link") {
      return (
        '<a class="btn ghost" href="' +
        esc(D.calaisNowUrl) +
        '" target="_blank" rel="noopener noreferrer">' +
        esc(t("openCalaisNow")) +
        "</a>"
      );
    }
    return "";
  }

  function oriResultsScreen() {
    var refs = D.orienteur.results();
    var h =
      '<h1 class="h1">' +
      esc(t("orResults")) +
      '</h1><p class="muted">' +
      esc(t("orResultsIntro")) +
      "</p>";
    if (!refs.length) h += '<p class="notice">' + esc(t("orNone")) + "</p>";
    h += '<div class="res">' + refs.map(resultRef).join("") + "</div>";
    h +=
      '<button class="btn primary" data-act="ori-restart">' +
      esc(t("orRestart")) +
      "</button>";
    return h;
  }

  function p72Screen() {
    var h =
      '<h1 class="h1">' +
      esc(t("p72Title")) +
      '</h1><p class="muted">' +
      esc(t("p72Hint")) +
      '</p><button class="btn ghost" data-act="speak" data-id="p72">' +
      esc(t("listen")) +
      "</button>";
    h += '<div class="path72">';
    for (var i = 0; i < D.parcours72.length; i++) {
      var phase = D.parcours72[i];
      h +=
        '<section class="phase"><h2>' +
        esc(content(phase.title).text) +
        "</h2>";
      for (var j = 0; j < phase.items.length; j++) {
        var it = phase.items[j];
        h +=
          '<button class="check" data-act="' +
          esc(it.act) +
          '" data-id="' +
          esc(it.id == null ? "" : it.id) +
          '"><span aria-hidden="true">☐</span> ' +
          esc(content(it).text) +
          "</button>";
      }
      h += "</section>";
    }
    return h + "</div>";
  }

  function parcoursScreen() {
    var h =
      '<h1 class="h1">' +
      esc(t("pathTitle")) +
      '</h1><p class="muted">' +
      esc(t("pathHint")) +
      '</p><button class="btn ghost" data-act="speak" data-id="parcours">' +
      esc(t("listen")) +
      "</button>";
    h += '<div class="path">';
    for (var i = 0; i < D.parcoursMna.length; i++) {
      var st = D.parcoursMna[i];
      h +=
        '<button class="step" data-act="module" data-id="' +
        esc(st.module) +
        '"><span class="dot">' +
        esc(st.n) +
        "</span><span><b>" +
        esc(content(st.title).text) +
        "</b><p>" +
        esc(content(st.desc).text) +
        "</p></span></button>";
    }
    return h + "</div>";
  }

  function rightsScreen() {
    var list = D.team.visibleModules();
    var h = '<h1 class="h1">' + esc(t("modulesTitle")) + "</h1>";
    h += '<div class="cards">';
    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      h +=
        '<button class="card mod" data-act="module" data-id="' +
        esc(m.id) +
        '"><span class="num">' +
        esc(m.number) +
        '</span><span class="cb"><span class="ttl">' +
        esc(content(m.title).text) +
        '</span><span class="sub">' +
        (m.status === "a_reverifier" ? esc(t("recheck")) : "") +
        "</span></span></button>";
    }
    return h + "</div>";
  }

  function moduleScreen() {
    var mod = D.modules.filter(function (m) {
      return m.id === S.params.id;
    })[0];
    if (!mod) return '<p class="empty">' + esc(t("noResults")) + "</p>";
    return (
      rm.screen(mod) +
      '<button class="btn primary" data-act="speak" data-id="module-' +
      esc(mod.id) +
      '">' +
      esc(t("listen")) +
      "</button>"
    );
  }

  function whereScreen() {
    var list = rp.filtered(S.filters.city, S.filters.cat);
    var h =
      '<h1 class="h1">' +
      esc(t("whereTitle")) +
      '</h1><p class="muted">' +
      esc(t("whereNote")) +
      "</p>";
    h += '<h2 class="h2">' + esc(t("filterCity")) + '</h2><div class="chips">';
    h +=
      '<button class="chip' +
      (S.filters.city === "" ? " on" : "") +
      '" data-act="city" data-id="">' +
      esc(t("all")) +
      "</button>";
    for (var i = 0; i < D.cities.length; i++) {
      var c = D.cities[i];
      h +=
        '<button class="chip' +
        (S.filters.city === c.id ? " on" : "") +
        '" data-act="city" data-id="' +
        esc(c.id) +
        '">' +
        esc(content(c.name).text) +
        "</button>";
    }
    h +=
      '</div><h2 class="h2">' +
      esc(t("filterNeed")) +
      '</h2><div class="chips">';
    h +=
      '<button class="chip' +
      (S.filters.cat === "" ? " on" : "") +
      '" data-act="cat" data-id="">' +
      esc(t("all")) +
      "</button>";
    for (var j = 0; j < D.categories.length; j++) {
      var cat = D.categories[j];
      h +=
        '<button class="chip' +
        (S.filters.cat === cat.id ? " on" : "") +
        '" data-act="cat" data-id="' +
        esc(cat.id) +
        '">' +
        esc(content(cat.label).text) +
        "</button>";
    }
    h += "</div>";
    if (!list.length) {
      h += '<p class="notice">' + esc(t("empty")) + "</p>";
      h +=
        '<button class="btn ghost" data-act="widen">' +
        esc(t("widen")) +
        "</button>";
      h += emgButtons();
    } else {
      h += '<div class="cards mt-sm">' + list.map(rp.card).join("") + "</div>";
    }
    h +=
      '<p class="mini mt"><a href="' +
      esc(D.calaisNowUrl) +
      '" target="_blank" rel="noopener noreferrer">' +
      esc(t("calaisNowCta")) +
      "</a></p>";
    return h;
  }

  function placeScreen() {
    var p = D.places.filter(function (x) {
      return x.id === S.params.id;
    })[0];
    if (!p) return '<p class="empty">' + esc(t("noResults")) + "</p>";
    return (
      rp.screen(p) +
      '<button class="btn primary" data-act="speak" data-id="place-' +
      esc(p.id) +
      '">' +
      esc(t("listen")) +
      "</button>"
    );
  }

  function docItems() {
    var d = content({
      fr: D.i18n.fr.docsItems,
      en: D.i18n.en.docsItems,
      ar: D.i18n.ar.docsItems,
    });
    return d.text || D.i18n.fr.docsItems;
  }

  function docsScreen() {
    var saved = D.storage.getJSON("docs", []);
    var items = docItems();
    var h =
      '<h1 class="h1">' +
      esc(t("docsTitle")) +
      '</h1><p class="muted">' +
      esc(t("docsHint")) +
      "</p>";
    h += '<div class="docs">';
    for (var i = 0; i < items.length; i++) {
      var on = saved.indexOf(i) >= 0;
      h +=
        '<label class="doc"><input type="checkbox" data-act="doc" data-id="' +
        i +
        '"' +
        (on ? " checked" : "") +
        "> <span>" +
        esc(items[i]) +
        "</span></label>";
    }
    h += "</div>";
    h += '<p class="notice">' + esc(t("docsTip")) + "</p>";
    h +=
      '<button class="btn danger" data-act="wipe">' +
      esc(t("clear")) +
      "</button>";
    return h;
  }

  function glossScreen() {
    var h =
      '<h1 class="h1">' + esc(t("glossTitle")) + '</h1><div class="gloss">';
    for (var i = 0; i < D.glossary.length; i++) {
      var g = D.glossary[i];
      h +=
        '<div class="term"><b>' +
        esc(content(g.term).text) +
        '</b> <button class="ib" data-act="speak" data-id="gloss-' +
        esc(g.id) +
        '" aria-label="' +
        esc(t("listen")) +
        '">🔊</button><p>' +
        esc(content(g.def).text) +
        "</p></div>";
    }
    return h + "</div>";
  }

  function glossTermScreen() {
    var g = D.glossary.filter(function (x) {
      return x.id === S.params.id;
    })[0];
    if (!g) return '<p class="empty">' + esc(t("noResults")) + "</p>";
    return (
      '<p class="kicker">' +
      esc(t("glossTitle")) +
      '</p><h1 class="h1">' +
      esc(content(g.term).text) +
      '</h1><p class="lead">' +
      esc(content(g.def).text) +
      '</p><button class="btn primary" data-act="speak" data-id="gloss-' +
      esc(g.id) +
      '">' +
      esc(t("listen")) +
      "</button>"
    );
  }

  function seaScreen() {
    var h =
      '<h1 class="h1">' +
      esc(t("seaTitle")) +
      '</h1><p class="sea-key">' +
      esc(t("seaKey")) +
      "</p>";
    h +=
      '<h2 class="h2">' +
      esc(t("seaPoints")) +
      '</h2><p class="desc">' +
      esc(t("seaSay")) +
      "</p>";
    h += '<p class="desc">' + esc(t("seaChannel")) + "</p>";
    h +=
      '<button class="btn ghost" data-act="speak" data-id="sea">' +
      esc(t("listen")) +
      "</button>";
    h += '<h2 class="h2">' + esc(t("seaNumbers")) + "</h2>";
    var nums = ["num-196", "num-112"]
      .map(function (id) {
        return D.emergency.filter(function (e) {
          return e.id === id;
        })[0];
      })
      .filter(Boolean);
    h += '<div class="emg">';
    for (var i = 0; i < nums.length; i++)
      h +=
        '<a class="emgbtn" href="tel:' +
        esc(nums[i].number) +
        '"><b>' +
        esc(nums[i].number) +
        "</b><span>" +
        esc(content(nums[i].label).text) +
        "</span></a>";
    h += "</div>";
    return h;
  }

  function aboutScreen() {
    var v = D.version;
    var h =
      '<div class="brand small"><span class="mark big" data-act="logo"></span></div>';
    h +=
      '<h1 class="h1">' +
      esc(t("aboutTitle")) +
      '</h1><p class="desc">' +
      esc(t("aboutBody")) +
      "</p>";
    h += '<p class="mini">' + esc(t("limits")) + "</p>";
    h +=
      '<p class="mini">' +
      esc(t("versionLabel")) +
      " " +
      esc(v.appVersion) +
      " · " +
      esc(t("publishedLabel")) +
      " " +
      esc(v.publishedAt) +
      "</p>";
    h +=
      '<p class="mini">' +
      esc(t("source")) +
      " : " +
      esc(t("sourceNote")) +
      "</p>";
    h +=
      '<button class="btn danger" data-act="wipe">' +
      esc(t("wipe")) +
      "</button>";
    h += '<p class="mini">' + esc(t("teamHint")) + "</p>";
    return h;
  }

  function codeBox() {
    var h = '<div class="codebox">';
    for (var i = 0; i < 4; i++)
      h +=
        '<i class="' +
        (S.code.length > i ? "on" : "") +
        '">' +
        esc(S.code[i] || "") +
        "</i>";
    return h + "</div>";
  }

  function teamCodeScreen() {
    var h =
      '<h1 class="h1">' +
      esc(t("teamTitle")) +
      '</h1><p class="muted">' +
      esc(t("teamCodeAsk")) +
      "</p>";
    if (S.codeError) h += '<p class="warn">' + esc(t("teamWrong")) + "</p>";
    h += codeBox();
    h += '<div class="keypad">';
    for (var i = 1; i <= 9; i++)
      h += '<button data-act="code" data-id="' + i + '">' + i + "</button>";
    h += '<button data-act="code-clear">C</button>';
    h += '<button data-act="code" data-id="0">0</button>';
    h += '<button data-act="code-ok">OK</button>';
    h += "</div>";
    h += '<p class="mini mt">' + esc(t("teamWarn")) + "</p>";
    return h;
  }

  function teamHomeScreen() {
    var v = D.version;
    var h = '<h1 class="h1">' + esc(t("teamTitle")) + "</h1>";
    h += '<p class="mini">' + esc(t("teamWarn")) + "</p>";
    h +=
      '<h2 class="h2">' +
      esc(t("teamChecklist")) +
      '</h2><ol class="team-list">';
    var cl = D.team.checklist();
    for (var i = 0; i < cl.length; i++) h += "<li>" + esc(cl[i]) + "</li>";
    h += "</ol>";
    h +=
      '<h2 class="h2">' + esc(t("teamDelays")) + '</h2><ul class="team-list">';
    h +=
      "<li>" +
      esc(t("teamDelay1")) +
      "</li><li>" +
      esc(t("teamDelay2")) +
      "</li><li>" +
      esc(t("teamDelay3")) +
      "</li>";
    h += "</ul>";
    h += '<h2 class="h2">' + esc(t("teamModules")) + "</h2>";
    var re = D.team.toRecheck();
    if (!re.length) h += '<p class="mini">' + esc(t("teamNoInvalid")) + "</p>";
    else {
      h += '<ul class="team-list">';
      for (var j = 0; j < re.length; j++)
        h +=
          "<li>" +
          esc(re[j].id) +
          " · " +
          esc(content(re[j].title).text) +
          "</li>";
      h += "</ul>";
    }
    h += '<h2 class="h2">' + esc(t("teamStale")) + "</h2>";
    var st = D.team.stale();
    if (!st.length) h += '<p class="mini">' + esc(t("teamNoStale")) + "</p>";
    else {
      h += '<ul class="team-list">';
      for (var k = 0; k < st.length; k++)
        h += "<li>" + esc(st[k].name) + " · " + esc(st[k].verifiedAt) + "</li>";
      h += "</ul>";
    }
    h += '<h2 class="h2">' + esc(t("teamVersion")) + "</h2>";
    h +=
      '<p class="mini">' +
      esc(v.appVersion) +
      " · " +
      esc(v.publishedAt) +
      " · " +
      esc(v.cacheName) +
      "</p>";
    h +=
      '<p class="mini">' +
      esc(t("teamFallbacks", { n: D.i18n.fallbackCount() })) +
      "</p>";
    h += '<h2 class="h2">' + esc(t("teamJournal")) + "</h2>";
    var inv = D.team.invalidModules();
    if (!inv.length) h += '<p class="mini">' + esc(t("teamNoInvalid")) + "</p>";
    else {
      h += '<ul class="team-list">';
      for (var m = 0; m < inv.length; m++)
        h += "<li>" + esc(inv[m].id || t("teamNoId")) + "</li>";
      h += "</ul>";
    }
    h +=
      '<button class="btn ghost" data-act="team-export">' +
      esc(t("teamExport")) +
      "</button>";
    h +=
      '<button class="btn danger" data-act="team-exit">' +
      esc(t("teamExit")) +
      "</button>";
    return h;
  }

  function teamScreen() {
    return S.team ? teamHomeScreen() : teamCodeScreen();
  }

  function menuScreen() {
    var h = '<h1 class="h1">' + esc(t("menuTitle")) + '</h1><div class="menu">';
    h +=
      '<button class="mi" data-act="ori-start"><b>' +
      esc(t("situation")) +
      "</b></button>";
    h +=
      '<button class="mi" data-act="docs"><b>' +
      esc(t("docsMenu")) +
      "</b></button>";
    h +=
      '<button class="mi" data-act="gloss"><b>' +
      esc(t("glossMenu")) +
      "</b></button>";
    h +=
      '<a class="mi" href="' +
      esc(D.calaisNowUrl) +
      '" target="_blank" rel="noopener noreferrer"><b>' +
      esc(t("calaisNow")) +
      "</b><span>" +
      esc(t("calaisNowSub")) +
      "</span></a>";
    h +=
      '<button class="mi" data-act="about"><b>' +
      esc(t("about")) +
      "</b></button>";
    h +=
      '<button class="mi" data-act="team"><b>' +
      esc(t("teamMenu")) +
      "</b></button>";
    h +=
      '<button class="mi" data-act="lang"><b>' +
      esc(t("langMenu")) +
      "</b></button>";
    h +=
      '<button class="mi" data-act="big"><b>' +
      esc(S.textScale === "big" ? t("textNormal") : t("textBig")) +
      "</b></button>";
    h +=
      '<button class="mi" data-act="theme"><b>' +
      esc(S.theme === "dark" ? t("themeLight") : t("themeDark")) +
      "</b></button>";
    h +=
      '<button class="mi" data-act="wipe"><b>' +
      esc(t("wipe")) +
      "</b></button>";
    return h + "</div>";
  }

  function adultScreen() {
    return (
      '<h1 class="h1">' +
      esc(t("adultTitle")) +
      '</h1><p class="desc">' +
      esc(t("adultBody")) +
      '</p><a class="btn primary" href="' +
      esc(D.calaisNowUrl) +
      '" target="_blank" rel="noopener noreferrer">' +
      esc(t("openCalaisNow")) +
      "</a>"
    );
  }

  function inner() {
    switch (S.screen) {
      case "home":
        return homeScreen();
      case "aide":
        return aideScreen();
      case "minor":
        return minorScreen();
      case "major":
        return majorScreen();
      case "show":
        return showScreen();
      case "card":
        return cardScreen();
      case "ori":
        return oriScreen();
      case "oriResults":
        return oriResultsScreen();
      case "p72":
        return p72Screen();
      case "parcours":
        return parcoursScreen();
      case "rights":
        return rightsScreen();
      case "module":
        return moduleScreen();
      case "where":
        return whereScreen();
      case "place":
        return placeScreen();
      case "docs":
        return docsScreen();
      case "gloss":
        return glossScreen();
      case "glossTerm":
        return glossTermScreen();
      case "sea":
        return seaScreen();
      case "about":
        return aboutScreen();
      case "team":
        return teamScreen();
      case "menu":
        return menuScreen();
      case "adult":
        return adultScreen();
      default:
        return homeScreen();
    }
  }

  function paint() {
    document.documentElement.lang = S.lang;
    document.documentElement.dir = D.i18n.dir();
    document.documentElement.className = [
      S.textScale === "big" ? "big" : "",
      S.theme === "dark"
        ? "theme-dark"
        : S.theme === "light"
          ? "theme-light"
          : "",
    ]
      .filter(Boolean)
      .join(" ");
    document.title =
      S.screen === "neutral" ? t("panicTitle") : "PHARE — " + t("tagline");
    var app = $("app");
    if (!app) return;
    if (S.screen === "neutral") {
      app.innerHTML = D.panic.neutral();
    } else if (S.screen === "lang") {
      app.innerHTML = langScreen();
    } else if (S.screen === "welcome") {
      app.innerHTML = welcomeScreen();
    } else {
      app.innerHTML = shell(inner());
    }
    window.scrollTo(0, 0);

    /* Barre de progression de l'orienteur (sans style inline, CSP stricte). */
    if (S.screen === "ori" && app.querySelector) {
      var bar = app.querySelector(".or-progress i");
      var st = D.orienteur.current();
      if (bar) bar.style.width = Math.round(((st.step + 1) / 5) * 100) + "%";
    }

    /* Carte plein écran : le focus part sur le bouton de fermeture. */
    if (S.screen === "card" && app.querySelector) {
      var close = app.querySelector('[data-act="back"]');
      if (close && close.focus) close.focus();
    }
  }

  /* ── Parole (Web Speech API, hors ligne) ───────────────── */

  function speak(text) {
    if (!text) return;
    var synth = window.speechSynthesis;
    var Utter = window.SpeechSynthesisUtterance;
    if (!synth || !Utter) return;
    var code =
      {
        fr: "fr-FR",
        en: "en-US",
        ar: "ar-SA",
        ps: "ps-AF",
        prs: "fa-AF",
        ti: "ti-ET",
      }[S.lang] || "fr-FR";
    try {
      synth.cancel();
      var u = new Utter(text);
      u.lang = code;
      u.rate = 0.95;
      synth.speak(u);
    } catch (e) {}
  }

  function speechText(id) {
    if (id && id.indexOf("lang-") === 0) {
      var l = LANGS.filter(function (x) {
        return x.id === id.slice(5);
      })[0];
      return l ? l.label : "";
    }
    if (id === "welcome") {
      var step = S.params.step || 0;
      var keys = [
        ["welcome1t", "welcome1d"],
        ["welcome2t", "welcome2d"],
        ["welcome3t", "welcome3d"],
      ][step];
      return keys ? t(keys[0]) + ". " + t(keys[1]) : "";
    }
    if (id === "aide") return t("aideTitle") + ". " + t("aideSub");
    if (id === "sea")
      return t("seaKey") + ". " + t("seaSay") + ". " + t("seaChannel");
    if (id === "p72") {
      var parts72 = [t("p72Title")];
      for (var pi = 0; pi < D.parcours72.length; pi++) {
        parts72.push(content(D.parcours72[pi].title).text);
        for (var ii = 0; ii < D.parcours72[pi].items.length; ii++)
          parts72.push(content(D.parcours72[pi].items[ii]).text);
      }
      return parts72.join(". ");
    }
    if (id === "parcours") {
      var partsMna = [t("pathTitle")];
      for (var si = 0; si < D.parcoursMna.length; si++)
        partsMna.push(
          content(D.parcoursMna[si].title).text +
            ". " +
            content(D.parcoursMna[si].desc).text,
        );
      return partsMna.join(". ");
    }
    if (id === "ori-q") {
      var st = D.orienteur.current();
      var qq = D.orienteurQuestions[st.step];
      if (!qq) return "";
      var parts = [content(qq.q).text];
      for (var oi = 0; oi < qq.options.length; oi++)
        parts.push(content(qq.options[oi].label).text);
      return parts.join(". ");
    }
    if (id && id.indexOf("place-") === 0) {
      var place = D.places.filter(function (p) {
        return p.id === id.slice(6);
      })[0];
      if (!place) return "";
      return (
        content(place.nameI18n || place.name).text +
        ". " +
        content(place.desc).text
      );
    }
    if (id && id.indexOf("home-") === 0) {
      var homeKeys = {
        "home-aide": ["tileAide", "tileAideSub"],
        "home-minor": ["tileMinor", "tileMinorSub"],
        "home-major": ["tileMajor", "tileMajorSub"],
        "home-show": ["tileShow", "tileShowSub"],
      }[id];
      return homeKeys ? t(homeKeys[0]) + ". " + t(homeKeys[1]) : "";
    }
    if (id && id.indexOf("gloss-") === 0) {
      var g = D.glossary.filter(function (x) {
        return x.id === id.slice(6);
      })[0];
      return g ? content(g.term).text + ". " + content(g.def).text : "";
    }
    if (id === "minor") {
      var m1 = D.modules.filter(function (m) {
        return m.id === "mod-01";
      })[0];
      return content(m1.keyPhrase).text;
    }
    if (id === "major") {
      var m3 = D.modules.filter(function (m) {
        return m.id === "mod-03";
      })[0];
      return content(m3.keyPhrase).text;
    }
    if (id && id.indexOf("module-") === 0) {
      var mod = D.modules.filter(function (m) {
        return m.id === id.slice(7);
      })[0];
      return mod ? content(mod.keyPhrase).text : "";
    }
    var card = D.cards.filter(function (c) {
      return c.id === id;
    })[0];
    if (card) return card.text[S.lang] || card.text.fr;
    return "";
  }

  /* ── Actions ───────────────────────────────────────────── */

  function toggleDoc(index) {
    var saved = D.storage.getJSON("docs", []);
    var pos = saved.indexOf(index);
    if (pos >= 0) saved.splice(pos, 1);
    else saved.push(index);
    D.storage.setJSON("docs", saved);
  }

  function wipe() {
    if (typeof window.confirm === "function" && !window.confirm(t("wipeAsk")))
      return;
    D.storage.wipeAll();
    S.stack = [];
    S.filters = { city: "", cat: "" };
    S.team = false;
    S.code = "";
    S.seenWelcome = false;
    S.textScale = "normal";
    S.theme = "";
    S.screen = "lang";
    S.params = {};
    paint();
  }

  function startOri() {
    D.orienteur.start();
    router.replace("ori");
  }

  function handle(act, id) {
    switch (act) {
      case "setlang":
        D.store.setLang(id);
        if (!S.seenWelcome) router.replace("welcome");
        else if (S.stack.length) router.back();
        else router.replace("home");
        break;
      case "wnext":
        if ((S.params.step || 0) < 2) {
          S.params.step = (S.params.step || 0) + 1;
          paint();
        } else {
          D.store.markWelcome();
          S.stack = [];
          router.replace("home");
        }
        break;
      case "wskip":
        D.store.markWelcome();
        S.stack = [];
        router.replace("home");
        break;
      case "tab":
        S.stack = [];
        router.replace(id);
        break;
      case "go":
        router.go(id);
        break;
      case "back":
        router.back();
        break;
      case "lang":
        router.go("lang");
        break;
      case "menu":
        router.go("menu");
        break;
      case "docs":
        router.go("docs");
        break;
      case "gloss":
        router.go("gloss");
        break;
      case "about":
        router.go("about");
        break;
      case "sea":
        router.go("sea");
        break;
      case "team":
        S.team = false;
        S.code = "";
        S.codeError = false;
        router.go("team");
        break;
      case "adult":
        router.go("adult");
        break;
      case "rights":
        router.go("rights");
        break;
      case "aide":
        router.go("aide");
        break;
      case "where":
        router.go("where");
        break;
      case "module":
        router.go("module", { id: id });
        break;
      case "place":
        router.go("place", { id: id });
        break;
      case "card":
        router.go("card", { id: id });
        break;
      case "gloss-term":
        router.go("glossTerm", { id: id });
        break;
      case "cat":
        S.filters.cat = id || "";
        paint();
        break;
      case "city":
        S.filters.city = id || "";
        paint();
        break;
      case "catgo":
        S.filters = { city: "", cat: id || "" };
        S.stack = [];
        router.replace("where");
        break;
      case "widen":
        S.filters = { city: "", cat: "" };
        paint();
        break;
      case "ori-start":
        startOri();
        break;
      case "ori":
        if (D.orienteur.answer(id)) paint();
        else router.replace("oriResults");
        break;
      case "ori-back":
        D.orienteur.back();
        paint();
        break;
      case "ori-restart":
        D.orienteur.start();
        router.replace("ori");
        break;
      case "doc":
        toggleDoc(+id);
        paint();
        break;
      case "speak":
        speak(speechText(id));
        break;
      case "big":
        D.store.setTextScale(S.textScale === "big" ? "normal" : "big");
        paint();
        break;
      case "theme":
        D.store.setTheme(S.theme === "dark" ? "light" : "dark");
        paint();
        break;
      case "wipe":
        wipe();
        break;
      case "quit":
        D.panic.activate();
        break;
      case "code":
        if (S.code.length < 4) S.code += id;
        S.codeError = false;
        paint();
        break;
      case "code-clear":
        S.code = "";
        S.codeError = false;
        paint();
        break;
      case "code-ok":
        if (D.team.check(S.code)) {
          S.team = true;
          S.code = "";
          S.codeError = false;
        } else {
          S.codeError = true;
          S.code = "";
        }
        paint();
        break;
      case "team-exit":
        S.team = false;
        S.stack = [];
        router.replace("about");
        break;
      case "team-export":
        if (window.navigator && window.navigator.clipboard)
          try {
            window.navigator.clipboard.writeText(D.team.exportText());
          } catch (e) {}
        break;
      default:
        break;
    }
  }

  /* ── Démarrage ─────────────────────────────────────────── */

  function start() {
    var app = $("app");
    if (!app) return;

    /* Appui long sur le logo (écran À propos) : ouvre le mode équipe. */
    var press = null;
    document.addEventListener("pointerdown", function (e) {
      var el =
        e.target && e.target.closest
          ? e.target.closest("[data-act='logo']")
          : null;
      if (!el) return;
      press = window.setTimeout(function () {
        S.team = false;
        S.code = "";
        S.codeError = false;
        router.go("team");
      }, 2000);
    });
    document.addEventListener("pointerup", function () {
      if (press) window.clearTimeout(press);
      press = null;
    });

    /* Vue plein écran d'une carte : le focus reste dans la carte. */
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Tab" || S.screen !== "card") return;
      var box = document.querySelector(".fullcard");
      if (!box || !box.querySelectorAll) return;
      var items = box.querySelectorAll(
        'button, a[href], [tabindex]:not([tabindex="-1"])',
      );
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    document.addEventListener("click", function (e) {
      var el =
        e.target && e.target.closest ? e.target.closest("[data-act]") : null;
      if (!el) return;
      var act = el.getAttribute("data-act");
      var id = el.getAttribute("data-id");
      if (act === "none") return;
      handle(act, id);
    });

    S.screen = S.seenWelcome ? "home" : "lang";
    S.stack = [];
    paint();
  }

  D.app = { paint: paint, start: start, handle: handle, speak: speak };

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", start);
  else start();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
})();
