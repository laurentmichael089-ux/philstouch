/* Phil's Touch — classy theme switcher */
(function () {
  "use strict";

  var THEMES = [
    { id: "noir", label: "Noir & Gold" },
    { id: "ivory", label: "Ivory" },
    { id: "emerald", label: "Emerald" },
    { id: "bordeaux", label: "Bordeaux" }
  ];

  var KEY = "philstouch-theme";
  var root = document.documentElement;

  function apply(id) {
    if (id === "noir") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", id);
    try { localStorage.setItem(KEY, id); } catch (e) {}
    document.querySelectorAll(".theme-swatch").forEach(function (s) {
      s.classList.toggle("is-on", s.getAttribute("data-theme-value") === id);
    });
  }

  var saved = "noir";
  try { saved = localStorage.getItem(KEY) || "noir"; } catch (e) {}
  apply(saved);

  function build() {
    var picker = document.createElement("div");
    picker.className = "theme-picker";
    picker.setAttribute("role", "group");
    picker.setAttribute("aria-label", "Colour theme");

    var label = document.createElement("span");
    label.className = "theme-picker-label";
    label.textContent = "Theme";
    picker.appendChild(label);

    THEMES.forEach(function (t) {
      var btn = document.createElement("button");
      btn.className = "theme-swatch";
      btn.type = "button";
      btn.setAttribute("data-theme-value", t.id);
      btn.setAttribute("aria-label", t.label);
      btn.title = t.label;
      if (t.id === saved) btn.classList.add("is-on");
      btn.addEventListener("click", function () { apply(t.id); });
      picker.appendChild(btn);
    });

    document.body.appendChild(picker);
  }

  if (document.body) build();
  else document.addEventListener("DOMContentLoaded", build);
})();
