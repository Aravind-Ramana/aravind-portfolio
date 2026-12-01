/* Shared header, footer, theme toggle and small UI helpers.
   Each page sets <body data-root="./"> (or "../" for pages in sub-folders)
   and data-page="<nav key>" to highlight the current tab. */

(function () {
  var SITE = {
    name: "Aravind Ramana",
    email: "ep23b003@smail.iitm.ac.in",
    cv: "assets/Aravind_Ramana_CV.pdf",
    scholar: "https://scholar.google.com/citations?user=kwrSVPEAAAAJ&hl=en",
    github: "https://github.com/Aravind-Ramana",
    linkedin: "https://www.linkedin.com/in/aravind-ramana-1423982a6/",
  };

  var NAV = [
    ["about", "index.html"],
    ["publications", "publications.html"],
    ["projects", "projects.html"],
    ["experience", "experience.html"],
    ["teaching", "teaching.html"],
    ["cv", SITE.cv],
  ];

  var body = document.body;
  var root = body.getAttribute("data-root") || "./";
  var page = body.getAttribute("data-page") || "";

  // ---- theme (set early so there is no flash) ----
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };
  var saved = store.get("theme");
  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));

  // ---- header ----
  var header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML =
    '<div class="container nav">' +
    '<a class="brand" href="' + root + 'index.html">Aravind <span>Ramana</span></a>' +
    '<div style="display:flex;align-items:center">' +
    '<ul class="nav-links">' +
    NAV.map(function (n) {
      var external = n[0] === "cv" ? ' target="_blank" rel="noopener"' : "";
      return '<li><a href="' + root + n[1] + '"' + external + (n[0] === page ? ' class="active"' : "") + ">" + n[0] + "</a></li>";
    }).join("") +
    "</ul>" +
    '<button class="theme-toggle" aria-label="Toggle dark mode" title="Toggle dark mode">◐</button>' +
    '<button class="menu-toggle" aria-label="Open menu">☰</button>' +
    "</div></div>";
  body.insertBefore(header, body.firstChild);

  header.querySelector(".theme-toggle").addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    store.set("theme", next);
  });
  header.querySelector(".menu-toggle").addEventListener("click", function () {
    header.querySelector(".nav-links").classList.toggle("open");
  });

  // ---- footer ----
  var footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML =
    '<div class="container">' +
    "<div>© " + new Date().getFullYear() + " " + SITE.name + " · To connect, email me at " +
    '<a href="mailto:' + SITE.email + '">' + SITE.email + "</a></div>" +
    '<div class="footer-links">' +
    '<a href="' + root + SITE.cv + '" target="_blank" rel="noopener">CV</a>' +
    '<a href="' + SITE.scholar + '" target="_blank" rel="noopener">Scholar</a>' +
    '<a href="' + SITE.github + '" target="_blank" rel="noopener">GitHub</a>' +
    '<a href="' + SITE.linkedin + '" target="_blank" rel="noopener">LinkedIn</a>' +
    "</div></div>";
  body.appendChild(footer);

  // ---- open external links in a new tab ----
  document.querySelectorAll('a[href^="http"]').forEach(function (a) {
    if (!a.target) { a.target = "_blank"; a.rel = "noopener"; }
  });

  // ---- images that have not been uploaded yet show a labelled placeholder ----
  function placeholder(img) {
    var box = document.createElement("div");
    box.className = img.hasAttribute("data-fallback-class") ? img.getAttribute("data-fallback-class") : "img-missing";
    box.textContent = img.getAttribute("data-fallback") || "Upload " + img.getAttribute("src");
    img.replaceWith(box);
  }
  document.querySelectorAll("img[data-fallback]").forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) placeholder(img);
    else img.addEventListener("error", function () { placeholder(img); });
  });

  window.SITE = SITE;
})();
