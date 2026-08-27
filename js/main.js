/* ============================================
   LOOM — shared interactions
   Terminal animation · copy button · nav · reveal
   ============================================ */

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

  /* ---------- Theme toggle (dark mode) ---------- */
  var themeToggle = document.getElementById("themeToggle");
  var storedTheme = localStorage.getItem("loom-theme");
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("loom-theme", theme);
  }

  // Initial theme: stored preference > system preference > light
  if (storedTheme) {
    applyTheme(storedTheme);
  } else if (prefersDark) {
    applyTheme("dark");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // Close the menu when a link is clicked
    navLinks.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Copy install command ---------- */
  var copyBtn = document.getElementById("copyBtn");
  var installCmd = document.getElementById("installCmd");

  if (copyBtn && installCmd) {
    copyBtn.addEventListener("click", function () {
      var text = installCmd.textContent.trim();
      var done = function () {
        copyBtn.textContent = "copied";
        copyBtn.classList.add("copied");
        setTimeout(function () {
          copyBtn.textContent = "copy";
          copyBtn.classList.remove("copied");
        }, 2000);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {
          fallbackCopy(text, done);
        });
      } else {
        fallbackCopy(text, done);
      }
    });
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (e) {
      /* ignore */
    }
    document.body.removeChild(ta);
    done();
  }

  /* ---------- Terminal animation ---------- */
  var termBody = document.getElementById("termBody");

  if (termBody) {
    var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // The scripted agentic loop demo
    var script = [
      { type: "cmd", text: "fix the login bug" },
      { type: "out", text: "▸ system prompt assembled · cwd: ~/myproject · win32 · PowerShell" },
      { type: "out", text: "▸ tools: read · write · edit · bash · grep · glob · webfetch · MCP" },
      { type: "cmd", text: "grep \"login|authenticate|signin\" src/" },
      { type: "out", text: "Found at src/login.ts:42: ..." },
      { type: "cmd", text: "read src/login.ts" },
      { type: "out", text: "Read 214 lines · missing token check" },
      { type: "cmd", text: "edit src/login.ts" },
      { type: "out", text: "✓ patched token validation" },
      { type: "cmd", text: "npm test" },
      { type: "out", text: "✓ 12 passed · 0 failed" },
      { type: "ok", text: "done — login bug fixed" }
    ];

    var lineEls = [];
    var lineIndex = 0;
    var charIndex = 0;
    var cursorEl = null;
    var typing = false;

    function makeLine(type) {
      var line = document.createElement("div");
      line.className = "term-line";
      if (type === "cmd") {
        var prompt = document.createElement("span");
        prompt.className = "prompt";
        prompt.textContent = "❯ ";
        line.appendChild(prompt);
      }
      termBody.appendChild(line);
      return line;
    }

    function addCursor() {
      cursorEl = document.createElement("span");
      cursorEl.className = "term-cursor";
      termBody.appendChild(cursorEl);
    }

    function removeCursor() {
      if (cursorEl) {
        cursorEl.remove();
        cursorEl = null;
      }
    }

    function typeNext() {
      if (lineIndex >= script.length) {
        // Done — keep a blinking cursor at the end
        addCursor();
        return;
      }

      var step = script[lineIndex];
      var line = makeLine(step.type);
      lineEls.push(line);

      if (step.type === "cmd") {
        // Type the command character by character
        typing = true;
        var text = step.text;
        var i = 0;
        var timer = setInterval(function () {
          if (i < text.length) {
            line.appendChild(document.createTextNode(text.charAt(i)));
            i++;
          } else {
            clearInterval(timer);
            typing = false;
            lineIndex++;
            setTimeout(typeNext, 350);
          }
        }, 28);
      } else {
        // Output appears instantly
        var span = document.createElement("span");
        if (step.type === "ok") {
          span.className = "ok";
        } else if (step.type === "out") {
          span.className = "dim";
        }
        span.textContent = step.text;
        line.appendChild(span);
        lineIndex++;
        setTimeout(typeNext, 180);
      }
    }

    function runAnimation() {
      // Clear any existing content
      termBody.innerHTML = "";
      lineEls = [];
      lineIndex = 0;
      charIndex = 0;
      removeCursor();
      typeNext();
    }

    if (prefersReduced) {
      // Reduced motion: render the full script instantly
      script.forEach(function (step) {
        var line = makeLine(step.type);
        var span = document.createElement("span");
        if (step.type === "ok") {
          span.className = "ok";
        } else if (step.type === "out") {
          span.className = "dim";
        }
        span.textContent = step.text;
        line.appendChild(span);
      });
      addCursor();
    } else {
      // Start the animation when the terminal scrolls into view
      var started = false;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !started) {
            started = true;
            runAnimation();
            io.disconnect();
          }
        });
      }, { threshold: 0.3 });
      io.observe(termBody);
    }
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");

  if (revealEls.length) {
    if ("IntersectionObserver" in window) {
      var revealIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealIo.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealEls.forEach(function (el) {
        revealIo.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add("visible");
      });
    }
  }

  /* ---------- Docs: tabbed sections ---------- */
  var docSections = document.querySelectorAll(".docs-section");
  var docNavLinks = document.querySelectorAll(".docs-nav a[data-section]");

  function showSection(name) {
    if (!name) return;
    docSections.forEach(function (section) {
      section.classList.toggle("active", section.id === "section-" + name);
    });
    docNavLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("data-section") === name);
    });
  }

  if (docSections.length && docNavLinks.length) {
    // Handle hash on load (e.g. docs.html#lsp) and hashchange events
    function handleHash() {
      var hash = window.location.hash.replace("#", "");
      if (hash && document.getElementById("section-" + hash)) {
        showSection(hash);
      } else {
        showSection("install");
      }
    }

    // Click handler for sidebar links
    docNavLinks.forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        var name = link.getAttribute("data-section");
        showSection(name);
        history.replaceState(null, "", "#" + name);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    window.addEventListener("hashchange", handleHash);
    handleHash();
  }
})();