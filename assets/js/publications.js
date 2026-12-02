/* Publication list. Edit this array to add or update papers; both the home
   page ("selected") and the publications page render from it.
   Links left as "" are hidden. Paths starting without http are relative to the site root. */

var PUBLICATIONS = [
  {
    id: "narashiman2026geometry",
    selected: true,
    year: 2026,
    badge: "NeurIPS '26",
    topic: "Language Models",
    title: "The Geometry of Language Model Logits: Generic Structure and Learned Departures",
    authors: ["Swathi Shree Narashiman", "Aravind Ramana Venkatramanan", "Nambi Seshadri"],
    venue: "NeurIPS 2026 Workshop (PriGM)",
    date: "Oct 2026",
    abstract:
      "Autoregressive language models produce, at every prediction step, a vocabulary-sized logit vector whose structure determines the conditional next-token distribution. We empirically identify that the ordered vocabulary-head logits follow a remarkably consistent log-linear relation z<sub>(r)</sub> ≈ μ − α log r across prediction contexts, architectures, and scales, emerging progressively during pretraining. To our knowledge, this is the first systematic analysis of the logit geometry underlying the distributional assumptions used in prior decoding work such as Basu et al. (2021). While controlled order-statistic baselines spanning bounded, light-tailed, and heavier-tailed distributions can largely explain the observed log-linear geometry, they do not explain the systematic shift in the slope α: trained language models exhibit α ≈ 1.4–1.7, sitting well above the initialization baseline (α ≈ 0.2). Moreover, α correlates with predictive performance, suggesting that it captures learned structure beyond generic extreme-value effects.",
    links: {
      arxiv: "https://arxiv.org/abs/2610.18520",
      pdf: "https://arxiv.org/pdf/2610.18520",
      code: "",
      project: "projects/logit-geometry.html",
    },
    bibtex:
      "@article{narashiman2026geometry,\n  title   = {The Geometry of Language Model Logits: Generic Structure and Learned Departures},\n  author  = {Narashiman, Swathi Shree and Venkatramanan, Aravind Ramana and Seshadri, Nambi},\n  journal = {arXiv preprint arXiv:2610.18520},\n  year    = {2026}\n}",
  },
  {
    id: "almakdah2026der",
    selected: true,
    year: 2026,
    badge: "PES GM '26",
    topic: "Reinforcement Learning",
    title: "DER Allocation without Load Prediction via Reinforcement Learning",
    authors: ["Abed AlRahman Al Makdah", "Aravind Ramana", "Shaofeng Zou", "Oliver Kosut", "Lalitha Sankar"],
    venue: "IEEE Power & Energy Society General Meeting (PESGM 2026)",
    date: "Jul 2026",
    abstract:
      "A reinforcement-learning approach to allocating distributed energy resources (DERs) that does not require an explicit load-prediction model. The work builds on closed-form optimal policies obtained by combining Linear Quadratic Regulators with feature-based linear Markov decision processes, together with a sample-efficient least-squares value iteration algorithm with stability guarantees.",
    links: {
      // Add the IEEE Xplore / arXiv link once available.
      html: "",
      pdf: "",
      project: "projects/der-rl.html",
    },
    bibtex:
      "@inproceedings{almakdah2026der,\n  title     = {DER Allocation without Load Prediction via Reinforcement Learning},\n  author    = {Al Makdah, Abed AlRahman and Ramana, Aravind and Zou, Shaofeng and Kosut, Oliver and Sankar, Lalitha},\n  booktitle = {2026 IEEE Power \\& Energy Society General Meeting (PESGM)},\n  pages     = {1--5},\n  year      = {2026}\n}",
  },
  {
    id: "ramana2026zgt",
    selected: true,
    year: 2026,
    badge: "Manuscript",
    badgeAlt: true,
    topic: "Information Theory",
    title: "Zipfian Good-Turing Estimator",
    authors: ["Aravind Ramana V", "Andrew Thangaraj"],
    venue: "",
    note: "Research manuscript · IIT Madras",
    abstract:
      "Good-Turing smoothing is minimax optimal for estimating the total probability mass of each frequency class, but its standard uniform within-class allocation is inaccurate for heavy-tailed distributions. We propose the <strong>Zipfian Good-Turing (ZGT)</strong> estimator, which models each frequency class as a Zipfian head plus a uniform tail. To characterise this structure we introduce a population Zipf statistic Z(s), which vanishes if and only if the ordered class probabilities follow a Zipf law with exponent s. Using prevalence statistics and vocabulary size, ZGT estimates the ordered probability vector within a frequency class. On <em>A Tale of Two Cities</em>, WikiText-2 and synthetic distributions, ZGT reduces per-type mean squared error by 10–50× relative to uniform Good-Turing.",
    links: {
      pdf: "assets/papers/zipfian-good-turing-estimator.pdf",
      project: "projects/zipfian-good-turing.html",
    },
    bibtex:
      "@unpublished{ramana2026zgt,\n  title  = {Zipfian Good-Turing Estimator},\n  author = {Ramana V, Aravind and Thangaraj, Andrew},\n  note   = {Manuscript},\n  year   = {2026}\n}",
  },
  {
    id: "ramana2026velocity",
    selected: false,
    year: 2026,
    badge: "Zenodo",
    badgeAlt: true,
    topic: "Optimization",
    title: "Optimal Velocity-Profile Design for Solar-Car Endurance Racing",
    authors: ["Aravind Ramana", "Kevin Kinsey"],
    venue: "Zenodo technical report",
    date: "Feb 2026",
    abstract:
      "This work presents a modeling and optimization framework developed for the Agnirath solar race vehicle. The study formulates the vehicle’s energy dynamics by integrating solar irradiance modeling, battery state-of-charge evolution, aerodynamic drag, rolling resistance, and terrain elevation profiles into a unified system model. A constrained optimization framework is implemented to determine optimal velocity and energy allocation strategies under physical, environmental, and battery safety constraints. The simulator supports both deterministic and stochastic solar inputs, enabling robust strategy evaluation under uncertainty. The framework serves as a decision-support tool for race-day strategy optimization and provides a reproducible foundation for energy-aware control design in solar-electric transportation systems.",
    links: {
      html: "https://zenodo.org/records/18731353",
      doi: "https://doi.org/10.5281/zenodo.18731353",
      code: "https://github.com/Aravind-Ramana/race_completion",
      project: "projects/agnirath.html",
    },
    bibtex:
      "@misc{ramana2026velocity,\n  title     = {Optimal Velocity-Profile Design for Solar-Car Endurance Racing},\n  author    = {Ramana, Aravind and Kinsey, Kevin},\n  publisher = {Zenodo},\n  year      = {2026},\n  doi       = {10.5281/zenodo.18731353}\n}",
  },
];

