/* Verzeichnis (Seite 03, Abschnitt 08): Matrix ohne Namen, + öffnet die Einträge */
(function () {
  "use strict";
  var box = document.getElementById("vz");
  if (!box || !window.ANBIETER) return;
  var DATA = window.ANBIETER;
  var AREAS = ["Heilen & Energie", "Medialität & Jenseits", "Begleitung", "Deutung & Symbole", "Körper, Atem & Stille", "Natur, Ahnen & Ritual", "Herkunft & frühere Leben", "Liebe, Einheit & Mystik"];
  var REG = [["EU", "Europa", ["DACH", "EU"]], ["INT", "International", ["AM", "AS", "LA"]]];
  function inReg(x, r) { return r[2].indexOf(x.r) > -1; }
  var ART = { p: "Lebt & wirkt", v: "Werk lebt weiter", o: "Ort / Zentrum" };
  var grid = box.querySelector(".vz-grid"), panel = box.querySelector(".vz-panel"), list = panel.querySelector("ul"), title = panel.querySelector("h3"), q = box.querySelector(".vz-search input");

  function L(s) { var m = window.TXT && window.TXT[document.documentElement.lang]; return (m && m[s]) || s; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // Matrix bauen: Zeilen = Bereiche, Spalten = Regionen, nur Punkte und Zahl
  var html = '<div class="vz-h"></div>' + REG.map(function (r) { return '<div class="vz-h">' + r[1] + "</div>"; }).join("");
  AREAS.forEach(function (name, i) {
    var b = i + 1;
    html += '<div class="vz-area"><b>' + b + "</b><span>" + esc(name) + "</span></div>";
    REG.forEach(function (r) {
      var e = DATA.filter(function (x) { return x.b === b && inReg(x, r); });
      if (!e.length) { html += '<div class="vz-cell is-empty" aria-hidden="true"><i></i></div>'; return; }
      var dots = e.map(function (x) { return '<i class="vz-' + x.a + '"></i>'; }).join("");
      html += '<button type="button" class="vz-cell" data-b="' + b + '" data-r="' + r[0] + '" aria-expanded="false" aria-label="' + esc(name) + ", " + r[1] + ": " + e.length + " " + L("Einträge öffnen") + '"><span class="vz-dots">' + dots + '</span><span class="vz-plus">+</span></button>';
    });
  });
  grid.innerHTML = html;

  function show(items, head, btn) {
    grid.querySelectorAll(".vz-cell[aria-expanded=true]").forEach(function (c) { c.setAttribute("aria-expanded", "false"); });
    if (btn) btn.setAttribute("aria-expanded", "true");
    title.textContent = head + " · " + items.length + " " + L(items.length === 1 ? "Eintrag" : "Einträge");
    list.innerHTML = items.length ? items.map(function (x) {
      var link = x.u ? '<a href="' + esc(x.u) + '" target="_blank" rel="noopener">' + L("Website öffnen ↗") + '</a>' : '<span class="vz-nolink">' + L("Kontakt folgt") + '</span>';
      return '<li class="vz-' + x.a + '"><div class="vz-top"><strong>' + esc(x.n) + "</strong><em>" + L(ART[x.a]) + "</em></div><small>" + esc(x.o) + " · " + esc(L(AREAS[x.b - 1])) + "</small><p>" + esc(x.t) + "</p>" + link + "</li>";
    }).join("") : '<li class="vz-none">' + L("Nichts gefunden.") + '</li>';
    panel.hidden = false;
  }

  grid.addEventListener("click", function (ev) {
    var c = ev.target.closest(".vz-cell[data-b]");
    if (!c) return;
    if (c.getAttribute("aria-expanded") === "true") { close(); return; }
    var b = +c.dataset.b, r = c.dataset.r;
    var reg = REG.filter(function (x) { return x[0] === r; })[0][1];
    var rr = REG.filter(function (x) { return x[0] === r; })[0];
    show(DATA.filter(function (x) { return x.b === b && inReg(x, rr); }), L(AREAS[b - 1]) + " · " + L(reg), c);
    if (q) q.value = "";
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  function close() { panel.hidden = true; grid.querySelectorAll(".vz-cell[aria-expanded=true]").forEach(function (c) { c.setAttribute("aria-expanded", "false"); }); }
  panel.querySelector(".vz-close").addEventListener("click", close);

  // Suche über Name, Ort und Text
  if (q) q.addEventListener("input", function () {
    var s = q.value.trim().toLowerCase();
    if (s.length < 2) { close(); return; }
    show(DATA.filter(function (x) { return (x.n + " " + x.o + " " + x.t + " " + AREAS[x.b - 1]).toLowerCase().indexOf(s) > -1; }), L("Suche") + " „" + q.value.trim() + "“");
  });

  var cnt = box.querySelector(".vz-count");
  if (cnt) cnt.textContent = DATA.length;

  // Eintrag vorschlagen: Nachricht an Silke per WhatsApp, nichts wird gespeichert
  var f = document.getElementById("vz-form");
  if (f) f.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var d = new FormData(f);
    var text = "Eintrag für das Verzeichnis\nName: " + d.get("name") + "\nWebsite: " + d.get("web") + "\nBereich: " + d.get("bereich") + "\nOrt: " + d.get("ort") + "\nKurzbeschreibung: " + d.get("text");
    window.open("https://wa.me/491791239006?text=" + encodeURIComponent(text), "_blank", "noopener");
  });
})();
