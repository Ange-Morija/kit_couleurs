/* Partagé par toutes les pages : thème, copie et notification. */
(function () {
  "use strict";
  var root = document.documentElement;
  var btn = document.getElementById("theme-btn");
  var dark = window.matchMedia("(prefers-color-scheme: dark)");

  function isDark() { return root.dataset.theme ? root.dataset.theme === "dark" : dark.matches; }
  function paint() { btn.setAttribute("aria-label", isDark() ? "Passer au thème clair" : "Passer au thème sombre"); }
  btn.addEventListener("click", function () {
    root.dataset.theme = isDark() ? "light" : "dark";
    try { localStorage.setItem("kit-theme", root.dataset.theme); } catch (e) {}
    paint();
  });
  paint();

  var toast = document.getElementById("toast");
  var timer;
  function say(message) {
    /* Dans la fiche ouverte (couche supérieure), la notification doit y être déplacée pour rester visible. */
    var host = document.querySelector("dialog[open]") || document.body;
    if (toast.parentNode !== host) host.appendChild(toast);
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(function () { toast.hidden = true; }, 5000);
  }

  function fallback(text) {
    var host = document.querySelector("dialog[open]") || document.body;
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.className = "sr-only";
    host.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    ta.remove();
    return ok ? Promise.resolve() : Promise.reject(new Error("copie impossible"));
  }

  window.kit = {
    say: say,
    copy: function (text, message) {
      var p = navigator.clipboard && window.isSecureContext
        ? navigator.clipboard.writeText(text).catch(function () { return fallback(text); })
        : fallback(text);
      return p.then(function () { say(message); },
                    function () { say("Copie impossible. À recopier : " + text); });
    }
  };
})();
