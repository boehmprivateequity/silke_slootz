/* Neue Seitenstruktur (Page01–Page05): Seitentitel und Weiterlesen-Links. Chinesisch über window.ZH (Schlüssel = Englisch). */
(function () {
  var D = window.DICT = window.DICT || {};
  function M(key, en, pt, es) { (D.en = D.en || {})[key] = en; (D.pt = D.pt || {})[key] = pt; (D.es = D.es || {})[key] = es; }
  M("meta5.title", "Services · Silke – the medium", "Serviços · Silke – a médium", "Servicios · Silke – la médium");
  M("meta5.desc", "Contact with the spiritual world, channeling, energy work, family constellations and tarot with Silke in Munich.",
    "Contacto com o mundo espiritual, channeling, trabalho energético, constelações familiares e tarot com a Silke em Munique.",
    "Contacto con el mundo espiritual, channeling, trabajo energético, constelaciones familiares y tarot con Silke en Múnich.");
  M("meta6.title", "Contact · Silke – the medium", "Contacto · Silke – a médium", "Contacto · Silke – la médium");
  M("meta6.desc", "Request an appointment with Silke by phone, WhatsApp or the request form.",
    "Peça uma marcação à Silke por telefone, WhatsApp ou através do formulário.",
    "Pide una cita con Silke por teléfono, WhatsApp o mediante el formulario.");
  M("meta3.title", "About Silke · Paths of spirituality · Silke – the medium", "Sobre a Silke · Caminhos da espiritualidade · Silke – a médium", "Sobre Silke · Caminos de la espiritualidad · Silke – la médium");

  var T = window.TXT_ADD;
  if (T) {
    T("Alle Leistungen im Detail", "All services in detail", "Todos os serviços em detalhe", "Todos los servicios en detalle");
    T("Alle Ebenen im Detail", "All levels in detail", "Todos os níveis em detalhe", "Todos los niveles en detalle");
    T("Mehr über Silke und ihre Wege", "More about Silke and her paths", "Mais sobre a Silke e os seus caminhos", "Más sobre Silke y sus caminos");
  }

  var Z = window.ZH = window.ZH || {};
  Z["Services · Silke – the medium"] = "服务 · Silke – 灵媒";
  Z["Contact with the spiritual world, channeling, energy work, family constellations and tarot with Silke in Munich."] = "在慕尼黑，Silke 提供与灵性世界联系、通灵、能量工作、家庭系统排列和塔罗。";
  Z["Contact · Silke – the medium"] = "联系 · Silke – 灵媒";
  Z["Request an appointment with Silke by phone, WhatsApp or the request form."] = "通过电话、WhatsApp 或预约表格向 Silke 预约。";
  Z["About Silke · Paths of spirituality · Silke – the medium"] = "关于 Silke · 灵性之路 · Silke – 灵媒";
  Z["All services in detail"] = "详细了解所有服务";
  Z["All levels in detail"] = "详细了解所有层次";
  Z["More about Silke and her paths"] = "进一步了解 Silke 和她的道路";
})();
