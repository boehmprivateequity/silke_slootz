/* Page02 · Lebensende & Übergang: Bilder groß anzeigen */
(function () {
  var dlg = document.getElementById("le-dlg");
  if (!dlg || !dlg.showModal) return;
  var img = dlg.querySelector("img"), cap = dlg.querySelector("p");
  document.querySelectorAll(".le-zoom").forEach(function (b) {
    b.addEventListener("click", function () {
      img.src = b.dataset.src;
      img.alt = (b.querySelector("img") || {}).alt || "";
      cap.textContent = b.dataset.cap || "";
      dlg.showModal();
    });
  });
  dlg.querySelector(".le-close").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
})();
