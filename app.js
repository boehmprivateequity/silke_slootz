/* Gemeinsames Skript für index.html und index2.html */
(function () {
  "use strict";
  var root = document.documentElement;
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var DICT = window.DICT || {};
  var META = document.body.dataset.meta || "meta";

  // Deutsch steht im HTML und wird hier als Wörterbuch eingelesen
  var de = DICT.de = DICT.de || {};
  $$("[data-i18n]").forEach(function (e) { if (!(e.dataset.i18n in de)) de[e.dataset.i18n] = e.textContent; });
  $$("[data-i18n-attr]").forEach(function (e) {
    var p = e.dataset.i18nAttr.split(":");
    if (!(p[1] in de)) de[p[1]] = e.getAttribute(p[0]);
  });
  de[META + ".title"] = document.title;
  de[META + ".desc"] = $('meta[name="description"]').content;

  var lang = "de";
  function t(key) { return (DICT[lang] && DICT[lang][key]) || de[key] || ""; }
  function waUrl(text) { return "https://wa.me/491791239006?text=" + encodeURIComponent(text); }

  function setLang(l) {
    lang = DICT[l] ? l : "de";
    root.lang = lang;
    document.title = t(META + ".title");
    $('meta[name="description"]').content = t(META + ".desc");
    $$("[data-i18n]").forEach(function (e) { e.textContent = t(e.dataset.i18n); });
    $$("[data-i18n-attr]").forEach(function (e) {
      var p = e.dataset.i18nAttr.split(":");
      e.setAttribute(p[0], t(p[1]));
    });
    $$("[data-wa]").forEach(function (a) { a.href = waUrl(t("wa.hello")); });
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    var st = $(".status");
    if (st) st.textContent = "";
    texts();
  }

  // Übrige Texte (Seiten ohne data-i18n): deutscher Text -> Übersetzung aus window.TXT
  var orig = new WeakMap(), origAttr = new WeakMap();
  function texts() {
    var map = (window.TXT && window.TXT[lang]) || {};
    var scope = document.querySelectorAll("header, main, footer, .langnote");
    Array.prototype.forEach.call(scope, function (root) {
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      for (var n = w.nextNode(); n; n = w.nextNode()) {
        if (n.parentElement.closest("script, style")) continue;
        var ke = n.parentElement.closest("[data-i18n]");
        if (ke && DICT[lang] && DICT[lang][ke.dataset.i18n]) continue;
        if (!orig.has(n)) orig.set(n, n.nodeValue);
        var o = orig.get(n), k = o.trim();
        n.nodeValue = (k && map[k]) ? o.replace(k, map[k]) : o;
      }
      root.querySelectorAll("[alt], [aria-label], [title], [placeholder]").forEach(function (e) {
        if (e.hasAttribute("data-i18n-attr")) return;
        ["alt", "aria-label", "title", "placeholder"].forEach(function (a) {
          if (!e.hasAttribute(a)) return;
          var m = origAttr.get(e) || {}; if (!(a in m)) { m[a] = e.getAttribute(a); origAttr.set(e, m); }
          e.setAttribute(a, map[m[a]] || m[a]);
        });
      });
    });
  }

  // Startsprache: Link (?lang=), sonst letzte Wahl, sonst Deutsch
  var START = "de";
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  setLang(new URLSearchParams(location.search).get("lang") || saved || START);
  $$(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      setLang(b.dataset.lang);
      try { localStorage.setItem("lang", lang); } catch (e) {}
    });
  });

  // Menü am Handy
  var nav = $("#nav"), burger = $(".burger");
  function menu(open) {
    nav.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  }
  burger.addEventListener("click", function () { menu(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) menu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) { menu(false); burger.focus(); }
  });
  document.addEventListener("click", function (e) { if (!e.target.closest(".header")) menu(false); });
  $(".header").addEventListener("focusout", function (e) {
    if (e.relatedTarget && !e.relatedTarget.closest(".header")) menu(false);
  });

  if ($("#gallery")) gallery();
  if ($(".page")) pages();
  else { $$(".page-mark b").forEach(function (b, i) { b.textContent = (i < 9 ? "0" : "") + (i + 1); }); anchor(); }
  if ($("#request")) request();
  $$("[data-tabs]").forEach(tabs);
  observers();

  // Galerie "Mein Weg"
  function gallery() {
    var gal = $("#gallery"), arrows = $$("[data-scroll]");
    function update() {
      arrows[0].disabled = gal.scrollLeft < 8;
      arrows[1].disabled = gal.scrollLeft + gal.clientWidth > gal.scrollWidth - 8;
    }
    arrows.forEach(function (b) {
      b.addEventListener("click", function () {
        var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
        gal.scrollBy({ left: (gal.firstElementChild.offsetWidth + 20) * Number(b.dataset.scroll), behavior: calm ? "auto" : "smooth" });
      });
    });
    gal.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  // Normale Seiten: zu #abschnitt springen, auch nachdem Bilder geladen sind
  function anchor() {
    var el = location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null;
    if (!el || el.id === "main") return;
    var go = function () { el.scrollIntoView({ behavior: "instant" }); };
    go();
    if (document.readyState !== "complete") window.addEventListener("load", go, { once: true });
  }

  // Ebenen: pro Adresse (#quelle, #seelen ...) eine eigene Seite
  function pages() {
    var all = $$(".page"), main = $("#main"), first = true;
    function show() {
      var id = location.hash.slice(1);
      if (id === "main") return;
      var inner = id ? document.getElementById(id) : null;
      var target = all.filter(function (p) { return p.id === id; })[0] || (inner && inner.closest(".page")) || all[0];
      all.forEach(function (p) { p.hidden = p !== target; });
      // Abschnittsnummern der sichtbaren Ansicht fortlaufend zählen (01, 02 …)
      var n = 0;
      $$(".page-mark b").forEach(function (b) { var pg = b.closest(".page"); if (pg && pg.hidden) return; n++; b.textContent = (n < 10 ? "0" : "") + n; });
      $$("#nav [aria-current]").forEach(function (a) { a.setAttribute("aria-current", target === all[0] ? "page" : "true"); });
      if (!first) (target.querySelector("h1, h2") || main).focus({ preventScroll: true });
      if (inner && inner !== target) jump(inner); else window.scrollTo({ top: 0, behavior: "instant" });
      first = false;
    }
    // Zu einem Abschnitt innerhalb einer Seite springen (z. B. #chakren), auch nachdem Bilder geladen sind
    function jump(el) {
      el.scrollIntoView({ behavior: "instant" });
      if (document.readyState !== "complete") window.addEventListener("load", function () { el.scrollIntoView({ behavior: "instant" }); }, { once: true });
    }
    window.addEventListener("hashchange", show);
    show();
  }

  function observers() {
    if (!("IntersectionObserver" in window)) {
      $$(".reveal").forEach(function (e) { e.classList.add("in"); });
      return;
    }
    var rev = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); rev.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -6% 0px" });
    $$(".reveal").forEach(function (e) { rev.observe(e); });

    var dockBar = $("#dock");
    if (!dockBar) return;
    var links = $$("#nav a");
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute("href") === "#" + e.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main > section").forEach(function (s) { spy.observe(s); });

    // Kontaktleiste ausblenden, solange Start oder Kontakt zu sehen sind
    var seen = {};
    var dock = new IntersectionObserver(function (es) {
      es.forEach(function (e) { seen[e.target.id] = e.isIntersecting; });
      dockBar.classList.toggle("away", !!(seen.start || seen.kontakt));
    });
    ["#start", "#kontakt"].forEach(function (s) { if ($(s)) dock.observe($(s)); });
  }

  // Schritte A bis G: immer nur ein Text sichtbar
  function tabs(box) {
    var list = Array.prototype.slice.call(box.querySelectorAll('[role="tab"]'));
    function pick(tab, focus) {
      list.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tab.focus();
    }
    list.forEach(function (t, i) {
      t.addEventListener("click", function () { pick(t); });
      t.addEventListener("keydown", function (e) {
        var k = e.key, n = null;
        if (k === "ArrowDown" || k === "ArrowRight") n = list[(i + 1) % list.length];
        if (k === "ArrowUp" || k === "ArrowLeft") n = list[(i - 1 + list.length) % list.length];
        if (k === "Home") n = list[0];
        if (k === "End") n = list[list.length - 1];
        if (n) { e.preventDefault(); pick(n, true); }
      });
    });
    pick(list.filter(function (t) { return t.getAttribute("aria-selected") === "true"; })[0] || list[0]);
  }

  // Anfrage: öffnet WhatsApp mit vorbereitetem Text
  function request() {
    var name = $("#f-name"), err = $("#f-name-e"), status = $(".status");
    function invalid(on) {
      err.hidden = !on;
      if (on) name.setAttribute("aria-invalid", "true"); else name.removeAttribute("aria-invalid");
    }
    name.addEventListener("input", function () { if (name.value.trim()) invalid(false); });
    $("#request").addEventListener("submit", function (e) {
      e.preventDefault();
      if (!name.value.trim()) { invalid(true); name.focus(); return; }
      invalid(false);
      var lines = [t("wa.name") + " " + name.value.trim() + ".", t("wa.topic") + " " + t($("#f-topic").value)];
      var msg = $("#f-msg").value.trim();
      if (msg) lines.push("", msg);
      var a = document.createElement("a");
      a.href = waUrl(lines.join("\n"));
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = t("fo.link");
      status.textContent = t("fo.ok") + " ";
      status.appendChild(a);
      a.click();
    });
  }
})();
