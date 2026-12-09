(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Mobile menu ---- */
  var menuBtn = document.getElementById("menuBtn");
  var header = document.querySelector(".site-header");
  if (menuBtn && header) {
    function closeMenu() {
      header.classList.remove("nav-open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "Open menu");
    }
    menuBtn.addEventListener("click", function () {
      var open = header.classList.toggle("nav-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    document.getElementById("navLinks").addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("nav-open")) { closeMenu(); menuBtn.focus(); }
    });
    window.matchMedia("(min-width: 1025px)").addEventListener("change", closeMenu);
  }

  /* ---- Today's hours (based on regular hours) ---- */
  var HOURS = { 0: [10, 18], 1: [10, 17], 2: [10, 18], 3: [10, 18], 4: [10, 18], 5: [10, 18], 6: [10, 18] };
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function fmt(h) { return (h % 12 === 0 ? 12 : h % 12) + (h < 12 ? "AM" : "PM"); }
  var now = new Date();
  var todayHours = HOURS[now.getDay()];
  document.querySelectorAll(".hours-table tr[data-day]").forEach(function (row) {
    if (parseInt(row.getAttribute("data-day"), 10) === now.getDay()) {
      row.classList.add("today");
      var th = row.querySelector("th");
      if (th) th.textContent = th.textContent + " (today)";
    }
  });
  var heroHours = document.getElementById("heroHours");
  var hoursNote = document.getElementById("hoursNote");
  if (heroHours) {
    var hourNow = now.getHours() + now.getMinutes() / 60;
    var label;
    if (hourNow < todayHours[0]) label = "Opens today at " + fmt(todayHours[0]) + " · based on regular hours";
    else if (hourNow < todayHours[1]) label = "Open today until " + fmt(todayHours[1]) + " · based on regular hours";
    else label = DAYS[now.getDay()] + " hours " + fmt(todayHours[0]) + "–" + fmt(todayHours[1]) + " · based on regular hours";
    heroHours.textContent = label;
  }
  if (hoursNote) {
    hoursNote.textContent = "Today (" + DAYS[now.getDay()] + ") regular hours are " + fmt(todayHours[0]) + "–" + fmt(todayHours[1]) + ". Seven days a week, with a slightly shorter Monday.";
  }

  /* ---- Trail map: bike rides the path as you scroll ---- */
  var bike = document.getElementById("bikeOnTrail");
  var drawPath = document.getElementById("trailDraw");
  var stage = document.getElementById("trailStage");
  function parkBikeAtShop() {
    if (!drawPath || !bike || !drawPath.getPointAtLength) return;
    var len = drawPath.getTotalLength();
    var bestT = 0, bestD = Infinity;
    for (var i = 0; i <= 200; i++) {
      var p = drawPath.getPointAtLength((i / 200) * len);
      var d = Math.hypot(p.x - 365, p.y - 132);
      if (d < bestD) { bestD = d; bestT = i / 200; }
    }
    placeBike(bestT, len);
  }
  function placeBike(progress, len) {
    if (!drawPath || !bike) return;
    var total = len || drawPath.getTotalLength();
    var clamped = Math.max(0, Math.min(1, progress));
    var p = drawPath.getPointAtLength(clamped * total);
    var p2 = drawPath.getPointAtLength(Math.min(total, clamped * total + 2));
    var angle = Math.atan2(p2.y - p.y, p2.x - p.x) * 180 / Math.PI;
    bike.setAttribute("transform", "translate(" + p.x + "," + p.y + ") rotate(" + angle + ")");
    drawPath.style.strokeDashoffset = String(total * (1 - clamped));
  }
  function initTrail() {
    if (!drawPath || !bike || !stage) return;
    var len = drawPath.getTotalLength();
    drawPath.style.strokeDasharray = String(len);
    drawPath.style.strokeDashoffset = String(len);
    if (reduced || typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") {
      /* Calm static version: full trail drawn, bike parked at the shop marker. */
      drawPath.style.strokeDasharray = "none";
      drawPath.style.strokeDashoffset = "0";
      parkBikeAtShop();
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.create({
      trigger: stage, start: "top 85%", end: "bottom 45%", scrub: 0.4,
      onUpdate: function (self) { placeBike(self.progress, len); }
    });
    placeBike(0, len);
  }

  /* ---- Hero entrance (one calm ease-out, skipped for reduced motion) ---- */
  function initHero() {
    if (reduced || typeof window.gsap === "undefined") return;
    gsap.from(".hero-photo img", { scale: 1.07, duration: 1.6, ease: "power2.out" });
    gsap.from(".hero-content > *", { y: 22, opacity: 0, duration: 0.9, ease: "power2.out", stagger: 0.09, delay: 0.15, clearProps: "all" });
  }

  function init() { initTrail(); initHero(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
