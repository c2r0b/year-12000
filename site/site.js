(function () {
  var root = document.documentElement;
  root.classList.remove("no-js");
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  var head = document.querySelector(".head");
  function onScroll() { head.classList.toggle("scrolled", window.scrollY > 4); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  document.getElementById("theme").addEventListener("click", function () {
    var dark = root.getAttribute("data-theme") === "dark" ||
      (!root.getAttribute("data-theme") && matchMedia("(prefers-color-scheme: dark)").matches);
    var next = dark ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // Hero mock: the years count between the Common Era and the Human Era.
  var stage = document.getElementById("stage");
  var sw = document.getElementById("stage-switch");
  var status = document.getElementById("stage-status");
  var years = stage.querySelectorAll(".yr");
  var frame = 0;

  function show(value) {
    years.forEach(function (el) { el.textContent = Math.round(Number(el.dataset.ce) + value * 10000); });
  }
  function animate(to) {
    cancelAnimationFrame(frame);
    var from = Number(years[0].textContent) - Number(years[0].dataset.ce);
    from /= 10000;
    if (reduce) { show(to); return; }
    var start = null;
    (function step(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / 900, 1);
      var e = 1 - Math.pow(1 - p, 3);
      show(from + (to - from) * e);
      if (p < 1) frame = requestAnimationFrame(step);
    })(performance.now());
  }
  function render(animated) {
    var on = sw.checked;
    stage.classList.toggle("on", on);
    status.innerHTML = on ? "<b>" + years.length + "</b> dates updated on this page" : "Off on this page";
    if (animated) animate(on ? 1 : 0); else show(on ? 1 : 0);
  }
  sw.addEventListener("change", function () { render(true); });
  // Start from the old years, then convert once the page has settled.
  sw.checked = false; render(false);
  setTimeout(function () { sw.checked = true; render(true); }, reduce ? 0 : 900);

  // Reveal sections as they scroll into view.
  var rv = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add("in"); });
  }
})();
