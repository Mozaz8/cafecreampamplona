/* Café Cream · versión 2 — pinta la carta y los alérgenos desde carta.js (el mismo archivo que la versión 1). */
(function () {
  "use strict";
  var C = window.CARTA;
  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  function negritas(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }
  function ico(id, etiqueta) {
    var s = document.getElementById("i-" + id);
    return '<svg viewBox="' + (s ? s.getAttribute("viewBox") : "0 0 24 24") + '" ' +
      (etiqueta ? 'role="img" aria-label="' + esc(etiqueta) + '"' : 'aria-hidden="true"') + '><use href="#i-' + id + '"/></svg>';
  }
  function euros(p) { return esc(p) + "\u202F€"; }

  /* ---------- Carta ---------- */
  function plato(p, cols) {
    var precio = cols ? (p.media ? euros(p.media).replace("\u202F€", "") + " / " + euros(p.entera) : euros(p.entera)) : euros(p.precio);
    var etiqueta = cols && p.media ? "Media " + p.media + " €, entera " + p.entera + " €" : (cols ? p.entera : p.precio) + " €";
    return '<li class="plato"><div class="plato__linea"><h4 class="plato__nombre">' + (p.num ? p.num + ". " : "") + esc(p.nombre) +
      (p.fav ? ico("estrella", "Favorito de la casa") : "") + (p.picante ? ico("picante", "Picante") : "") + "</h4>" +
      '<span class="plato__puntos" aria-hidden="true"></span><span class="precio"><span class="sr">' + esc(etiqueta) +
      '</span><span aria-hidden="true">' + precio + "</span></span></div>" +
      (p.desc ? '<p class="plato__desc">' + esc(p.desc) + "</p>" : "") + "</li>";
  }
  function lista(platos, cols) { return '<ul class="platos">' + platos.map(function (p) { return plato(p, cols); }).join("") + "</ul>"; }
  var birra = document.getElementById("cerveza");
  if (birra && C && C.cerveza) {
    birra.innerHTML = ico("pinta") + "<div><h3>" + esc(C.cerveza.titulo) + "</h3>" +
      (C.cerveza.formatos && C.cerveza.formatos.length ? "<p>" + C.cerveza.formatos.map(esc).join(" · ") + "</p>" : "") +
      (C.cerveza.nota ? "<p>" + esc(C.cerveza.nota) + "</p>" : "") + "</div>";
  }
  var destino = document.getElementById("carta-contenido");
  if (destino && C) {
    var m = C.menu;
    destino.innerHTML =
      '<section class="bloque"><h3>' + esc(C.raciones.titulo) + "<small>media / entera</small></h3>" + lista(C.raciones.platos, true) + "</section>" +
      '<section class="bloque"><h3>' + esc(C.perritos.titulo) + "<small>¡Hazlo menú!</small></h3>" + lista(C.perritos.platos) +
        '<p class="nota"><b>Salsas:</b> ' + C.salsas.map(function (s) { return esc(s.nombre); }).join(" · ") + "</p></section>" +
      '<section class="bloque"><div class="caja"><p><strong>' + esc(m.titulo) + "</strong></p>" +
        m.lineas.map(function (l) { return "<p>" + negritas(l) + "</p>"; }).join("") + "</div>" +
        '<p class="nota">' + esc(m.sinGluten) + "</p></section>" +
      C.bocadillos.grupos.map(function (g) {
        return '<section class="bloque"><h3>' + esc(C.bocadillos.titulo) + " " + esc(g.titulo.toLowerCase()) + "<small>¡Hazlo menú!</small></h3>" + lista(g.platos) + "</section>";
      }).join("") +
      '<section class="bloque"><h3>' + esc(C.postres.titulo) + "</h3>" + lista(C.postres.platos) + "</section>";
  }

  /* ---------- Alérgenos: se calculan con los ingredientes de cada plato (carta.js, bloque «ingredientes») ---------- */
  var ORDEN = ["Gluten", "Crustáceos", "Huevos", "Pescado", "Cacahuetes", "Soja", "Leche", "Frutos de cáscara",
    "Apio", "Mostaza", "Sésamo", "Sulfitos", "Altramuces", "Moluscos"];
  var SIN = { "Gluten": "gluten", "Crustáceos": "crustáceos", "Huevos": "huevo", "Pescado": "pescado", "Cacahuetes": "cacahuete",
    "Soja": "soja", "Leche": "leche", "Frutos de cáscara": "frutos de cáscara", "Apio": "apio", "Mostaza": "mostaza",
    "Sésamo": "sésamo", "Sulfitos": "sulfitos", "Altramuces": "altramuces", "Moluscos": "moluscos" };
  function ing(id) { return (C.ingredientes && C.ingredientes[id]) || { nombre: id, al: [], trazas: [] }; }
  function lleva(id, a) { return ing(id).al.indexOf(a) >= 0; }
  function puede(id, a) { return ing(id).trazas.indexOf(a) >= 0; }
  function junta(l, nexo) { return l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " " + nexo + " " + l[l.length - 1]; }
  function nom(a) { return SIN[a] || a.toLowerCase(); }

  function analiza(p) {
    var fijos = p.lleva || [], quitar = p.quitar || [], pan = p.pan;
    var todos = fijos.concat(quitar, pan ? [pan] : []);
    var al = ORDEN.filter(function (a) { return todos.some(function (i) { return lleva(i, a); }); });
    var tr = ORDEN.filter(function (a) { return al.indexOf(a) < 0 && todos.some(function (i) { return puede(i, a); }); });
    var op = [];
    al.forEach(function (a) {
      var con = todos.filter(function (i) { return lleva(i, a); });
      if (con.some(function (i) { return fijos.indexOf(i) >= 0; })) return;          // no se puede quitar
      var cambia = !!pan && con.indexOf(pan) >= 0;                                    // pan sin gluten
      var quita = con.filter(function (i) { return quitar.indexOf(i) >= 0; });
      var resto = todos.filter(function (i) { return quita.indexOf(i) < 0 && !(cambia && i === pan); });
      if (cambia) resto.push("pan-sin-gluten");
      var trazas = resto.some(function (i) { return lleva(i, a) || puede(i, a); });
      var firma = quita.join("|") + "#" + cambia;
      var o = op.filter(function (x) { return x.firma === firma; })[0];
      if (!o) { o = { firma: firma, als: [], trazas: [], quita: quita, cambia: cambia }; op.push(o); }
      o.als.push(a);
      if (trazas) o.trazas.push(a);
    });
    return { al: al, tr: tr, op: op };
  }
  function frase(o) {
    var sin = o.quita.map(function (i) { return ing(i).nombre; }).join(" ni ");
    var accion = o.cambia ? "con pan sin gluten" + (sin ? " y sin " + sin : "") : "sin " + sin;
    var tz = !o.trazas.length ? "" : o.trazas.length === o.als.length ? " (puede tener trazas)" :
      " (puede tener trazas de " + junta(o.trazas.map(nom), "y") + ")";
    return "<b>Sin " + esc(junta(o.als.map(nom), "ni")) + ":</b> pídelo " + esc(accion + tz);
  }
  function ficha(p) {
    var r = analiza(p), c = [], extra = [];
    r.al.forEach(function (a) { c.push('<span class="al">' + esc(a) + "</span>"); });
    if (r.tr.length) c.push('<span class="al al--trazas">Puede contener: ' + esc(r.tr.join(", ")) + "</span>");
    if (!c.length) c.push('<span class="al al--ninguno">Sin alérgenos</span>');
    r.op.forEach(function (o) { extra.push(frase(o)); });
    if (p.eligeSalsa) extra.push("Más los de la salsa que elijas (mira «Salsas»).");
    return '<span class="al-lista">' + c.join("") + "</span>" +
      (extra.length ? '<ul class="al-sin">' + extra.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>" : "");
  }
  function filas(titulo, platos) {
    return "<h4>" + esc(titulo) + "</h4><ul>" + platos.map(function (p) {
      return '<li><span class="al-plato">' + (p.num ? p.num + ". " : "") + esc(p.nombre) + "</span>" + ficha(p) + "</li>";
    }).join("") + "</ul>";
  }
  var listaAl = document.getElementById("lista-alergenos");
  if (listaAl && C) {
    var bocas = [];
    C.bocadillos.grupos.forEach(function (g) { bocas = bocas.concat(g.platos); });
    var salsas = C.salsas.concat(C.salsasOtras || []).map(function (s) { return { nombre: s.nombre, lleva: [s.ing] }; });
    listaAl.innerHTML = filas("Raciones", C.raciones.platos) + filas("Perritos", C.perritos.platos) +
      filas("Salsas", salsas) + filas("Bocadillos", bocas) + filas("Postres", C.postres.platos);
    var f = document.getElementById("fecha-alergenos");
    if (f) f.textContent = C.actualizada;
  }
  window.alergenosDe = analiza;   // para comprobar la web contra el Excel

  /* ---------- Ventanas ---------- */
  [["abre-alergenos", "alergenos"], ["abre-legal", "aviso-legal"]].forEach(function (par) {
    var v = document.getElementById(par[1]);
    document.querySelectorAll("." + par[0]).forEach(function (b) { b.addEventListener("click", function () { v.showModal(); }); });
    v.addEventListener("click", function (e) { if (e.target === v) v.close(); });
  });

  /* ---------- Titular que cambia de letra cada segundo (como el de Chata's) ---------- */
  var titular = document.querySelector(".titular");
  var quieto = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (titular && !quieto.matches) {
    setInterval(function () { if (!document.hidden) titular.classList.toggle("alt"); }, 950);
  }

  var anio = document.querySelector(".anio");
  if (anio) anio.textContent = new Date().getFullYear();

  /* ---------- Animación de entrada: el logo se monta (unos 2 s) y viaja a la barra ---------- */
  var root = document.documentElement, hecho = false;
  function salir() {
    if (hecho || !root.classList.contains("cargando")) return;
    hecho = true;
    window.scrollTo(0, 0);
    var pre = document.querySelector(".precarga"), caja = pre.querySelector(".precarga-logo");
    var a = caja.getBoundingClientRect(), b = document.querySelector(".barra__logo").getBoundingClientRect();
    var dx = (b.left + b.width / 2) - (a.left + a.width / 2), dy = b.top - a.top, k = b.width / a.width;
    caja.style.transform = "translate(" + dx + "px," + dy + "px) scale(" + k + ")";
    pre.classList.add("sale");
    root.classList.add("entra");
    setTimeout(function () { root.classList.remove("cargando"); pre.style.display = "none"; }, 820);
  }
  function cuandoListo() { setTimeout(salir, Math.max(0, 2100 - performance.now())); }
  if (document.readyState === "complete") cuandoListo(); else window.addEventListener("load", cuandoListo);
  setTimeout(salir, 4200);
})();
