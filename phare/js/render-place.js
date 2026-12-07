/* PHARE — rendu des lieux et calcul « ouvert maintenant ». */
(function () {
  "use strict";
  var t = window.PHARE.i18n.t;
  var content = window.PHARE.i18n.content;
  var esc = window.PHARE.dom.esc;

  var DAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

  function dayKey(now) {
    return DAY_KEYS[(now || new Date()).getDay()];
  }

  function minutes(hhmm) {
    var p = String(hhmm).split(":");
    return +p[0] * 60 + +p[1];
  }

  function todaySlots(place, now) {
    var hours = (place && place.hours) || {};
    return hours[dayKey(now)] || [];
  }

  function openNow(place, now) {
    if (!place) return false;
    now = now || new Date();
    var today = todaySlots(place, now);
    var cur = now.getHours() * 60 + now.getMinutes();
    var i;
    for (i = 0; i < today.length; i++) {
      var slot = today[i];
      var parts = slot.split("-");
      if (
        parts.length === 2 &&
        minutes(parts[0]) <= cur &&
        cur < minutes(parts[1])
      )
        return true;
    }
    if (place.timeNote === "morning" && cur < 12 * 60) return true;
    if (place.timeNote === "noTime") return true;
    return false;
  }

  function slotText(place) {
    if (place.timeNote === "noTime") return t("noTime");
    if (place.timeNote === "morning") return t("morning");
    var slots = todaySlots(place);
    if (!slots.length) return "";
    return slots.join(" · ");
  }

  function weekHtml(place) {
    var keys = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
    var rows = "";
    for (var i = 0; i < keys.length; i++) {
      var list = (place.hours && place.hours[keys[i]]) || [];
      rows +=
        '<div class="wk"><span>' +
        esc(t("d" + (i + 1))) +
        "</span><b>" +
        esc(list.length ? list.join(" · ") : "—") +
        "</b></div>";
    }
    return (
      '<details class="week"><summary>' +
      esc(t("week")) +
      "</summary>" +
      rows +
      "</details>"
    );
  }

  function cityName(id) {
    var c = (window.PHARE.cities || []).filter(function (x) {
      return x.id === id;
    })[0];
    return c ? content(c.name).text : id;
  }

  function catLabel(id) {
    var c = (window.PHARE.categories || []).filter(function (x) {
      return x.id === id;
    })[0];
    return c ? content(c.label).text : id;
  }

  function sorted(list) {
    var now = new Date();
    return list.slice().sort(function (a, b) {
      var oa = openNow(a, now) ? 0 : 1;
      var ob = openNow(b, now) ? 0 : 1;
      if (oa !== ob) return oa - ob;
      if (a.city !== b.city) return a.city < b.city ? -1 : 1;
      return a.number - b.number;
    });
  }

  function filtered(city, cat) {
    return sorted(
      (window.PHARE.places || []).filter(function (p) {
        if (p.visibleIn.indexOf("phare") < 0) return false;
        if (city && p.city !== city) return false;
        if (cat && p.categories.indexOf(cat) < 0) return false;
        return true;
      }),
    );
  }

  function card(place) {
    var open = openNow(place);
    var name = content(place.nameI18n || place.name).text;
    return (
      '<button class="card svc" data-act="place" data-id="' +
      esc(place.id) +
      '"><span class="ci">' +
      (place.categories.indexOf("sleep") >= 0 ? "🛏️" : "📍") +
      '</span><span class="cb"><span class="ttl">' +
      esc(name) +
      '</span><span class="sub">' +
      esc(place.address || t("noPlace")) +
      '</span><span class="badge ' +
      (open ? "ok" : "off") +
      '">' +
      esc(open ? t("openNow") : t("closed")) +
      (slotText(place) ? " · " + esc(slotText(place)) : "") +
      "</span></span></button>"
    );
  }

  function screen(place) {
    var name = content(place.nameI18n || place.name).text;
    var open = openNow(place);
    var h =
      '<h1 class="h1">' +
      esc(name) +
      '</h1><p class="muted">' +
      esc(place.org || "") +
      "</p>";
    h +=
      '<p class="addr">' +
      esc(place.address || t("noPlace")) +
      (place.landmark ? " · " + esc(place.landmark) : "") +
      "</p>";
    h +=
      '<p><span class="badge ' +
      (open ? "ok" : "off") +
      '">' +
      esc(open ? t("openNow") : t("closed")) +
      "</span></p>";
    if (slotText(place))
      h +=
        '<p class="desc">' +
        esc(t("today")) +
        " : " +
        esc(slotText(place)) +
        "</p>";
    var cats = place.categories.map(catLabel).join(" · ");
    if (cats) h += '<p class="mini">' + esc(cats) + "</p>";
    var d = content(place.desc);
    if (d.text) h += '<p class="desc">' + esc(d.text) + "</p>";
    h += weekHtml(place);
    h +=
      '<p class="mini">' +
      esc(t("langsLabel")) +
      " : " +
      esc((place.langs || []).join(", ")) +
      (place.free ? " · " + esc(t("freeLabel")) : "") +
      "</p>";
    if (place.verifiedAt)
      h +=
        '<p class="notice">' +
        esc(t("verifiedOn")) +
        " " +
        esc(place.verifiedAt) +
        "</p>";
    if (place.phone)
      h +=
        '<a class="btn primary" href="tel:' +
        esc(place.phone) +
        '">' +
        esc(t("callBtn")) +
        " " +
        esc(place.phone) +
        "</a>";
    if (place.gps)
      h +=
        '<a class="btn ghost" target="_blank" rel="noopener noreferrer" href="https://www.openstreetmap.org/?mlat=' +
        place.gps.lat +
        "&mlon=" +
        place.gps.lng +
        "#map=17/" +
        place.gps.lat +
        "/" +
        place.gps.lng +
        '">' +
        esc(t("routeBtn")) +
        "</a>";
    return h;
  }

  window.PHARE = window.PHARE || {};
  window.PHARE.renderPlace = {
    openNow: openNow,
    slotText: slotText,
    weekHtml: weekHtml,
    cityName: cityName,
    catLabel: catLabel,
    filtered: filtered,
    card: card,
    screen: screen,
  };
})();