/* Renders publications into every element with [data-publications].
   data-publications="selected" -> only selected papers, no year headings
   data-publications="all"      -> everything, grouped by year */
(function () {
  var root = document.body.getAttribute("data-root") || "./";
  var ME = /^Aravind Ramana/;

  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function href(u) { return /^https?:/.test(u) ? u : root + u; }

  function authors(list) {
    return list.map(function (a) { return ME.test(a) ? "<strong>" + a + "</strong>" : a; }).join(", ");
  }

  function item(p) {
    var L = p.links || {};
    var btn = [];
    btn.push('<button class="btn" data-toggle="abs">Abs</button>');
    if (L.arxiv) btn.push('<a class="btn" href="' + L.arxiv + '">arXiv</a>');
    if (L.html) btn.push('<a class="btn" href="' + L.html + '">HTML</a>');
    if (L.pdf) btn.push('<a class="btn" href="' + href(L.pdf) + '">PDF</a>');
    if (L.doi) btn.push('<a class="btn" href="' + L.doi + '">DOI</a>');
    if (L.code) btn.push('<a class="btn" href="' + L.code + '">Code</a>');
    if (p.bibtex) btn.push('<button class="btn" data-toggle="bib">Bib</button>');
    if (L.project) btn.push('<a class="btn" href="' + href(L.project) + '">Project page</a>');

    return (
      '<li class="pub">' +
      '<div><span class="badge' + (p.badgeAlt ? " alt" : "") + '">' + p.badge + "</span>" +
      '<span class="topic">' + p.topic + "</span></div>" +
      "<div>" +
      '<div class="title">' + p.title + "</div>" +
      '<div class="authors">' + authors(p.authors) + "</div>" +
      (p.venue ? '<div class="venue"><em>' + p.venue + "</em>" + (p.date ? ", " + p.date : "") + "</div>" : "") +
      (p.note ? '<div class="note">' + p.note + "</div>" : "") +
      '<div class="btns">' + btn.join("") + "</div>" +
      '<div class="reveal" data-panel="abs">' + p.abstract + "</div>" +
      (p.bibtex ? '<pre class="reveal" data-panel="bib">' + esc(p.bibtex) + "</pre>" : "") +
      "</div></li>"
    );
  }

  document.querySelectorAll("[data-publications]").forEach(function (el) {
    var mode = el.getAttribute("data-publications");
    var list = PUBLICATIONS.filter(function (p) { return mode === "all" || p.selected; });
    if (mode === "all") {
      var years = [];
      list.forEach(function (p) { if (years.indexOf(p.year) < 0) years.push(p.year); });
      years.sort(function (a, b) { return b - a; });
      el.innerHTML = years.map(function (y) {
        return '<h3 class="pub-year">' + y + '</h3><ol class="pubs">' +
          list.filter(function (p) { return p.year === y; }).map(item).join("") + "</ol>";
      }).join("");
    } else {
      el.innerHTML = '<ol class="pubs">' + list.map(item).join("") + "</ol>";
    }
  });

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-toggle]");
    if (!b) return;
    var pub = b.closest(".pub");
    var panel = pub.querySelector('[data-panel="' + b.getAttribute("data-toggle") + '"]');
    var open = panel.classList.toggle("open");
    b.classList.toggle("on", open);
  });
})();
