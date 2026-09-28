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

    var meta = document.getElementById("themeColor");
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#0B0A09" : "#F6F4F0");
    }
  }

  // Initial theme: stored preference > dark (default)
  if (storedTheme) {
    applyTheme(storedTheme);
  } else {
    applyTheme("dark");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  /* ---------- Mobile nav drawer ---------- */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");

  function setNavOpen(open) {
    if (!navToggle || !navLinks) return;
    navLinks.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    document.documentElement.classList.toggle("nav-open", open);
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      setNavOpen(!navLinks.classList.contains("open"));
    });

    // Close the menu when a link is clicked
    navLinks.addEventListener("click", function (e) {
      if (e.target.closest("a")) setNavOpen(false);
    });

    // Close on Escape and return focus to the toggle
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navLinks.classList.contains("open")) {
        setNavOpen(false);
        navToggle.focus();
      }
    });

    // Close when tapping anywhere outside the drawer
    document.addEventListener("click", function (e) {
      if (!navLinks.classList.contains("open")) return;
      if (e.target.closest("#navLinks") || e.target.closest("#navToggle")) return;
      setNavOpen(false);
    });

    // Reset the drawer when the layout switches back to the desktop nav
    var desktopNav = window.matchMedia("(min-width: 900px)");
    if (desktopNav.addEventListener) {
      desktopNav.addEventListener("change", function (e) {
        if (e.matches) setNavOpen(false);
      });
    }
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

  /* ---------- Home: highlight the nav link for the section in view ---------- */
  var navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  var spyTargets = [];

  navAnchors.forEach(function (link) {
    var id = link.getAttribute("href").slice(1);
    var el = id ? document.getElementById(id) : null;
    if (el) spyTargets.push({ link: link, el: el });
  });

  if (spyTargets.length && "IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        spyTargets.forEach(function (item) {
          item.link.classList.toggle("active", item.el === entry.target);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

    spyTargets.forEach(function (item) {
      spy.observe(item.el);
    });
  }

  /* ---------- Docs: tabbed sections ---------- */
  var docSections = document.querySelectorAll(".docs-section");
  var docNavLinks = document.querySelectorAll(".docs-nav a[data-section]");
  var docsSidebar = document.querySelector(".docs-sidebar");

  // Wide tables scroll inside their own container so the page never scrolls sideways
  document.querySelectorAll(".docs-table").forEach(function (table) {
    var parent = table.parentNode;
    if (parent && parent.classList && parent.classList.contains("table-scroll")) return;
    var wrap = document.createElement("div");
    wrap.className = "table-scroll";
    wrap.setAttribute("tabindex", "0");
    wrap.setAttribute("role", "region");
    wrap.setAttribute("aria-label", "Scrollable table");
    parent.insertBefore(wrap, table);
    wrap.appendChild(table);
  });

  function showSection(name, scrollChip) {
    if (!name) return;
    docSections.forEach(function (section) {
      section.classList.toggle("active", section.id === "section-" + name);
    });
    docNavLinks.forEach(function (link) {
      var active = link.getAttribute("data-section") === name;
      link.classList.toggle("active", active);
      if (active) {
        link.setAttribute("aria-current", "true");
        var chipRow = docsSidebar && docsSidebar.scrollWidth > docsSidebar.clientWidth + 4;
        if (scrollChip && chipRow && link.scrollIntoView) {
          link.scrollIntoView({ block: "nearest", inline: "center" });
        }
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if (docSections.length && docNavLinks.length) {
    // Handle hash on load (e.g. /docs/#lsp) and hashchange events
    function handleHash() {
      var hash = window.location.hash.replace("#", "");
      if (hash && document.getElementById("section-" + hash)) {
        showSection(hash, false);
      } else {
        showSection("install", false);
      }
    }

    // Click handler for sidebar links
    docNavLinks.forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        var name = link.getAttribute("data-section");
        showSection(name, true);
        history.replaceState(null, "", "#" + name);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    window.addEventListener("hashchange", function () {
      handleHash();
    });
    handleHash();
  }
})();