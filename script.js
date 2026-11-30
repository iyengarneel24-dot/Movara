// Movara — small helpers shared by every page.
// Nothing on the site depends on this file to show its text.

// 1. Phone menu: the ☰ button opens and closes the nav links.
document.querySelectorAll(".menu-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelector(".nav ul").classList.toggle("open");
  });
});

// 2. CAD clips: play only while they are on screen, to save battery and data.
if ("IntersectionObserver" in window) {
  var watcher = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.play().catch(function () {}); }
      else { e.target.pause(); }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll("video[data-loop]").forEach(function (v) { watcher.observe(v); });
}
