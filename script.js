(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var loader = document.getElementById("wheelLoader");

  function hideLoader() {
    if (!loader) return;
    loader.classList.add("done");
    setTimeout(function () { loader.remove(); }, 600);
  }
  if (reduced) {
    if (loader) loader.remove();
  } else {
    window.addEventListener("load", function () { setTimeout(hideLoader, 350); });
    setTimeout(hideLoader, 1800); /* safety: never trap the page */
  }

  /* ---- Starfield (static dots if reduced motion / no canvas) ---- */
  (function stars() {
    var canvas = document.getElementById("starfield");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var dots = [];
    function seed() {
      var w = canvas.width = canvas.offsetWidth || window.innerWidth;
      var h = canvas.height = canvas.offsetHeight || 600;
      dots = [];
      var n = Math.min(150, Math.floor(w / 9));
      for (var i = 0; i < n; i++) {
        dots.push({ x: Math.random() * w, y: Math.random() * h * 0.72, r: Math.random() * 1.8 + 0.4, p: Math.random() * Math.PI * 2 });
      }
      draw(0);
    }
    function draw(t) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        var a = reduced ? 0.85 : 0.55 + Math.sin(t / 900 + d.p) * 0.35;
        ctx.globalAlpha = Math.max(0.15, a);
        ctx.fillStyle = "#fff3d6";
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduced) requestAnimationFrame(draw);
    }
    seed();
    var resizeTimer;
    window.addEventListener("resize", function () { clearTimeout(resizeTimer); resizeTimer = setTimeout(seed, 180); });
  })();

  /* ---- Animated counters (61 miles / 20 years) ---- */
  (function counters() {
    var els = document.querySelectorAll("[data-count]");
    if (!els.length) return;
    function setFinal(el) { el.textContent = el.getAttribute("data-count"); }
    if (reduced || !("IntersectionObserver" in window)) { els.forEach(setFinal); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        var target = parseInt(entry.target.getAttribute("data-count"), 10) || 0;
        var start = null, dur = 1300;
        function tick(ts) {
          if (!start) start = ts;
          var k = Math.min(1, (ts - start) / dur);
          entry.target.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
          if (k < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.4 });
    els.forEach(function (el) { io.observe(el); });
  })();

  /* ---- Comet sparkle trail on CTA hover / move (fine pointers only) ---- */
  if (!reduced && window.matchMedia("(pointer: fine)").matches) {
    var last = 0;
    document.addEventListener("pointermove", function (e) {
      var btn = e.target.closest ? e.target.closest(".comet-btn") : null;
      if (!btn) return;
      var now = Date.now();
      if (now - last < 55) return;
      last = now;
      var s = document.createElement("span");
      s.className = "sparkle";
      s.setAttribute("aria-hidden", "true");
      var rect = btn.getBoundingClientRect();
      s.style.left = (e.clientX - rect.left - 3) + "px";
      s.style.top = (e.clientY - rect.top - 3) + "px";
      btn.appendChild(s);
      if (btn.animate) {
        s.animate([
          { transform: "translate(0,0) scale(1)", opacity: 1 },
          { transform: "translate(" + (Math.random() * 30 - 15) + "px," + (18 + Math.random() * 18) + "px) scale(.2)", opacity: 0 }
        ], { duration: 620, easing: "ease-out" }).onfinish = function () { s.remove(); };
      } else { setTimeout(function () { s.remove(); }, 400); }
      setTimeout(function () { if (s.parentNode) s.remove(); }, 900);
    }, { passive: true });
  }

  /* ---- GSAP motion: parallax, comets, scroll bike ---- */
  function initGsap() {
    if (reduced || typeof window.gsap === "undefined") {
      /* Static fallback: park the trail bike mid-trail so the map still reads. */
      var bike = document.getElementById("bikeOnTrail");
      if (bike) bike.setAttribute("transform", "translate(543,205)");
      document.querySelectorAll("[data-count]").forEach(function (el) { el.textContent = el.getAttribute("data-count"); });
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    if (typeof MotionPathPlugin !== "undefined") gsap.registerPlugin(MotionPathPlugin);

    /* Parallax: sky slower, trees faster */
    document.querySelectorAll("[data-parallax]").forEach(function (layer) {
      var amt = parseFloat(layer.getAttribute("data-parallax")) || 0.4;
      gsap.to(layer, {
        yPercent: amt * 26, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
      });
    });

    /* Hero comet streaks looping across the sky */
    document.querySelectorAll(".comet").forEach(function (c, i) {
      gsap.fromTo(c, { x: 0, opacity: 0 }, {
        x: "130vw", opacity: 1, duration: 2.6, ease: "power1.in",
        repeat: -1, repeatDelay: i === 0 ? 4.5 : 6.5, delay: i === 0 ? 0.8 : 3.4,
        keyframes: [{ opacity: 1, duration: 0.3 }, { opacity: 0, duration: 0.5 }]
      });
    });

    /* Bike riding the winding trail map as you scroll */
    var bike = document.getElementById("bikeOnTrail");
    var path = document.getElementById("scrollPath");
    if (bike && path && typeof MotionPathPlugin !== "undefined") {
      gsap.to(bike, {
        motionPath: { path: path, align: path, alignOrigin: [0.5, 0.5], autoRotate: true },
        ease: "none",
        scrollTrigger: { trigger: ".trail-stage", start: "top 82%", end: "bottom 30%", scrub: 0.6 }
      });
    }

    /* Trail dots draw on as the bike progresses */
    var draw = document.getElementById("trailDrawPath");
    if (draw && draw.getTotalLength) {
      var len = draw.getTotalLength();
      draw.style.strokeDasharray = len;
      draw.style.strokeDashoffset = len;
      gsap.to(draw, {
        strokeDashoffset: 0, ease: "none",
        scrollTrigger: { trigger: ".trail-stage", start: "top 82%", end: "bottom 30%", scrub: 0.6 }
      });
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGsap);
  } else { initGsap(); }
})();
