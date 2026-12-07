/* PHARE — état de session et préférences locales (clés phare.*). */
(function () {
  "use strict";
  var st = window.PHARE.storage;

  var state = {
    lang: st.get("lang") || "fr",
    textScale: st.get("textScale") === "big" ? "big" : "normal",
    theme: st.get("theme") || "",
    seenWelcome: st.get("seenWelcome") === "1",
    screen: "lang",
    params: {},
    stack: [],
    filters: { city: "", cat: "" },
    ori: null,
    team: false,
    code: "",
    codeError: false,
    sos: false,
  };

  function setLang(id) {
    state.lang = id;
    st.set("lang", id);
  }

  function setTextScale(v) {
    state.textScale = v;
    st.set("textScale", v);
  }

  function setTheme(v) {
    state.theme = v;
    if (v) st.set("theme", v);
    else st.remove("theme");
  }

  function markWelcome() {
    state.seenWelcome = true;
    st.set("seenWelcome", "1");
  }

  window.PHARE = window.PHARE || {};
  window.PHARE.store = {
    state: state,
    setLang: setLang,
    setTextScale: setTextScale,
    setTheme: setTheme,
    markWelcome: markWelcome,
  };
})();
