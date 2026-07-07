/* =========================================================================
   core.js — shared shell + behavior for every page.
   Responsibilities: build sidebar/topbar/footer, theme toggle, nav search,
   progress tracking (localStorage), code-copy buttons, small render helpers.
   Each page only ships its <main> content + a page script; core does the rest.
   ========================================================================= */
(function () {
  "use strict";

  // ---- Site map (single source of truth for navigation) ----
  var NAV = [
    { group: "Start here", items: [
      { href: "index.html",                page: "home",         icon: "\u{1F9ED}", label: "Overview & Roadmap" },
      { href: "algorithmic-thinking.html", page: "algo",         icon: "\u{1F9E0}", label: "Algorithmic Thinking" }
    ]},
    { group: "Coding", items: [
      { href: "dsa-patterns.html",         page: "patterns",     icon: "\u{1F9E9}", label: "DSA Pattern Library" },
      { href: "dynamic-programming.html",  page: "dp",           icon: "⚡",     label: "Dynamic Programming" }
    ]},
    { group: "Design & systems", items: [
      { href: "system-design.html",        page: "sysdesign",    icon: "\u{1F3D7}️", label: "System Design" },
      { href: "distributed-systems.html",  page: "distributed",  icon: "\u{1F310}", label: "Distributed Systems" },
      { href: "fundamentals.html",         page: "fundamentals", icon: "⚙️", label: "OS · Networking · DB" },
      { href: "kubernetes-cloud.html",     page: "k8s",          icon: "☸️", label: "Kubernetes & Cloud" }
    ]},
    { group: "Signal & interviews", items: [
      { href: "project.html",              page: "project",      icon: "\u{1F680}", label: "The Standout Project" },
      { href: "behavioral.html",           page: "behavioral",   icon: "\u{1F5E3}️", label: "Behavioral & Scope" },
      { href: "companies.html",            page: "companies",    icon: "\u{1F3E2}", label: "Company Playbooks" },
      { href: "resources.html",            page: "resources",    icon: "\u{1F4DA}", label: "Resource Hub" }
    ]}
  ];

  var THEME_KEY = "prepTheme";
  var PROGRESS_KEY = "prepProgress";

  // Path awareness: index.html lives at the site root; every topic page lives in
  // assets/html/. ROOT is the prefix from the current page back to the site root.
  var ROOT = /\/assets\/html\//i.test(location.pathname) ? "../../" : "";
  function pageHref(item) {
    return item.page === "home" ? (ROOT + "index.html") : (ROOT + "assets/html/" + item.href);
  }

  // ---- Theme ----
  function getTheme() {
    try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; }
  }
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
    document.querySelectorAll("[data-theme-label]").forEach(function (el) {
      el.textContent = t === "dark" ? "Dark" : "Light";
    });
    document.querySelectorAll("[data-theme-ico]").forEach(function (el) {
      el.textContent = t === "dark" ? "\u{1F319}" : "☀️";
    });
  }
  function toggleTheme() {
    var cur = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(cur === "dark" ? "light" : "dark");
  }

  // ---- Progress store ----
  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}"); } catch (e) { return {}; }
  }
  function saveProgress(p) {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(p)); } catch (e) {}
  }

  // ---- Build shell ----
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }

  function buildSidebar(active) {
    var groups = NAV.map(function (g) {
      var links = g.items.map(function (it) {
        var cur = it.page === active ? ' aria-current="page"' : "";
        return '<a class="nav-link" data-nav href="' + pageHref(it) + '"' + cur + '>' +
               '<span class="ni" aria-hidden="true">' + it.icon + "</span>" +
               '<span class="nav-text">' + esc(it.label) + "</span></a>";
      }).join("");
      return '<div class="nav-group"><div class="nav-group-label">' + esc(g.group) + "</div>" + links + "</div>";
    }).join("");

    return (
      '<a class="brand" href="' + ROOT + 'index.html">' +
        '<span class="brand-mark">L5</span>' +
        '<span class="brand-text"><b>MAANG Prep Wiki</b><span>L4 / L5 SWE roadmap</span></span>' +
      "</a>" +
      '<div class="side-search">' +
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>' +
        '<input type="search" id="navSearch" placeholder="Filter sections…" aria-label="Filter navigation">' +
      "</div>" +
      '<nav class="nav" aria-label="Site sections">' + groups + "</nav>" +
      '<div class="side-foot">' +
        '<div class="side-progress"><span id="progText">Progress</span>' +
          '<div class="bar"><i id="progBar"></i></div></div>' +
        '<button class="theme-toggle" id="themeToggle" type="button" aria-label="Toggle color theme">' +
          '<span>Theme: <span data-theme-label>Light</span></span><span data-theme-ico aria-hidden="true">☀️</span>' +
        "</button>" +
      "</div>"
    );
  }

  function buildFooter() {
    return '<div class="inner">' +
      '<div><a href="' + ROOT + 'index.html">Home</a><a href="' + ROOT + 'assets/html/resources.html">Resources</a>' +
      '<a href="https://neetcode.io/roadmap" target="_blank" rel="noopener">NeetCode</a>' +
      '<a href="https://www.hellointerview.com/" target="_blank" rel="noopener">Hello Interview</a></div>' +
      '<div>Built from your local research — study deliberately, review on a schedule, apply when the mocks say so.</div>' +
      "</div>";
  }

  function buildShell() {
    var active = document.body.getAttribute("data-page") || "";
    var main = document.getElementById("main");
    if (!main) return;

    var app = document.createElement("div");
    app.className = "app";

    var aside = document.createElement("aside");
    aside.className = "sidebar";
    aside.id = "sidebar";
    aside.innerHTML = buildSidebar(active);

    var content = document.createElement("div");
    content.className = "content";

    var topbar = document.createElement("div");
    topbar.className = "topbar";
    topbar.innerHTML =
      '<button class="icon-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>' +
      "</button>" +
      '<span class="brand-mini">MAANG Prep Wiki</span>' +
      '<button class="icon-btn" id="themeToggleM" aria-label="Toggle theme" style="margin-left:auto"><span data-theme-ico>☀️</span></button>';

    var backdrop = document.createElement("div");
    backdrop.className = "backdrop";
    backdrop.id = "backdrop";

    var footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = buildFooter();

    // assemble
    main.parentNode.insertBefore(app, main);
    app.appendChild(aside);
    app.appendChild(content);
    content.appendChild(topbar);
    content.appendChild(main);
    content.appendChild(footer);
    document.body.appendChild(backdrop);

    wireShell();
  }

  function wireShell() {
    var sidebar = document.getElementById("sidebar");
    var backdrop = document.getElementById("backdrop");
    var menuBtn = document.getElementById("menuBtn");

    function closeMenu() { sidebar.classList.remove("open"); backdrop.classList.remove("show"); if (menuBtn) menuBtn.setAttribute("aria-expanded", "false"); }
    function openMenu() { sidebar.classList.add("open"); backdrop.classList.add("show"); if (menuBtn) menuBtn.setAttribute("aria-expanded", "true"); }

    if (menuBtn) menuBtn.addEventListener("click", function () { sidebar.classList.contains("open") ? closeMenu() : openMenu(); });
    if (backdrop) backdrop.addEventListener("click", closeMenu);
    sidebar.querySelectorAll("[data-nav]").forEach(function (a) { a.addEventListener("click", closeMenu); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

    var tt = document.getElementById("themeToggle");
    var ttm = document.getElementById("themeToggleM");
    if (tt) tt.addEventListener("click", toggleTheme);
    if (ttm) ttm.addEventListener("click", toggleTheme);

    // nav search filters links
    var search = document.getElementById("navSearch");
    if (search) {
      search.addEventListener("input", function () {
        var q = search.value.trim().toLowerCase();
        sidebar.querySelectorAll(".nav-group").forEach(function (grp) {
          var any = false;
          grp.querySelectorAll(".nav-link").forEach(function (link) {
            var match = link.textContent.toLowerCase().indexOf(q) !== -1;
            link.style.display = match ? "" : "none";
            if (match) any = true;
          });
          grp.style.display = any ? "" : "none";
        });
      });
    }
  }

  // ---- Progress wiring ----
  function initProgress() {
    var boxes = Array.prototype.slice.call(document.querySelectorAll('.track-item input[type="checkbox"][data-key]'));
    var store = loadProgress();

    function refreshMeter() {
      var total = boxes.length;
      var done = boxes.filter(function (b) { return b.checked; }).length;
      var bar = document.getElementById("progBar");
      var txt = document.getElementById("progText");
      if (!bar || !txt) return;
      if (total === 0) {
        // count global completions instead
        var g = 0, s = loadProgress();
        for (var k in s) { if (s[k]) g++; }
        txt.textContent = g + " items checked off";
        bar.style.width = Math.min(100, g * 3) + "%";
      } else {
        var pct = total ? Math.round((done / total) * 100) : 0;
        txt.textContent = "This page: " + done + " / " + total + " done";
        bar.style.width = pct + "%";
      }
    }

    boxes.forEach(function (box) {
      var key = box.getAttribute("data-key");
      if (store[key]) { box.checked = true; box.closest(".track-item").classList.add("done"); }
      box.addEventListener("change", function () {
        var s = loadProgress();
        if (box.checked) { s[key] = true; box.closest(".track-item").classList.add("done"); }
        else { delete s[key]; box.closest(".track-item").classList.remove("done"); }
        saveProgress(s);
        refreshMeter();
      });
    });
    refreshMeter();
  }

  // ---- Code copy buttons ----
  function initCodeCopy() {
    document.querySelectorAll("pre").forEach(function (pre) {
      if (pre.parentNode.classList && pre.parentNode.classList.contains("codeblock")) return;
      var wrap = document.createElement("div");
      wrap.className = "codeblock";
      wrap.style.position = "relative";
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(pre);
      var btn = document.createElement("button");
      btn.className = "copy-btn icon-btn";
      btn.type = "button";
      btn.setAttribute("aria-label", "Copy code");
      btn.textContent = "Copy";
      btn.style.cssText = "position:absolute;top:8px;right:8px;width:auto;height:30px;padding:0 10px;font-size:.74rem;font-weight:700;opacity:.85;";
      btn.addEventListener("click", function () {
        var text = pre.innerText;
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = "Copied";
          setTimeout(function () { btn.textContent = "Copy"; }, 1400);
        });
      });
      wrap.appendChild(btn);
    });
  }

  // ---- Render helpers exposed for page scripts ----
  var H = {
    esc: esc,
    list: function (items, cls) {
      return '<ul class="' + (cls || "clean") + '">' + items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul>";
    },
    ol: function (items) {
      return '<ol class="clean">' + items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ol>";
    },
    tags: function (items, cls) {
      return items.map(function (i) { return '<span class="tag ' + (cls || "") + '">' + esc(i) + "</span>"; }).join("");
    },
    callout: function (kind, title, body) {
      var ico = { click: "\u{1F4A1}", stick: "\u{1F9F2}", proof: "✅", warn: "⚠️", tip: "\u{1F3AF}" }[kind] || "ℹ️";
      var b = Array.isArray(body) ? body.map(function (p) { return "<p>" + p + "</p>"; }).join("") : "<p>" + body + "</p>";
      return '<div class="callout ' + kind + '"><span class="ico" aria-hidden="true">' + ico + '</span><div class="c-body">' +
             (title ? "<strong>" + esc(title) + "</strong> " : "") + b + "</div></div>";
    },
    code: function (lines, caption) {
      var body = Array.isArray(lines) ? lines.join("\n") : lines;
      return "<pre><code>" + esc(body) + "</code></pre>" + (caption ? '<p class="code-caption">' + caption + "</p>" : "");
    },
    track: function (key, label) {
      return '<div class="track-item"><input type="checkbox" id="' + key + '" data-key="' + key + '"><label for="' + key + '">' + label + "</label></div>";
    },
    accordion: function (items) {
      return '<div class="acc">' + items.map(function (it) {
        return "<details><summary>" + esc(it.q) + "</summary><div class=\"acc-body\">" + it.a + "</div></details>";
      }).join("") + "</div>";
    }
  };

  // Prefetch a page the moment the user hovers a nav link / card, so the click
  // feels instant. Progressive enhancement; only fetches hovered links (cheap).
  function initPrefetch() {
    try {
      if (!(window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports("speculationrules"))) return;
      var s = document.createElement("script");
      s.type = "speculationrules";
      s.textContent = JSON.stringify({
        prefetch: [{ source: "document", where: { selector_matches: "a.nav-link, a.navcard" }, eagerness: "moderate" }]
      });
      document.body.appendChild(s);
    } catch (e) {}
  }

  // ---- Boot ----
  function boot() {
    applyTheme(getTheme() || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
    buildShell();
    if (typeof window.renderPage === "function") {
      try { window.renderPage(H); } catch (e) { console.error("renderPage error", e); }
    }
    initProgress();
    initCodeCopy();
    initPrefetch();
  }

  window.PREP = window.PREP || {};
  window.PREP.H = H;
  window.PREP.initProgress = initProgress;
  window.PREP.initCodeCopy = initCodeCopy;

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
