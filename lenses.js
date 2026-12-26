/* ARX lenses: a non-coercive reading instrument. No identity, no tracking. */
(function () {
  "use strict";
  var C = window.ArxSiteContract;
  if (!C) return;

  var DATA = {
    en: {
      earth: {
        claim: "A passing test proves the behavior it asserts.",
        counter: "It says nothing about behavior no test asserts."
      },
      sky: {
        claim: "A public graph makes every module visible.",
        counter: "Visibility is not correctness; read the implementation."
      },
      air: {
        claim: "Two languages share one contract.",
        counter: "Parity checks keys, not the nuance of meaning."
      },
      switch: "Lens changed"
    },
    fa: {
      earth: {
        claim: "تستِ Pass رفتاری را که می‌سنجد ثابت می‌کند.",
        counter: "دربارهٔ رفتاری که هیچ تستی نمی‌سنجد، چیزی نمی‌گوید."
      },
      sky: {
        claim: "نمودارِ عمومی هر ماژول را دیدنی می‌کند.",
        counter: "دیدنی بودن، درستی نیست؛ پیاده‌سازی را بخوان."
      },
      air: {
        claim: "دو زبان یک قرارداد را شریکند.",
        counter: "برابری، کلیدها را می‌سنجد نه ظرافتِ معنا را."
      },
      switch: "لنز تغییر کرد"
    }
  };
  var ORDER = ["earth", "sky", "air"];
  var current = "air", showCounter = false;
  var html = document.documentElement, buttons = [], claimEl, counterEl, counterBtn;
  function lang() { return html.lang === "fa" ? "fa" : "en"; }
  function render() {
    var d = DATA[lang()][current];
    html.dataset.lens = current;
    buttons.forEach(function (b) {
      var on = b.getAttribute("data-lens-choice") === current;
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    claimEl.textContent = d.claim;
    counterEl.textContent = d.counter;
    counterEl.hidden = !showCounter;
    counterBtn.setAttribute("aria-expanded", showCounter ? "true" : "false");
  }
  function setLens(id, announce) {
    if (ORDER.indexOf(id) < 0) return;
    current = id;
    showCounter = false;
    render();
    if (announce) {
      var live = document.getElementById("live");
      if (live) live.textContent = DATA[lang()].switch;
      if (window.ArxMetrics) window.ArxMetrics.mark("lens-switch");
    }
    try { localStorage.setItem("arx-lens", current); } catch (e) {}
  }
  window.ArxLenses = {
    setLens: setLens,
    getLens: function () { return current; },
    toggleCounter: function () { showCounter = !showCounter; render(); }
  };
  function init() {
    buttons = [].slice.call(document.querySelectorAll("[data-lens-choice]"));
    claimEl = document.querySelector("[data-lens-claim]");
    counterEl = document.querySelector("[data-lens-counter-text]");
    counterBtn = document.querySelector("[data-lens-counter-btn]");
    if (!buttons.length || !claimEl || !counterEl || !counterBtn) return;
    buttons.forEach(function (b) {
      b.addEventListener("click", function () { setLens(b.getAttribute("data-lens-choice"), true); });
    });
    counterBtn.addEventListener("click", function () { window.ArxLenses.toggleCounter(); });
    var saved = null;
    try { saved = localStorage.getItem("arx-lens"); } catch (e) {}
    setLens(saved && ORDER.indexOf(saved) >= 0 ? saved : "air", false);
  }
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", init);
  else init();
})();
