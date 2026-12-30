/* Catalogue, aperçu d'accueil et fiche palette. Données : data/palettes.json → palettes-data.js. */
(function () {
  "use strict";
  var palettes = window.KIT_DATA.palettes;
  var byId = {};
  palettes.forEach(function (p) { byId[p.id] = p; });

  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var KEYS = ["fond", "texte", "accent", "bouton", "bouton-texte"];
  var ROLES = { fond: "Fond, 60 %", texte: "Texte et structure, 30 %", accent: "Accent", bouton: "Bouton", "bouton-texte": "Texte du bouton" };

  /* ---------- Couleurs ---------- */
  function rgb(hex) { return [1, 3, 5].map(function (i) { return parseInt(hex.slice(i, i + 2), 16) / 255; }); }
  function luminance(hex) {
    var c = rgb(hex).map(function (v) { return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function ratio(a, b) {
    var l = [luminance(a), luminance(b)].sort(function (x, y) { return y - x; });
    return (l[0] + 0.05) / (l[1] + 0.05);
  }
  function hue(hex) {
    var c = rgb(hex), max = Math.max.apply(null, c), d = max - Math.min.apply(null, c);
    if (!d) return null;
    var h = max === c[0] ? ((c[1] - c[2]) / d) % 6 : max === c[1] ? (c[2] - c[0]) / d + 2 : (c[0] - c[1]) / d + 4;
    return (h * 60 + 360) % 360;
  }
  function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, ""); }
  function vars(p) { return KEYS.map(function (k) { return "--" + k + ":" + p.colors[k]; }).join(";"); }

  /* ---------- Exports ---------- */
  var formats = {
    CSS: function (p) { return ":root {\n" + KEYS.map(function (k) { return "  --" + k + ": " + p.colors[k] + ";"; }).join("\n") + "\n}"; },
    Tailwind: function (p) { return '@import "tailwindcss";\n\n@theme {\n' + KEYS.map(function (k) { return "  --color-" + k + ": " + p.colors[k] + ";"; }).join("\n") + "\n}"; },
    JSON: function (p) { return JSON.stringify({ name: p.name, colors: p.colors }, null, 2); }
  };

  /* ---------- Maquettes ---------- */
  function mockSite() {
    return '<div class="mock-nav"><b><i></i>Atelier</b><span>Services</span><span>Réalisations</span><span>Contact</span></div>' +
      '<div class="mock-body"><div><p class="mock-title">Du travail soigné, près de chez vous.</p>' +
      '<p class="mock-text">Présentez votre métier en deux phrases, puis laissez un seul bouton faire le reste.</p>' +
      '<span class="mock-cta">Demander un devis</span></div><div class="mock-art"><span></span><span></span><span></span></div></div>' +
      '<div class="mock-foot"><span>Atelier</span><span>Mentions légales</span></div>';
  }
  function mockApp() {
    var bars = [38, 56, 47, 70, 62, 84, 96].map(function (h) { return '<i style="height:' + h + '%"></i>'; }).join("");
    return '<div class="mock-app"><div class="mock-side"><span>Aperçu</span><span>Commandes</span><span>Clients</span><span>Réglages</span></div>' +
      '<div class="mock-main"><div class="mock-head"><strong>Cette semaine</strong><span class="mock-cta">Nouvelle commande</span></div>' +
      '<div class="mock-chart">' + bars + '</div><div class="mock-table"><span>Commandes<b>128</b></span><span>Panier moyen<b>46 €</b></span><span>Nouveaux clients<b>31</b></span></div></div></div>';
  }

  /* ---------- Aperçu d'accueil ---------- */
  var stage = $("#stage");
  function showStage(id) {
    var p = byId[id];
    stage.querySelector(".mock").setAttribute("style", vars(p));
    $("#stage-name").textContent = p.name;
    $("#stage-open").href = "#" + p.id;
    stage.querySelectorAll(".stage-picker button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.stage === id)); });
  }
  stage.querySelector(".mock").innerHTML = mockSite();
  stage.querySelector(".stage-picker").innerHTML = palettes.map(function (p) {
    var c = p.colors;
    return '<button type="button" data-stage="' + p.id + '" aria-label="Voir ' + esc(p.name) + '" title="' + esc(p.name) + '" style="background:linear-gradient(' +
      c.fond + " 0 60%," + c.texte + " 60% 80%," + c.bouton + ' 80%)"></button>';
  }).join("");
  showStage("aubergine");

  /* ---------- Catalogue ---------- */
  var grid = $("#grid");
  grid.innerHTML = palettes.map(function (p) {
    return '<li class="card" data-id="' + p.id + '" style="' + vars(p) + '">' +
      '<div class="card-face" aria-hidden="true"><strong>Aa</strong><span>Découvrir</span></div>' +
      '<div class="ratio" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' +
      '<div class="card-info"><h3><a href="#' + p.id + '">' + esc(p.name) + "</a></h3><p>" + esc(p.mood) + "</p></div>" +
      '<button type="button" class="btn card-copy" data-css="' + p.id + '" aria-label="Copier le CSS de ' + esc(p.name) + '">Copier le CSS</button></li>';
  }).join("");

  var index = {};
  palettes.forEach(function (p) {
    var warmth = [p.colors.bouton, p.colors.accent].map(hue).filter(function (h) { return h !== null; });
    var tags = ["toutes", p.collection, luminance(p.colors.fond) < 0.18 ? "sombre" : "claire"];
    if (warmth.some(function (h) { return h <= 75 || h >= 330; })) tags.push("chaude");
    if (warmth.some(function (h) { return h > 75 && h < 330; })) tags.push("froide");
    var hexes = KEYS.map(function (k) { return p.colors[k]; }).concat((p.extras || []).map(function (e) { return e.hex; }));
    index[p.id] = { tags: tags, text: norm([p.name, p.mood, p.description].concat(hexes).join(" ")) };
  });

  var q = $("#q"), active = "toutes", shown = palettes.slice();
  function filter() {
    var query = norm(q.value);
    shown = palettes.filter(function (p) {
      var ok = index[p.id].tags.indexOf(active) !== -1 && index[p.id].text.indexOf(query) !== -1;
      grid.querySelector('[data-id="' + p.id + '"]').hidden = !ok;
      return ok;
    });
    $("#count").textContent = shown.length + (shown.length > 1 ? " palettes" : " palette");
    $("#empty").hidden = shown.length > 0;
  }
  function setFilter(name) {
    active = name;
    document.querySelectorAll("[data-filter]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.filter === name)); });
    filter();
  }
  q.addEventListener("input", filter);
  $("#reset").addEventListener("click", function () { q.value = ""; setFilter("toutes"); q.focus(); });

  /* ---------- Fiche palette ---------- */
  var sheet = $("#sheet"), current = null, view = "site", format = "CSS", opener = null, pushed = false;

  function contrastRows(p) {
    var c = p.colors;
    var rows = [["Texte sur fond", c.texte, c.fond], ["Texte du bouton sur bouton", c["bouton-texte"], c.bouton]];
    if (c["bouton-texte"].toUpperCase() !== "#FFFFFF") rows.push(["Blanc sur bouton", "#FFFFFF", c.bouton]);
    return rows.map(function (r) {
      var value = ratio(r[1], r[2]), ok = value >= 4.5;
      return '<tr><td><span class="pair" style="color:' + r[1] + ";background:" + r[2] + '" aria-hidden="true">Aa</span>' + r[0] + "</td>" +
        '<td class="num">' + value.toFixed(2).replace(".", ",") + ":1</td>" +
        '<td class="verdict ' + (ok ? "ok" : "bad") + '">' + (ok ? (value >= 7 ? "✓ AAA" : "✓ AA") : "✕ À éviter") + "</td></tr>";
    }).join("");
  }
  function swatchRow(role, hex) {
    return '<li><button type="button" data-hex="' + hex + '" aria-label="Copier ' + hex + ", " + esc(role) + '"><i style="background:' + hex + '"></i><span>' + esc(role) + "</span><code>" + hex + "</code></button></li>";
  }
  function renderView() {
    var mock = $("#sheet-mock");
    mock.innerHTML = view === "site" ? mockSite() : mockApp();
    sheet.querySelectorAll("[data-view]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.view === view)); });
  }
  function renderCode() {
    $("#code").textContent = formats[format](current);
    sheet.querySelectorAll("[data-format]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.format === format)); });
  }
  function render(p) {
    current = p;
    $("#sheet-title").textContent = p.name;
    $("#sheet-mock").setAttribute("style", vars(p));
    $("#sheet-desc").textContent = p.description;
    $("#sheet-swatches").innerHTML = KEYS.map(function (k) { return swatchRow(ROLES[k], p.colors[k]); })
      .concat((p.extras || []).map(function (e) { return swatchRow(e.role, e.hex); })).join("");
    $("#sheet-contrast").innerHTML = contrastRows(p);
    $("#sheet-note").textContent = p.note || "";
    var source = $("#sheet-source");
    source.href = p.source;
    source.textContent = "Publication d'origine" + (p.sourceName ? " : " + p.sourceName : "") + " ↗";
    renderView();
    renderCode();
    sheet.scrollTop = 0;
    document.title = p.name + " · Kit palettes web";
  }

  var TITLE = document.title;
  function route() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (byId[id]) {
      render(byId[id]);
      if (!sheet.open) sheet.showModal();
      return;
    }
    if (sheet.open) sheet.close();
    /* Anciens liens de la version précédente. */
    if (["conseils", "accent", "outils"].indexOf(id) !== -1) { location.replace("guide.html#" + id); return; }
    if (id === "legumes" || id === "inspirations") {
      setFilter(id);
      $("#catalogue").scrollIntoView();
    }
  }
  function step(delta) {
    var list = shown.indexOf(current) !== -1 ? shown : palettes;
    var next = list[(list.indexOf(current) + delta + list.length) % list.length];
    history.replaceState(null, "", "#" + next.id);
    route();
  }
  sheet.addEventListener("close", function () {
    document.title = TITLE;
    document.body.appendChild($("#toast"));
    if (byId[location.hash.slice(1)]) {
      if (pushed) history.back();
      else history.replaceState(null, "", location.pathname + location.search);
    }
    pushed = false;
    if (opener && opener.isConnected) opener.focus({ preventScroll: true });
  });
  window.addEventListener("hashchange", route);

  document.addEventListener("click", function (e) {
    var link = e.target.closest('a[href^="#"]');
    if (link && byId[link.getAttribute("href").slice(1)]) { opener = link; pushed = true; return; }
    if (e.target === sheet) { sheet.close(); return; }
    var t = e.target.closest("button");
    if (!t) return;
    var d = t.dataset;
    if (d.filter) setFilter(d.filter);
    else if (d.stage) showStage(d.stage);
    else if (d.css) kit.copy(formats.CSS(byId[d.css]), "CSS de « " + byId[d.css].name + " » copié");
    else if (d.hex) kit.copy(d.hex, d.hex + " copié");
    else if (d.view) { view = d.view; renderView(); }
    else if (d.format) { format = d.format; renderCode(); }
    else if (d.step) step(Number(d.step));
    else if (t.id === "close") sheet.close();
    else if (t.id === "copy-code") kit.copy(formats[format](current), "Code " + format + " copié");
    else if (t.id === "copy-link") kit.copy(location.href, "Lien de la palette copié");
  });

  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (sheet.open) {
      if (e.target.closest("pre")) return;
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    } else if (e.key === "/" && !e.target.closest("input, textarea, select")) {
      e.preventDefault();
      q.focus();
      q.scrollIntoView({ block: "center" });
    }
  });

  filter();
  route();
})();
