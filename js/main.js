// Loom Launch Page — GSAP orchestrated animations

(function () {
  "use strict";

  /* ---------- Split loomcode logo into letters ---------- */
  document.querySelectorAll(".loomcode-logo").forEach(function (logo) {
    var text = logo.textContent;
    if (!text || logo.querySelector(".lc-letter")) return;
    logo.textContent = "";
    text.split("").forEach(function (ch) {
      var span = document.createElement("span");
      span.className = "lc-letter";
      span.textContent = ch;
      logo.appendChild(span);
    });
  });

  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  var typeEl = document.getElementById("typewriter");
  var typeText = "is launching soon";
  var speed = 55; // ms per character

  // If GSAP isn't loaded (offline), fall back to plain typing + show everything
  if (typeof gsap === "undefined") {
    if (typeEl) typeEl.textContent = typeText;
    return;
  }

  // Reduced motion: show everything instantly, no animation
  if (prefersReducedMotion) {
    if (typeEl) typeEl.textContent = typeText;
    gsap.set([".launch__top", ".launch__letter", ".launch__type", ".launch__line", ".launch__bottom"], { opacity: 1 });
    gsap.set(".launch__line", { scaleX: 1 });
    return;
  }

  // Set initial states
  gsap.set([".launch__top", ".launch__letter", ".launch__type", ".launch__bottom"], { opacity: 0 });
  gsap.set(".launch__letter", { y: 80 });
  gsap.set(".launch__type", { y: 20 });
  gsap.set(".launch__line", { scaleX: 0 });

  var tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  // 1. Top bar fades in
  tl.to(".launch__top", { opacity: 1, duration: 0.6 }, 0.2);

  // 2. Letters of LOOM stagger up
  tl.to(
    ".launch__letter",
    { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 },
    0.4
  );

  // 3. Typing line fades in, then types
  tl.to(".launch__type", { opacity: 1, y: 0, duration: 0.5 }, 1.1);

  // 4. Signature line draws itself across
  tl.to(".launch__line", { scaleX: 1, duration: 1.2, ease: "power2.inOut" }, 1.4);

  // 5. Bottom status fades in
  tl.to(".launch__bottom", { opacity: 1, duration: 0.6 }, 1.8);

  // 6. Typing animation starts after the line
  tl.call(
    function () {
      if (!typeEl) return;
      var index = 0;
      function type() {
        if (index < typeText.length) {
          typeEl.textContent = typeText.slice(0, index + 1);
          index++;
          setTimeout(type, speed);
        }
      }
      type();
    },
    [],
    1.6
  );
})();