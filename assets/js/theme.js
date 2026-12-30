/* Chargé dans <head> : applique le thème mémorisé avant le premier rendu. */
(function () {
  try {
    var t = localStorage.getItem("kit-theme");
    if (t === "dark" || t === "light") document.documentElement.dataset.theme = t;
  } catch (e) {}
})();
