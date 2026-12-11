/* Chinesisch zusammensetzen: ZH ist nach englischem Text sortiert, daraus entstehen DICT.zh und TXT.zh. Muss direkt vor app.js geladen werden. */
(function () {
  var Z = window.ZH || {}, D = window.DICT = window.DICT || {}, T = window.TXT = window.TXT || {};
  function z(en) { return en && (Z[en] || Z[String(en).trim()]); }
  var d = D.zh = D.zh || {}, t = T.zh = T.zh || {}, k;
  for (k in (D.en || {})) if (!d[k] && z(D.en[k])) d[k] = z(D.en[k]);
  for (k in (T.en || {})) if (!t[k] && z(T.en[k])) t[k] = z(T.en[k]);
})();
