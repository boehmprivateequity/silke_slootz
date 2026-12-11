/* Page04 · Who’s Who-Kacheln öffnen und Formular „Eintragen oder Termin melden“ */
(function () {
  // + öffnet die Rückseite einer Kachel, ein zweiter Klick oder Escape schließt sie
  document.querySelectorAll(".ww-plus").forEach(function (b) {
    b.addEventListener("click", function () {
      var back = document.getElementById(b.getAttribute("aria-controls"));
      var open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", open ? "true" : "false");
      back.hidden = !open;
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    document.querySelectorAll('.ww-plus[aria-expanded="true"]').forEach(function (b) { b.click(); });
  });

  // Formular: Datumsfeld nur bei Veranstaltungen, Versand per WhatsApp oder E-Mail
  var f = document.getElementById("ww-form");
  if (!f) return;
  var datum = f.querySelector(".mit-ev");
  f.querySelectorAll('input[name="art"]').forEach(function (r) {
    r.addEventListener("change", function () { datum.hidden = f.art.value !== "Veranstaltung veröffentlichen"; });
  });
  f.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var d = new FormData(f), lines = [d.get("art")];
    [["name", "Name"], ["web", "Website"], ["bereich", "Bereich"], ["region", "Region"], ["ort", "Ort"], ["datum", "Datum"], ["text", "Kurzbeschreibung"], ["mail", "E-Mail"]].forEach(function (k) {
      var v = (d.get(k[0]) || "").toString().trim();
      if (v && !(k[0] === "datum" && datum.hidden)) lines.push(k[1] + ": " + v);
    });
    var text = lines.join("\n");
    if (ev.submitter && ev.submitter.value === "mail") {
      location.href = "mailto:silke.slootz@web.de?subject=" + encodeURIComponent(d.get("art") + ": " + d.get("name")) + "&body=" + encodeURIComponent(text);
    } else {
      window.open("https://wa.me/491791239006?text=" + encodeURIComponent(text), "_blank", "noopener");
    }
  });
})();
