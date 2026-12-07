/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE GROUP SANITARY SYSTEMS — flow engine
   ---------------------------------------------------------------------
   One idea, applied five ways: the page is a system under pressure,
   and everything that moves is either flow through it or an instrument
   reading it.

     1. SURFACING  — content rises into place as it enters the viewport.
     2. SURGE      — scroll velocity feeds --surge, so flow indicators
                     respond to how fast you are moving through the page.
     3. COLUMN     — the pressure column fills with scroll, and its head
                     overshoots and settles the way a line does when a
                     valve closes.
     4. VALVES     — joints and process nodes open in sequence as each
                     section arrives, so the run reads as one route.
     5. WAKE       — a faint cool light trailing the pointer, desktop.

   You should not need to edit this file.
   ===================================================================== */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  /* ===================================================================
     1. SURFACING
     =================================================================== */
  var observer = null;

  function initSurfacing() {
    if (!("IntersectionObserver" in window)) {
      // No support: show everything rather than risk hiding content.
      var all = document.querySelectorAll(".surface");
      for (var i = 0; i < all.length; i++) all[i].classList.add("is-surfaced");
      return;
    }

    observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-surfaced");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -7% 0px" }
    );

    observeAll();
  }

  function observeAll() {
    if (!observer) {
      var all = document.querySelectorAll(".surface:not(.is-surfaced)");
      for (var i = 0; i < all.length; i++) all[i].classList.add("is-surfaced");
      return;
    }
    var items = document.querySelectorAll(".surface:not(.is-surfaced)");
    for (var j = 0; j < items.length; j++) observer.observe(items[j]);
  }

  /* ===================================================================
     4. VALVES — joints, process nodes, and the nav
     Opening these in sequence rather than all at once is what makes a
     row of six cards read as one route instead of six boxes.
     =================================================================== */
  function initValves() {
    if (!("IntersectionObserver" in window)) return;

    var jointObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-open");
          jointObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.5 }
    );

    var joints = document.querySelectorAll(".joint");
    for (var i = 0; i < joints.length; i++) jointObserver.observe(joints[i]);

    var railObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var nodes = entry.target.querySelectorAll(".node");
          for (var n = 0; n < nodes.length; n++) {
            (function (el, step) {
              setTimeout(function () { el.classList.add("is-live"); }, step * 130);
            })(nodes[n], n);
          }
          railObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.22 }
    );

    var rails = document.querySelectorAll(".rail");
    for (var r = 0; r < rails.length; r++) railObserver.observe(rails[r]);
  }

  /* -------------------------------------------------------------------
     Hero schematic: the four stages light in order, hold, then clear
     and start again. Supply reaching drain, on a loop slow enough to
     read rather than flicker.
     ------------------------------------------------------------------- */
  function initSchematic() {
    var stages = document.querySelectorAll("#heroSchematic .stage");
    if (!stages.length) return;

    if (reduced) {
      for (var i = 0; i < stages.length; i++) stages[i].classList.add("is-live");
      return;
    }

    var step = 0;
    var total = stages.length + 3; // stages, then a hold, then a clear

    setInterval(function () {
      step = (step + 1) % total;

      if (step === 0) {
        for (var c = 0; c < stages.length; c++) stages[c].classList.remove("is-live");
        return;
      }
      if (step <= stages.length) stages[step - 1].classList.add("is-live");
    }, 900);
  }

  /* ===================================================================
     2 & 3. SURGE + PRESSURE COLUMN
     Both run off the same loop so the instrument and the flow stay in
     agreement about how fast the page is moving.
     =================================================================== */
  var lastY = window.pageYOffset;
  var velocity = 0;   // smoothed scroll speed
  var surge = 0;      // what gets written to CSS

  var level = 0;      // true scroll progress, 0..1
  var head = 0;       // where the column head actually sits
  var headVel = 0;
  var ripplePhase = 0;

  var fillEl, readoutEl, pathEl;

  function progress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return 0;
    return Math.min(1, Math.max(0, window.pageYOffset / max));
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function onScroll() {
    var y = window.pageYOffset;
    velocity = Math.min(1, velocity + Math.abs(y - lastY) / 200);
    lastY = y;
  }

  function initColumn() {
    fillEl = document.getElementById("columnFill");
    readoutEl = document.getElementById("columnReadout");
    pathEl = document.getElementById("headPath");

    if (reduced) {
      window.addEventListener("scroll", function () {
        var p = progress();
        if (fillEl) fillEl.style.height = (p * 100).toFixed(1) + "%";
        if (readoutEl) readoutEl.textContent = pad(Math.round(p * 100));
      }, { passive: true });
      return;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    requestAnimationFrame(tick);
  }

  function tick() {
    // --- surge: climbs quickly while scrolling, bleeds off when you stop
    velocity *= 0.90;
    surge += (velocity - surge) * 0.16;
    root.style.setProperty("--surge", surge.toFixed(3));

    // --- column head: a damped spring chasing the true level
    level = progress();
    headVel = (headVel + (level - head) * 0.14) * 0.82;
    head += headVel;

    if (fillEl) {
      fillEl.style.height = (Math.max(0, Math.min(1, head)) * 100).toFixed(2) + "%";
    }
    if (readoutEl) {
      readoutEl.textContent = pad(Math.round(level * 100));
    }

    // --- the head ripples while the level is moving and flattens when
    //     it stops. Amplitude is deliberately small: this is a gauge,
    //     not a wave.
    if (pathEl) {
      ripplePhase += 0.085;
      var amp = Math.min(2.6, Math.abs(headVel) * 210 + surge * 1.4);
      var a = -4 - Math.sin(ripplePhase) * amp;
      var b = Math.sin(ripplePhase + 1.9) * amp;
      pathEl.setAttribute("d", "M0 5 q10 " + a.toFixed(2) + " 20 " + b.toFixed(2) + " t20 0 V10 H0 Z");
    }

    requestAnimationFrame(tick);
  }

  /* ===================================================================
     Scroll spy — marks the nav link for the section you are in
     =================================================================== */
  function initSpy() {
    var links = document.querySelectorAll(".topbar__nav .navlink");
    if (!links.length) return;

    var targets = [];
    for (var i = 0; i < links.length; i++) {
      var id = links[i].getAttribute("href");
      if (!id || id.charAt(0) !== "#") continue;
      var section = document.querySelector(id);
      if (section) targets.push({ link: links[i], section: section });
    }

    var ticking = false;

    function update() {
      ticking = false;
      var line = window.pageYOffset + 140;
      var current = targets.length ? targets[0] : null;

      for (var i = 0; i < targets.length; i++) {
        if (targets[i].section.offsetTop <= line) current = targets[i];
      }

      for (var j = 0; j < targets.length; j++) {
        targets[j].link.classList.toggle("is-current", targets[j] === current);
      }
    }

    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }, { passive: true });

    update();
  }

  /* ===================================================================
     5. POINTER WAKE — desktop only, and faint enough to read as light
     rather than as a second cursor.
     =================================================================== */
  function initWake() {
    if (reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    var wakeEl = document.getElementById("wake");
    if (!wakeEl) return;

    var tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    var cx = tx, cy = ty;

    window.addEventListener("mousemove", function (e) {
      tx = e.clientX;
      ty = e.clientY;
      wakeEl.classList.add("is-live");
    }, { passive: true });

    (function follow() {
      // Low lerp = heavy lag, which reads as something carried in a line
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      wakeEl.style.transform = "translate3d(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px,0)";
      requestAnimationFrame(follow);
    })();
  }

  /* =================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    initSurfacing();
    initValves();
    initSchematic();
    initColumn();
    initSpy();
    initWake();
  });

  // Lets script.js register sections it built after this file ran.
  window.ZoneFlow = {
    observe: function () {
      observeAll();
      initValves();
    }
  };
})();
