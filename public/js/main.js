/* ============================================================================
   LOOM CODE — interactions & motion
   Logo split · theme · scroll progress · spotlight · nav · terminal · docs · changelog
   ============================================================================ */

(function () {
  "use strict";

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Split loomcode logo into letters (dancing wave animation) ---------- */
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

  /* ---------- Theme toggle (dark default) ---------- */
  var themeToggle = document.getElementById("themeToggle");
  var storedTheme = localStorage.getItem("loom-theme");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("loom-theme", theme);
    var meta = document.getElementById("themeColor");
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#050608" : "#f8fafc");
    }
  }

  applyTheme(storedTheme === "light" ? "light" : "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  /* ---------- Scroll progress thread + navbar elevation ---------- */
  var nav = document.querySelector(".nav");
  var root = document.documentElement;
  var scrollTicking = false;

  function updateScrollUI() {
    var y = window.scrollY || window.pageYOffset || 0;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    root.style.setProperty("--scroll-progress", progress.toFixed(4));
    if (nav) nav.classList.toggle("scrolled", y > 18);
    scrollTicking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateScrollUI);
      }
    },
    { passive: true }
  );
  updateScrollUI();

  /* ---------- Pointer spotlight on cards (hover devices only) ---------- */
  if (window.matchMedia("(hover: hover)").matches && !prefersReduced) {
    document.addEventListener(
      "pointermove",
      function (e) {
        var card = e.target.closest ? e.target.closest(".card") : null;
        if (!card) return;
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - rect.left + "px");
        card.style.setProperty("--my", e.clientY - rect.top + "px");
      },
      { passive: true }
    );
  }

  /* ---------- Mobile nav drawer ---------- */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");
  var navBackdrop = document.getElementById("navBackdrop");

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

    if (navBackdrop) {
      navBackdrop.addEventListener("click", function () {
        setNavOpen(false);
      });
    }

    navLinks.addEventListener("click", function (e) {
      if (e.target.closest("a")) setNavOpen(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navLinks.classList.contains("open")) {
        setNavOpen(false);
        navToggle.focus();
      }
    });

    var desktopNav = window.matchMedia("(min-width: 901px)");
    if (desktopNav.addEventListener) {
      desktopNav.addEventListener("change", function (e) {
        if (e.matches) setNavOpen(false);
      });
    }
  }

  /* ---------- Copy helper ---------- */
  function copyText(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(onDone)
        .catch(function () {
          fallbackCopy(text, onDone);
        });
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_err) {
      /* ignore */
    }
    document.body.removeChild(ta);
    onDone();
  }

  /* ---------- Copy install command ---------- */
  var copyBtn = document.getElementById("copyBtn");
  var installCmd = document.getElementById("installCmd");

  if (copyBtn && installCmd) {
    copyBtn.addEventListener("click", function () {
      var text = installCmd.textContent.trim();
      copyText(text, function () {
        copyBtn.textContent = "copied ✓";
        copyBtn.classList.add("copied");
        setTimeout(function () {
          copyBtn.textContent = "copy";
          copyBtn.classList.remove("copied");
        }, 2000);
      });
    });
  }

  /* ---------- Interactive tabbed Terminal animation ---------- */
  var termBody = document.getElementById("termBody");
  var termReplay = document.getElementById("termReplay");
  var termStatusMode = document.getElementById("termStatusMode");
  var termTabs = document.querySelectorAll(".term-tab[data-demo]");

  if (termBody) {
    var demos = {
      build: {
        mode: "Build · all tools",
        steps: [
          { type: "cmd", text: "fix the login token validation bug" },
          { type: "out", text: "▸ prompt assembled · cwd: ~/myproject · LOOM.md loaded" },
          { type: "tool", text: "✱ grep \"validateToken\" src/" },
          { type: "out", text: "  found 2 matches in src/auth/session.ts:42" },
          { type: "tool", text: "→ read src/auth/session.ts" },
          { type: "out", text: "  read 184 lines · expired tokens bypass guard" },
          {
            type: "diff",
            file: "← edit src/auth/session.ts",
            stats: "+2 -1",
            del: "- if (token) return decode(token);",
            add: "+ if (!token || isExpired(token)) return null;\n+ return decode(token);",
          },
          { type: "tool", text: "$ npm test -- session.test.ts" },
          { type: "ok", text: "✓ 12 passed · 0 failed (0.4s)" },
          { type: "ok", text: "done — login token check fixed and verified" },
        ],
      },
      plan: {
        mode: "Plan · read-only",
        steps: [
          { type: "cmd", text: "plan migrating our REST API to streaming SSE" },
          { type: "out", text: "▸ read-only mode — edits & shell writes blocked" },
          { type: "tool", text: "│ @explore mapping API routes & client hooks" },
          { type: "out", text: "  ↳ read src/server/routes.ts · src/hooks/useChat.ts" },
          { type: "out", text: "  ↳ finished · 3 endpoints need SSE framing" },
          { type: "tool", text: "→ read src/server/stream.ts" },
          { type: "out", text: "  Plan:" },
          { type: "out", text: "  1. Add text/event-stream headers & keepalive ping" },
          { type: "out", text: "  2. Emit token delta + done frames from Session loop" },
          { type: "ok", text: "ready — switch to Build mode (Tab) to execute" },
        ],
      },
      acp: {
        mode: "ACP · stdio json-rpc",
        steps: [
          { type: "cmd", text: "loom acp" },
          { type: "out", text: "▸ Agent Client Protocol server listening on stdio" },
          { type: "tool", text: "⇄ initialize { client: \"Zed\", protocol: 1 }" },
          { type: "out", text: "  capabilities: read · edit · bash · mcp · lsp" },
          { type: "tool", text: "⇄ session/prompt \"add dark-mode toggle test\"" },
          { type: "tool", text: "→ read tests/theme.spec.ts" },
          {
            type: "diff",
            file: "← edit tests/theme.spec.ts",
            stats: "+4 -0",
            del: "",
            add: "+ test('persists dark mode', async () => {\n+   expect(localStorage.getItem('theme')).toBe('dark');\n+ });",
          },
          { type: "ok", text: "✓ streamed response back to editor" },
        ],
      },
    };

    var activeDemo = "build";
    var runToken = 0;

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

    function appendDiff(step) {
      var box = document.createElement("div");
      box.className = "term-diff";
      var head = document.createElement("div");
      head.className = "term-diff-head";
      var left = document.createElement("span");
      left.textContent = step.file;
      var right = document.createElement("span");
      right.className = "ok";
      right.textContent = step.stats;
      head.appendChild(left);
      head.appendChild(right);
      box.appendChild(head);

      if (step.del) {
        step.del.split("\n").forEach(function (d) {
          var delLine = document.createElement("span");
          delLine.className = "del";
          delLine.textContent = d;
          box.appendChild(delLine);
        });
      }
      if (step.add) {
        step.add.split("\n").forEach(function (a) {
          var addLine = document.createElement("span");
          addLine.className = "add";
          addLine.textContent = a;
          box.appendChild(addLine);
        });
      }
      termBody.appendChild(box);
      termBody.scrollTop = termBody.scrollHeight;
    }

    function renderInstant(demoKey) {
      var demo = demos[demoKey];
      if (!demo) return;
      runToken++;
      termBody.innerHTML = "";
      if (termStatusMode) termStatusMode.textContent = demo.mode;
      demo.steps.forEach(function (step) {
        if (step.type === "diff") {
          appendDiff(step);
          return;
        }
        var line = makeLine(step.type);
        var span = document.createElement("span");
        if (step.type === "ok") span.className = "ok";
        else if (step.type === "out") span.className = "dim";
        else if (step.type === "tool") span.className = "tool-tag";
        span.textContent = step.text;
        line.appendChild(span);
      });
      var cursor = document.createElement("span");
      cursor.className = "term-cursor";
      termBody.appendChild(cursor);
    }

    function playDemo(demoKey) {
      var demo = demos[demoKey];
      if (!demo) return;
      if (prefersReduced) {
        renderInstant(demoKey);
        return;
      }

      var myToken = ++runToken;
      termBody.innerHTML = "";
      if (termStatusMode) termStatusMode.textContent = demo.mode;
      var idx = 0;

      function next() {
        if (myToken !== runToken) return;
        if (idx >= demo.steps.length) {
          var cursor = document.createElement("span");
          cursor.className = "term-cursor";
          termBody.appendChild(cursor);
          termBody.scrollTop = termBody.scrollHeight;
          return;
        }

        var step = demo.steps[idx++];
        if (step.type === "diff") {
          appendDiff(step);
          setTimeout(next, 320);
          return;
        }

        var line = makeLine(step.type);
        if (step.type === "cmd") {
          var i = 0;
          var timer = setInterval(function () {
            if (myToken !== runToken) {
              clearInterval(timer);
              return;
            }
            if (i < step.text.length) {
              line.appendChild(document.createTextNode(step.text.charAt(i++)));
              termBody.scrollTop = termBody.scrollHeight;
            } else {
              clearInterval(timer);
              setTimeout(next, 260);
            }
          }, 24);
        } else {
          var span = document.createElement("span");
          if (step.type === "ok") span.className = "ok";
          else if (step.type === "out") span.className = "dim";
          else if (step.type === "tool") span.className = "tool-tag";
          span.textContent = step.text;
          line.appendChild(span);
          termBody.scrollTop = termBody.scrollHeight;
          setTimeout(next, step.type === "tool" ? 260 : 190);
        }
      }

      next();
    }

    termTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var key = tab.getAttribute("data-demo");
        if (!key || !demos[key]) return;
        activeDemo = key;
        termTabs.forEach(function (t) {
          var on = t === tab;
          t.classList.toggle("active", on);
          t.setAttribute("aria-selected", on ? "true" : "false");
        });
        playDemo(activeDemo);
      });
    });

    if (termReplay) {
      termReplay.addEventListener("click", function () {
        playDemo(activeDemo);
      });
    }

    if (prefersReduced) {
      renderInstant(activeDemo);
    } else if ("IntersectionObserver" in window) {
      var started = false;
      var termIo = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && !started) {
              started = true;
              playDemo(activeDemo);
              termIo.disconnect();
            }
          });
        },
        { threshold: 0.2 }
      );
      termIo.observe(termBody);
    } else {
      playDemo(activeDemo);
    }
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if ("IntersectionObserver" in window && !prefersReduced) {
      var revealIo = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              revealIo.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
      );
      revealEls.forEach(function (el) {
        revealIo.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add("visible");
      });
    }
  }

  /* ---------- Home: highlight active nav link on scroll ---------- */
  var navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  var spyTargets = [];
  navAnchors.forEach(function (link) {
    var id = link.getAttribute("href").slice(1);
    var el = id ? document.getElementById(id) : null;
    if (el) spyTargets.push({ link: link, el: el });
  });

  if (spyTargets.length && "IntersectionObserver" in window) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          spyTargets.forEach(function (item) {
            item.link.classList.toggle("active", item.el === entry.target);
          });
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );
    spyTargets.forEach(function (item) {
      spy.observe(item.el);
    });
  }

  /* ---------- Docs: search, copy buttons, scroll tables, prev/next pager ---------- */
  var docSections = Array.prototype.slice.call(document.querySelectorAll(".docs-section"));
  var docNavLinks = Array.prototype.slice.call(document.querySelectorAll(".docs-nav a[data-section]"));
  var docsSidebar = document.querySelector(".docs-sidebar");
  var docsSearch = document.getElementById("docsSearch");

  if (docSections.length && docNavLinks.length) {
    // Wrap wide tables in scrollable containers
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

    // Add copy buttons to every <pre> code block
    document.querySelectorAll(".docs-content pre").forEach(function (pre) {
      var parent = pre.parentNode;
      if (parent && parent.classList && parent.classList.contains("docs-code-wrap")) return;
      var wrap = document.createElement("div");
      wrap.className = "docs-code-wrap";
      parent.insertBefore(wrap, pre);
      wrap.appendChild(pre);

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "code-copy-btn";
      btn.textContent = "copy";
      btn.setAttribute("aria-label", "Copy code snippet");
      btn.addEventListener("click", function () {
        var code = pre.querySelector("code");
        var txt = (code ? code.textContent : pre.textContent).trim();
        copyText(txt, function () {
          btn.textContent = "copied ✓";
          btn.classList.add("copied");
          setTimeout(function () {
            btn.textContent = "copy";
            btn.classList.remove("copied");
          }, 1800);
        });
      });
      wrap.appendChild(btn);
    });

    // Inject Previous / Next navigation at the bottom of each section
    var order = docNavLinks.map(function (link) {
      return {
        id: link.getAttribute("data-section"),
        label: link.textContent.trim(),
      };
    });

    order.forEach(function (item, idx) {
      var sec = document.getElementById("section-" + item.id);
      if (!sec || sec.querySelector(".docs-pager")) return;
      var prev = idx > 0 ? order[idx - 1] : null;
      var next = idx < order.length - 1 ? order[idx + 1] : null;
      if (!prev && !next) return;

      var pager = document.createElement("div");
      pager.className = "docs-pager";

      if (prev) {
        var prevA = document.createElement("a");
        prevA.href = "#" + prev.id;
        prevA.className = "docs-pager-link";
        prevA.innerHTML =
          '<span class="docs-pager-label">← Previous</span>' +
          '<span class="docs-pager-title">' + escapeHtml(prev.label) + "</span>";
        prevA.addEventListener("click", function (e) {
          e.preventDefault();
          navigateDoc(prev.id, true);
        });
        pager.appendChild(prevA);
      }

      if (next) {
        var nextA = document.createElement("a");
        nextA.href = "#" + next.id;
        nextA.className = "docs-pager-link docs-pager-link--next";
        nextA.innerHTML =
          '<span class="docs-pager-label">Next →</span>' +
          '<span class="docs-pager-title">' + escapeHtml(next.label) + "</span>";
        nextA.addEventListener("click", function (e) {
          e.preventDefault();
          navigateDoc(next.id, true);
        });
        pager.appendChild(nextA);
      }

      var editBlock = sec.querySelector(".docs-edit");
      if (editBlock) {
        sec.insertBefore(pager, editBlock);
      } else {
        sec.appendChild(pager);
      }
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
            link.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
          }
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    function navigateDoc(name, smoothTop) {
      showSection(name, true);
      history.replaceState(null, "", "#" + name);
      if (smoothTop) {
        window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
      }
    }

    function handleHash() {
      var hash = window.location.hash.replace("#", "");
      if (hash && document.getElementById("section-" + hash)) {
        showSection(hash, true);
      } else {
        showSection("install", false);
      }
    }

    docNavLinks.forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        navigateDoc(link.getAttribute("data-section"), true);
      });
    });

    if (docsSearch) {
      docsSearch.addEventListener("input", function () {
        var q = docsSearch.value.trim().toLowerCase();
        docNavLinks.forEach(function (link) {
          var match = !q || link.textContent.toLowerCase().indexOf(q) !== -1;
          link.classList.toggle("hidden-by-filter", !match);
        });
      });
    }

    window.addEventListener("hashchange", handleHash);
    handleHash();
  }

  /* ---------- Changelog page ---------- */
  var clTimeline = document.getElementById("clTimeline");
  var clReleases = document.getElementById("clReleases");

  if (clTimeline && clReleases) {
    var clEmpty = document.getElementById("clEmpty");
    var clSearch = document.getElementById("clSearch");
    var clFilters = document.getElementById("clFilters");
    var clResultMeta = document.getElementById("clResultMeta");
    var clBranch = document.getElementById("clBranch");
    var clStatCommits = document.getElementById("clStatCommits");
    var clStatReleases = document.getElementById("clStatReleases");
    var clStatVersion = document.getElementById("clStatVersion");
    var clStatUpdated = document.getElementById("clStatUpdated");
    var clCountGit = document.getElementById("clCountGit");
    var clCountReleases = document.getElementById("clCountReleases");
    var clTabBtns = document.querySelectorAll(".cl-tab[data-cl-tab]");
    var clPanelGit = document.getElementById("clPanelGit");
    var clPanelReleases = document.getElementById("clPanelReleases");

    var clData = {
      commits: [],
      releases: [],
      stats: {},
      branch: "main",
      changelogSourceUrl: "https://github.com/toshalkumbhar8979-design/loomcode/blob/main/CHANGELOG.md",
      changelogRawUrl: "https://raw.githubusercontent.com/toshalkumbhar8979-design/loomcode/main/CHANGELOG.md",
    };
    var activeTab = "releases";
    var activeFilter = "all";
    var searchQuery = "";

    function parseMarkdownChangelog(mdRaw) {
      if (!mdRaw) return [];
      var lines = mdRaw.replace(/\r\n/g, "\n").split("\n");
      var releases = [];
      var currentRelease = null;
      var currentSection = null;
      var currentItem = null;

      function flushItem() {
        if (currentItem && currentSection) {
          currentItem.text = currentItem.text.replace(/\s+/g, " ").trim();
          if (currentItem.text || currentItem.title) currentSection.items.push(currentItem);
        }
        currentItem = null;
      }

      function flushSection() {
        flushItem();
        if (currentSection && currentRelease && currentSection.items.length > 0) {
          currentRelease.sections.push(currentSection);
        }
        currentSection = null;
      }

      function flushRelease() {
        flushSection();
        if (currentRelease) releases.push(currentRelease);
        currentRelease = null;
      }

      for (var i = 0; i < lines.length; i++) {
        var line = lines[i];
        if (/^\[[^\]]+\]:\s*https?:\/\//.test(line.trim())) continue;

        var relMatch = line.match(/^##\s+\[([^\]]+)\](?:\s*[—–-]\s*(.+))?$/);
        if (relMatch) {
          flushRelease();
          var version = relMatch[1].trim();
          var rest = (relMatch[2] || "").trim();
          var isDate = /^\d{4}-\d{2}-\d{2}$/.test(rest);
          currentRelease = {
            version: version,
            date: isDate ? rest : "",
            title: isDate ? "" : rest,
            sections: [],
          };
          currentSection = null;
          continue;
        }

        if (!currentRelease) continue;

        var secMatch = line.match(/^###\s+(.+)$/);
        if (secMatch) {
          flushSection();
          currentSection = { heading: secMatch[1].trim(), items: [] };
          continue;
        }

        var bulletMatch = line.match(/^-\s+(.+)$/);
        if (bulletMatch) {
          flushItem();
          if (!currentSection) currentSection = { heading: "Highlights", items: [] };
          var raw = bulletMatch[1].trim();
          var boldLead = raw.match(/^\*\*(.+?)\*\*(?:\s*[—–-]\s*|\.\s+|\s+)?(.*)$/);
          if (boldLead) {
            currentItem = {
              title: boldLead[1].replace(/\.$/, "").trim(),
              text: (boldLead[2] || "").trim(),
            };
          } else {
            currentItem = { title: "", text: raw };
          }
          continue;
        }

        var subBulletMatch = line.match(/^\s{2,}-\s+(.+)$/);
        if (subBulletMatch && currentItem) {
          currentItem.text += " " + subBulletMatch[1].trim();
          continue;
        }

        if (currentItem && /^\s{2,}\S/.test(line)) {
          currentItem.text += " " + line.trim();
        }
      }

      flushRelease();
      return releases;
    }

    function updateStatsUI() {
      var latestRel = (clData.releases || []).find(function (r) {
        return /^\d/.test(r.version);
      });
      if (clStatCommits) clStatCommits.textContent = String((clData.commits || []).length);
      if (clStatReleases) clStatReleases.textContent = String((clData.releases || []).length);
      if (clStatVersion) {
        var ver = (latestRel && latestRel.version) || (clData.stats && clData.stats.latestVersion) || "";
        if (ver) clStatVersion.textContent = "v" + ver;
      }
      if (clStatUpdated) {
        var dt = (latestRel && latestRel.date) || (clData.stats && clData.stats.latestReleaseDate) || (clData.stats && clData.stats.latestCommitDate) || "";
        if (dt) clStatUpdated.textContent = formatDisplayDate(dt);
      }
      if (clCountGit) clCountGit.textContent = "(" + (clData.commits || []).length + ")";
      if (clCountReleases) clCountReleases.textContent = "(" + (clData.releases || []).length + ")";
    }

    function formatDisplayDate(isoDate) {
      if (!isoDate) return "";
      var parts = isoDate.split("-");
      if (parts.length !== 3) return isoDate;
      var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
      if (isNaN(d.getTime())) return isoDate;
      return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    }

    function renderGitLog() {
      var q = searchQuery.trim().toLowerCase();
      var list = clData.commits.filter(function (c) {
        if (activeFilter !== "all" && c.type !== activeFilter) return false;
        if (!q) return true;
        var hay = (c.subject + " " + c.body + " " + c.shortHash + " " + c.author + " " + c.date).toLowerCase();
        return hay.indexOf(q) !== -1;
      });

      clTimeline.innerHTML = "";
      if (clResultMeta) {
        clResultMeta.textContent =
          "Showing " + list.length + " of " + clData.commits.length + " git commits";
      }

      if (!list.length) {
        if (clEmpty) clEmpty.hidden = false;
        return;
      }
      if (clEmpty) clEmpty.hidden = true;

      // Group commits by date
      var groups = [];
      var byDate = {};
      list.forEach(function (commit) {
        var key = commit.date || "Unknown";
        if (!byDate[key]) {
          byDate[key] = { date: key, items: [] };
          groups.push(byDate[key]);
        }
        byDate[key].items.push(commit);
      });

      groups.forEach(function (group, gIdx) {
        var groupEl = document.createElement("div");
        groupEl.className = "cl-date-group";

        var dot = document.createElement("span");
        dot.className = "cl-date-dot";
        dot.setAttribute("aria-hidden", "true");
        groupEl.appendChild(dot);

        var label = document.createElement("div");
        label.className = "cl-date-label";
        label.innerHTML =
          escapeHtml(formatDisplayDate(group.date)) +
          " <span>" + group.items.length + (group.items.length === 1 ? " commit" : " commits") + "</span>";
        groupEl.appendChild(label);

        var listEl = document.createElement("div");
        listEl.className = "cl-commits-list";

        group.items.forEach(function (c, i) {
          var card = document.createElement("article");
          card.className = "commit-card";
          card.style.animationDelay = Math.min(350, (gIdx * 2 + i) * 35) + "ms";

          var statsHtml = "";
          if (c.filesChanged > 0 || c.insertions > 0 || c.deletions > 0) {
            statsHtml =
              '<div class="commit-diffstat">' +
              "<span>" + c.filesChanged + (c.filesChanged === 1 ? " file" : " files") + "</span>" +
              (c.insertions ? '<span class="stat-ins">+' + c.insertions.toLocaleString() + "</span>" : "") +
              (c.deletions ? '<span class="stat-del">-' + c.deletions.toLocaleString() + "</span>" : "") +
              "</div>";
          }

          var bodyHtml = c.body
            ? '<div class="commit-body">' + escapeHtml(c.body) + "</div>"
            : "";

          card.innerHTML =
            '<div class="commit-top">' +
            '<div class="commit-main">' +
            '<div class="commit-badges">' +
            '<span class="commit-type commit-type--' + escapeHtml(c.type || "chore") + '">' + escapeHtml(c.type || "chore") + "</span>" +
            '<button class="commit-hash" type="button" data-copy-hash="' + escapeHtml(c.shortHash) + '" title="Copy commit hash">' +
            escapeHtml(c.shortHash) +
            "</button>" +
            "</div>" +
            '<div class="commit-subject">' + escapeHtml(c.subject) + "</div>" +
            "</div>" +
            '<a class="commit-link" href="' + escapeHtml(c.url) + '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>' +
            "</div>" +
            bodyHtml +
            '<div class="commit-footer">' +
            "<span>" + escapeHtml(c.author) + " · " + escapeHtml(c.date) + "</span>" +
            statsHtml +
            "</div>";

          var hashBtn = card.querySelector("[data-copy-hash]");
          if (hashBtn) {
            hashBtn.addEventListener("click", function () {
              var h = hashBtn.getAttribute("data-copy-hash");
              copyText(h, function () {
                var prev = hashBtn.textContent;
                hashBtn.textContent = "copied ✓";
                setTimeout(function () {
                  hashBtn.textContent = prev;
                }, 1400);
              });
            });
          }

          listEl.appendChild(card);
        });

        groupEl.appendChild(listEl);
        clTimeline.appendChild(groupEl);
      });
    }

    function renderReleases() {
      var q = searchQuery.trim().toLowerCase();
      var list = clData.releases.filter(function (r) {
        if (!q) return true;
        var hay = (r.version + " " + r.title + " " + JSON.stringify(r.sections)).toLowerCase();
        return hay.indexOf(q) !== -1;
      });

      clReleases.innerHTML = "";
      if (clResultMeta) {
        clResultMeta.textContent =
          "Showing " + list.length + " of " + clData.releases.length + " releases from CHANGELOG.md";
      }

      if (!list.length) {
        if (clEmpty) clEmpty.hidden = false;
        return;
      }
      if (clEmpty) clEmpty.hidden = true;

      list.forEach(function (rel, idx) {
        var card = document.createElement("article");
        card.className = "release-card";
        card.style.animationDelay = Math.min(350, idx * 45) + "ms";

        var headHtml =
          '<div class="release-head">' +
          '<span class="release-version">' + escapeHtml(rel.version) + "</span>" +
          (rel.title ? '<span class="release-title">' + formatInlineMd(rel.title) + "</span>" : "") +
          (rel.date ? '<span class="release-date">' + escapeHtml(formatDisplayDate(rel.date)) + "</span>" : "") +
          "</div>";

        var sectionsHtml = (rel.sections || [])
          .map(function (sec) {
            var hLow = sec.heading.toLowerCase();
            var cls = "release-sec";
            if (hLow.indexOf("fix") !== -1) cls += " release-sec--fixed";
            else if (hLow.indexOf("remov") !== -1) cls += " release-sec--removed";
            else if (hLow.indexOf("perf") !== -1) cls += " release-sec--perf";
            else if (hLow.indexOf("test") !== -1) cls += " release-sec--tests";
            else if (hLow.indexOf("chang") !== -1) cls += " release-sec--changed";

            var itemsHtml = (sec.items || [])
              .map(function (item) {
                var lead = item.title ? "<strong>" + escapeHtml(item.title) + "</strong> " : "";
                return "<li>" + lead + formatInlineMd(item.text) + "</li>";
              })
              .join("");

            return (
              '<div class="' + cls + '">' +
              "<h4>" + escapeHtml(sec.heading) + "</h4>" +
              '<ul class="release-items">' + itemsHtml + "</ul>" +
              "</div>"
            );
          })
          .join("");

        card.innerHTML = headHtml + '<div class="release-body">' + sectionsHtml + "</div>";
        clReleases.appendChild(card);
      });
    }

    function renderActiveView() {
      if (clFilters) clFilters.style.display = activeTab === "git" ? "flex" : "none";
      if (clPanelGit) clPanelGit.classList.toggle("active", activeTab === "git");
      if (clPanelReleases) clPanelReleases.classList.toggle("active", activeTab === "releases");
      if (clBranch) {
        clBranch.textContent =
          activeTab === "releases" ? "loomcode/CHANGELOG.md ↗" : clData.branch || "main";
      }
      if (activeTab === "git") renderGitLog();
      else renderReleases();
    }

    clTabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tab = btn.getAttribute("data-cl-tab");
        if (!tab || tab === activeTab) return;
        activeTab = tab;
        clTabBtns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("active", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
        });
        renderActiveView();
      });
    });

    if (clFilters) {
      clFilters.addEventListener("click", function (e) {
        var chip = e.target.closest(".filter-chip[data-filter]");
        if (!chip) return;
        activeFilter = chip.getAttribute("data-filter");
        clFilters.querySelectorAll(".filter-chip").forEach(function (c) {
          c.classList.toggle("active", c === chip);
        });
        renderGitLog();
      });
    }

    if (clSearch) {
      clSearch.addEventListener("input", function () {
        searchQuery = clSearch.value;
        renderActiveView();
      });
    }

    function silentRefreshRemote() {
      var rawUrl =
        clData.changelogRawUrl ||
        "https://raw.githubusercontent.com/toshalkumbhar8979-design/loomcode/main/CHANGELOG.md";
      fetch(rawUrl, { cache: "no-cache" })
        .then(function (r) {
          return r.ok ? r.text() : null;
        })
        .then(function (md) {
          if (!md || md.indexOf("## [") === -1) return;
          var liveReleases = parseMarkdownChangelog(md);
          if (!liveReleases.length) return;
          // Only re-render when the remote log actually differs (zero flicker)
          if (JSON.stringify(liveReleases) !== JSON.stringify(clData.releases)) {
            clData.releases = liveReleases;
            updateStatsUI();
            if (activeTab === "releases") renderReleases();
          }
        })
        .catch(function () {
          /* silently keep current snapshot */
        });
    }

    fetch("/data/changelog.json")
      .then(function (res) {
        if (!res.ok) throw new Error("Failed to load changelog.json");
        return res.json();
      })
      .then(function (data) {
        clData = data;
        updateStatsUI();
        renderActiveView();
        silentRefreshRemote();
      })
      .catch(function () {
        // Fallback directly to live GitHub CHANGELOG.md if local JSON isn't available
        silentRefreshRemote();
      });
  }

  /* ---------- Silently keep homepage release pill current ---------- */
  var heroLatestVersion = document.getElementById("heroLatestVersion");
  if (heroLatestVersion) {
    fetch("https://raw.githubusercontent.com/toshalkumbhar8979-design/loomcode/main/CHANGELOG.md", {
      cache: "no-cache",
    })
      .then(function (r) {
        return r.ok ? r.text() : null;
      })
      .then(function (md) {
        if (!md) return;
        var m = md.match(/^##\s+\[(\d+\.\d+\.\d+[^\]]*)\]/m);
        if (m && m[1]) {
          var nextVer = "v" + m[1].trim();
          if (heroLatestVersion.textContent !== nextVer) {
            heroLatestVersion.textContent = nextVer;
          }
        }
      })
      .catch(function () {
        /* keep static version silently */
      });
  }

  /* ---------- Escaping helpers ---------- */
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInlineMd(str) {
    return escapeHtml(str)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }
})();
