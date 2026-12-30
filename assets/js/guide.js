/* Checklist du guide : l'état coché reste dans ce navigateur. */
(function () {
  "use strict";
  var boxes = Array.prototype.slice.call(document.querySelectorAll(".check input"));
  var out = document.getElementById("progress");
  var saved = [];
  try { saved = JSON.parse(localStorage.getItem("kit-checklist")) || []; } catch (e) {}

  function update() {
    var done = boxes.filter(function (b) { return b.checked; }).map(function (b) { return b.value; });
    out.textContent = done.length + " sur " + boxes.length + " points validés";
    try { localStorage.setItem("kit-checklist", JSON.stringify(done)); } catch (e) {}
  }
  boxes.forEach(function (b) {
    b.checked = saved.indexOf(b.value) !== -1;
    b.addEventListener("change", update);
  });
  document.getElementById("uncheck").addEventListener("click", function () {
    boxes.forEach(function (b) { b.checked = false; });
    update();
  });
  update();
})();
