/* PHARE — contrôle de fraîcheur : 90 jours. */
(function () {
  "use strict";
  var LIMIT = 90 * 24 * 60 * 60 * 1000;

  function daysSince(iso, now) {
    if (!iso) return Infinity;
    var d = new Date(iso + "T00:00:00");
    if (isNaN(d.getTime())) return Infinity;
    return Math.floor(((now || new Date()) - d) / (24 * 60 * 60 * 1000));
  }

  function isStale(place, now) {
    if (!place || !place.verifiedAt) return true;
    var d = new Date(place.verifiedAt + "T00:00:00");
    if (isNaN(d.getTime())) return true;
    return (now || new Date()) - d > LIMIT;
  }

  function stalePlaces(now) {
    return (window.PHARE.places || []).filter(function (p) {
      return isStale(p, now);
    });
  }

  window.PHARE = window.PHARE || {};
  window.PHARE.freshness = {
    limitDays: 90,
    daysSince: daysSince,
    isStale: isStale,
    stalePlaces: stalePlaces,
  };
})();
