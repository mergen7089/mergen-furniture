(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // src/site/core.js
  function mgConfirmCall(num) {
    let box = document.querySelector(".mg-callbox");
    if (!box) {
      box = document.createElement("div");
      box.className = "mg-callbox";
      box.innerHTML = '<div role="dialog" aria-modal="true"><h4>\u062A\u0645\u0627\u0633 \u062A\u0644\u0641\u0646\u06CC</h4><p>\u0645\u06CC\u200C\u062E\u0648\u0627\u0647\u06CC\u062F \u0628\u0627 \u0634\u0645\u0627\u0631\u0647 <bdi></bdi> \u062A\u0645\u0627\u0633 \u0628\u06AF\u06CC\u0631\u06CC\u062F\u061F</p><div class="row"><button class="no" type="button">\u0627\u0646\u0635\u0631\u0627\u0641</button><button class="yes" type="button">\u0628\u0644\u0647\u060C \u062A\u0645\u0627\u0633 \u0628\u06AF\u06CC\u0631</button></div></div>';
      document.body.appendChild(box);
      box.addEventListener("click", (ev) => {
        if (ev.target === box || ev.target.classList.contains("no")) box.classList.remove("open");
      });
      document.addEventListener("keydown", (ev) => {
        if (ev.key === "Escape") box.classList.remove("open");
      });
      box.querySelector(".yes").addEventListener("click", () => {
        box.classList.remove("open");
        location.href = "tel:" + box.dataset.num;
      });
    }
    box.dataset.num = num;
    box.querySelector("bdi").textContent = num;
    requestAnimationFrame(() => box.classList.add("open"));
  }
  function start(page, name) {
    const run = () => {
      try {
        page();
      } catch (e) {
        console.error("MERGEN JS [" + name + "]:", e);
      }
    };
    document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", run) : run();
  }
  var init_core = __esm({
    "src/site/core.js"() {
      try {
        document.documentElement.classList.toggle("dark", localStorage.getItem("mergen-theme") !== "light");
      } catch (e) {
      }
      document.addEventListener("click", (e) => {
        const el = e.target.closest && e.target.closest("[data-href]");
        if (el) {
          e.preventDefault();
          if (el.hasAttribute("data-blank")) window.open(el.dataset.href, "_blank", "noopener");
          else location.href = el.dataset.href;
        }
        const call = e.target.closest && e.target.closest("[data-call]");
        if (call) {
          e.preventDefault();
          mgConfirmCall(call.dataset.call);
        }
        const p = e.target.closest && e.target.closest("a[data-prevent]");
        if (p) e.preventDefault();
      });
      document.addEventListener("submit", (e) => {
        if (e.target.matches("[data-prevent]")) e.preventDefault();
      });
    }
  });

  // src/site/pages/home.js
  function home_default() {
    try {
      let renderMega = function(key) {
        const d = megaData[key] || megaData.products;
        document.getElementById("megaKicker").innerHTML = d[0];
        document.getElementById("megaTitle").innerHTML = d[1];
        ["megaCol1", "megaCol2", "megaCol3", "megaCol4"].forEach((id, n) => {
          const col = document.getElementById(id).parentElement;
          if (!d[n + 2]) {
            col.style.display = "none";
            return;
          }
          col.style.display = "";
          document.getElementById(id + "Title").textContent = d[n + 2][0];
          document.getElementById(id).innerHTML = d[n + 2].slice(1).map((x) => `<a href="#${key === "bedroom" ? "layers" : key === "interior" ? "slider02" : "slider01"}">${x}</a>`).join("");
        });
      }, openMega = function(key) {
        clearTimeout(megaTimer);
        if (mega.classList.contains("open")) {
          if (megaKey === key) return;
          mega.classList.add("swapping");
          setTimeout(() => {
            renderMega(key);
            mega.classList.remove("swapping");
          }, 150);
        } else {
          renderMega(key);
          mega.classList.add("open");
          overlay.classList.add("open");
        }
        megaKey = key;
        setActive(key);
      }, closeMega = function() {
        clearTimeout(megaTimer);
        mega.classList.remove("open", "swapping");
        overlay.classList.remove("open");
        megaKey = null;
        setActive(null);
      }, openSide = function() {
        closeMega();
        side.classList.add("open");
        sideOv.classList.add("open");
        side.setAttribute("aria-hidden", "false");
        document.documentElement.style.overflow = "hidden";
      }, closeSide = function() {
        side.classList.remove("open");
        sideOv.classList.remove("open");
        side.setAttribute("aria-hidden", "true");
        document.documentElement.style.overflow = "";
      };
      const html = document.documentElement;
      const themeToggles = [
        document.getElementById("themeToggle"),
        document.getElementById("themeToggleSticky"),
        document.getElementById("themeToggleSide")
      ].filter(Boolean);
      themeToggles.forEach((btn) => btn.addEventListener("click", () => {
        html.classList.toggle("dark");
        try {
          localStorage.setItem("mergen-theme", html.classList.contains("dark") ? "dark" : "light");
        } catch (e) {
        }
      }));
      const sticky = document.getElementById("sticky");
      window.addEventListener("scroll", () => {
        sticky.classList.toggle("show", scrollY > 150);
        document.getElementById("backTop").classList.toggle("show", scrollY > 650);
      }, { passive: true });
      const mega = document.getElementById("megaMenu"), overlay = document.getElementById("megaOverlay"), megaButtons = [...document.querySelectorAll(".mega-nav")];
      const megaData = {
        products: [
          "MERGEN INTERIOR / COLLECTION",
          "\u0637\u0631\u0627\u062D\u06CC \u0628\u0631\u0627\u06CC<br>\u0632\u0646\u062F\u06AF\u06CC \u0645\u062A\u0641\u0627\u0648\u062A",
          ["\u0645\u0628\u0644\u0645\u0627\u0646", "\u0645\u0628\u0644 \u0631\u0627\u062D\u062A\u06CC", "\u0645\u0628\u0644 \u0645\u062F\u0631\u0646", "\u0635\u0646\u062F\u0644\u06CC", "\u0645\u06CC\u0632 \u062C\u0644\u0648 \u0645\u0628\u0644\u06CC"],
          ["\u0627\u062A\u0627\u0642 \u062E\u0648\u0627\u0628", "\u0633\u0631\u0648\u06CC\u0633 \u062E\u0648\u0627\u0628", "\u062A\u062E\u062A \u0648 \u062F\u0631\u0627\u0648\u0631", "\u06A9\u0645\u062F \u062F\u06CC\u0648\u0627\u0631\u06CC", "\u06A9\u0644\u0648\u0632\u062A \u0631\u0648\u0645"],
          ["\u062F\u06A9\u0648\u0631\u0627\u0633\u06CC\u0648\u0646", "\u06A9\u0627\u0628\u06CC\u0646\u062A", "TV Wall", "\u062F\u06A9\u0648\u0631 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647", "\u0637\u0631\u0627\u062D\u06CC \u062F\u0627\u062E\u0644\u06CC"]
        ],
        living: [
          "COLLECTION / 01",
          "Living<br>Collection",
          ["\u0645\u062C\u0645\u0648\u0639\u0647\u200C\u0647\u0627", "\u0645\u0628\u0644 \u0645\u062F\u0631\u0646", "\u0645\u0628\u0644 \u0645\u06CC\u0646\u06CC\u0645\u0627\u0644", "\u0645\u0628\u0644 \u0631\u0627\u062D\u062A\u06CC"],
          ["\u062A\u06A9\u0645\u06CC\u0644 \u0641\u0636\u0627", "\u0645\u06CC\u0632 \u062C\u0644\u0648 \u0645\u0628\u0644\u06CC", "\u06A9\u0646\u0633\u0648\u0644", "\u0645\u06CC\u0632 \u0639\u0633\u0644\u06CC"],
          ["\u062E\u062F\u0645\u0627\u062A", "\u0637\u0631\u0627\u062D\u06CC \u0633\u0641\u0627\u0631\u0634\u06CC", "\u0627\u062C\u0631\u0627\u06CC \u067E\u0631\u0648\u0698\u0647", "\u0645\u0634\u0627\u0648\u0631\u0647"]
        ],
        bedroom: [
          "COLLECTION / 02",
          "Bedroom<br>Collection",
          ["\u0645\u062D\u0635\u0648\u0644\u0627\u062A", "\u062A\u062E\u062A \u062E\u0648\u0627\u0628", "\u0633\u0631\u0648\u06CC\u0633 \u06A9\u0627\u0645\u0644", "\u0645\u06CC\u0632 \u0622\u0631\u0627\u06CC\u0634"],
          ["\u0641\u0636\u0627", "\u06A9\u0645\u062F \u062F\u06CC\u0648\u0627\u0631\u06CC", "\u06A9\u0644\u0648\u0632\u062A \u0631\u0648\u0645", "\u062F\u0631\u0627\u0648\u0631"],
          ["\u0633\u0641\u0627\u0631\u0634", "\u0637\u0631\u0627\u062D\u06CC \u0627\u062E\u062A\u0635\u0627\u0635\u06CC", "\u0645\u0634\u0627\u0648\u0631\u0647", "\u0627\u0646\u062F\u0627\u0632\u0647\u200C\u06AF\u06CC\u0631\u06CC"]
        ],
        tables: [
          "COLLECTION / 03",
          "Tables<br>& Chairs",
          ["\u0645\u06CC\u0632\u0647\u0627", "\u0645\u06CC\u0632 \u0646\u0627\u0647\u0627\u0631\u062E\u0648\u0631\u06CC", "\u0645\u06CC\u0632 \u0645\u062F\u06CC\u0631\u06CC\u062A", "\u0645\u06CC\u0632 \u06A9\u0627\u0645\u067E\u06CC\u0648\u062A\u0631"],
          ["\u0645\u06CC\u0632\u0647\u0627\u06CC \u06A9\u0648\u0686\u06A9", "\u062C\u0644\u0648 \u0645\u0628\u0644\u06CC", "\u0645\u06CC\u0632 \u0639\u0633\u0644\u06CC", "\u06A9\u0646\u0633\u0648\u0644"],
          ["\u0635\u0646\u062F\u0644\u06CC", "\u0635\u0646\u062F\u0644\u06CC \u0646\u0627\u0647\u0627\u0631\u062E\u0648\u0631\u06CC", "\u0635\u0646\u062F\u0644\u06CC \u0627\u062F\u0627\u0631\u06CC", "\u0635\u0646\u062F\u0644\u06CC \u0633\u0641\u0627\u0631\u0634\u06CC"]
        ],
        interior: [
          "INTERIOR DESIGN",
          "Architecture<br>of Living",
          ["\u0641\u0636\u0627\u06CC \u062F\u0627\u062E\u0644\u06CC", "\u06A9\u0627\u0628\u06CC\u0646\u062A", "TV Wall", "\u062F\u06A9\u0648\u0631 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647"],
          ["\u0686\u0648\u0628 \u0648 \u06A9\u0641", "\u062F\u0631\u0628 \u0686\u0648\u0628\u06CC", "\u067E\u0627\u0631\u06A9\u062A", "\u0642\u0631\u0646\u06CC\u0632 \u0648 \u0631\u0648\u06A9\u0648\u0628"],
          ["\u067E\u0631\u0648\u0698\u0647", "\u0637\u0631\u0627\u062D\u06CC \u062F\u0627\u062E\u0644\u06CC", "\u0627\u062C\u0631\u0627\u06CC \u06A9\u0627\u0645\u0644", "\u067E\u0631\u0648\u0698\u0647 \u062A\u062C\u0627\u0631\u06CC"]
        ]
      };
      let megaTimer = null, megaKey = null;
      const setActive = (k) => megaButtons.forEach((b) => b.classList.toggle("active", b.dataset.mega === k));
      const scheduleOpen = (key) => {
        clearTimeout(megaTimer);
        megaTimer = setTimeout(() => openMega(key), mega.classList.contains("open") ? 0 : 80);
      };
      const scheduleClose = () => {
        clearTimeout(megaTimer);
        megaTimer = setTimeout(closeMega, 200);
      };
      megaButtons.forEach((b) => {
        b.addEventListener("mouseenter", () => scheduleOpen(b.dataset.mega));
        b.addEventListener("mouseleave", scheduleClose);
        b.addEventListener("click", (e) => {
          e.stopPropagation();
          openMega(b.dataset.mega);
        });
      });
      mega.addEventListener("mouseenter", () => clearTimeout(megaTimer));
      mega.addEventListener("mouseleave", scheduleClose);
      overlay.addEventListener("click", closeMega);
      const side = document.getElementById("sideMenu"), sideOv = document.getElementById("sideOverlay");
      const toggleSide = () => side.classList.contains("open") ? closeSide() : openSide();
      document.getElementById("menuButton").addEventListener("click", toggleSide);
      document.getElementById("mobileToggle").addEventListener("click", toggleSide);
      document.getElementById("sideClose").addEventListener("click", closeSide);
      sideOv.addEventListener("click", closeSide);
      side.querySelectorAll("nav a, .side-cta").forEach((a) => a.addEventListener("click", closeSide));
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          closeMega();
          closeSide();
        }
      });
      const langBtns = [...document.querySelectorAll(".lang-toggle")];
      let lang = "fa";
      try {
        lang = localStorage.getItem("mergen-lang") || "fa";
      } catch (e) {
      }
      const applyLang = (l) => {
        html.dataset.lang = l;
        langBtns.forEach((b) => {
          const t = b.querySelector(".lang-label");
          if (t) t.textContent = l === "fa" ? "EN" : "FA";
          b.title = l === "fa" ? "English" : "\u0641\u0627\u0631\u0633\u06CC";
        });
      };
      applyLang(lang);
      langBtns.forEach((b) => b.addEventListener("click", () => {
        lang = lang === "fa" ? "en" : "fa";
        try {
          localStorage.setItem("mergen-lang", lang);
        } catch (e) {
        }
        ;
        applyLang(lang);
      }));
      document.getElementById("backTop").onclick = () => scrollTo({ top: 0, behavior: "smooth" });
      const links = [...document.querySelectorAll(".section-nav a")], targets = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
      }), { rootMargin: "-35% 0px -55%" });
      targets.forEach((x) => io.observe(x));
    } catch (e) {
      console.error("MERGEN JS [SECTION 01 HEADER \u2014 \u062F\u0627\u0631\u06A9\u200C\u0645\u0648\u062F\u060C \u0647\u062F\u0631 \u0627\u0633\u062A\u06CC\u06A9\u06CC\u060C \u0645\u06AF\u0627\u0645\u0646\u0648\u060C \u0646\u0627\u0648\u0628\u0631\u06CC \u0628\u062E\u0634\u200C\u0647\u0627\u060C \u0628\u0627\u0632\u06AF\u0634\u062A \u0628\u0647 \u0628\u0627\u0644\u0627]:", e);
    }
    try {
      (function() {
        const IDX = [
          { t: "\u0645\u0628\u0644\u0645\u0627\u0646", k: "sofa couch furniture \u0645\u0628\u0644 \u06A9\u0627\u0646\u0627\u067E\u0647 \u0631\u0627\u062D\u062A\u06CC", u: "#slider01", s: "SOFA" },
          { t: "\u0633\u0631\u0648\u06CC\u0633 \u062E\u0648\u0627\u0628", k: "bedroom bed \u062A\u062E\u062A \u06A9\u0645\u062F \u062F\u0631\u0627\u0648\u0631", u: "#layers", s: "BEDROOM" },
          { t: "\u0633\u0631\u0648\u06CC\u0633 \u0646\u0627\u0647\u0627\u0631\u062E\u0648\u0631\u06CC", k: "dining table \u0645\u06CC\u0632 \u0646\u0627\u0647\u0627\u0631\u062E\u0648\u0631\u06CC \u0635\u0646\u062F\u0644\u06CC", u: "#mergen-v3", s: "DINING" },
          { t: "\u0627\u0646\u0648\u0627\u0639 \u0645\u06CC\u0632", k: "tables desk \u0645\u06CC\u0632 \u0639\u0633\u0644\u06CC \u0645\u06CC\u0632 \u06A9\u0627\u0631 \u062C\u0644\u0648 \u0645\u0628\u0644\u06CC", u: "#slider02", s: "TABLES" },
          { t: "\u06A9\u0646\u0633\u0648\u0644 \u0648 \u0627\u0633\u062A\u0646\u062F", k: "console stand \u062C\u0627\u06A9\u0641\u0634\u06CC \u06A9\u0646\u0633\u0648\u0644", u: "#collection", s: "COLLECTION" },
          { t: "\u06A9\u0646\u0633\u0648\u0644\u200C\u0647\u0627\u06CC \u0645\u0631\u06AF\u0646", k: "console entryway \u06A9\u0646\u0633\u0648\u0644 \u0648\u0631\u0648\u062F\u06CC", u: "#console-slider", s: "CONSOLES" },
          { t: "\u0633\u0648\u0641\u0627\u0633\u067E\u06CC\u0633", k: "sofaspace sofa space \u0645\u0628\u0644\u0645\u0627\u0646 \u0648 \u0641\u0636\u0627", u: "#material-space", s: "SOFASPACE" },
          { t: "\u06A9\u062A\u0627\u0628\u062E\u0627\u0646\u0647 \u0645\u062A\u0631\u06CC\u0627\u0644", k: "material library \u0686\u0648\u0628 \u0631\u0646\u06AF \u067E\u0627\u0631\u0686\u0647 \u06A9\u0627\u0644\u06CC\u062A\u0647 \u0648\u06A9\u06CC\u0648\u0645", u: "#materialsOpen", s: "MATERIALS" },
          { t: "\u0627\u062A\u0627\u0642 \u06A9\u0648\u062F\u06A9", k: "baby kids \u0646\u0648\u0632\u0627\u062F \u06A9\u0648\u062F\u06A9", u: "baby-collection.html", s: "BABY" },
          { t: "\u0633\u0648\u0627\u0644\u0627\u062A \u0645\u062A\u062F\u0627\u0648\u0644", k: "faq \u067E\u0631\u0633\u0634 \u0633\u0648\u0627\u0644", u: "#faq", s: "FAQ" },
          { t: "\u062A\u0645\u0627\u0633 \u0628\u0627 \u0645\u0627", k: "contact \u062A\u0644\u0641\u0646 \u0634\u0645\u0627\u0631\u0647 \u0627\u0631\u062A\u0628\u0627\u0637", u: "#contact", s: "CONTACT" },
          { t: "\u062F\u0631\u0628\u0627\u0631\u0647 \u0645\u0627", k: "about brand story \u0628\u0631\u0646\u062F", u: "footer-links.html#about", s: "ABOUT" },
          { t: "\u0634\u0631\u0627\u06CC\u0637 \u0627\u0633\u062A\u0641\u0627\u062F\u0647", k: "terms \u0642\u0648\u0627\u0646\u06CC\u0646", u: "footer-links.html#terms", s: "TERMS" },
          { t: "\u0645\u0631\u062C\u0648\u0639\u06CC", k: "returns \u0628\u0627\u0632\u06AF\u0634\u062A \u06A9\u0627\u0644\u0627", u: "footer-links.html#returns", s: "RETURNS" },
          { t: "\u0627\u0631\u0633\u0627\u0644 \u0648 \u062A\u062D\u0648\u06CC\u0644", k: "shipping delivery \u062D\u0645\u0644", u: "footer-links.html#shipping", s: "SHIPPING" },
          { t: "\u062D\u0631\u06CC\u0645 \u062E\u0635\u0648\u0635\u06CC", k: "privacy", u: "footer-links.html#privacy", s: "PRIVACY" },
          { t: "\u0631\u0647\u06AF\u06CC\u0631\u06CC \u0633\u0641\u0627\u0631\u0634", k: "order tracking \u067E\u06CC\u06AF\u06CC\u0631\u06CC", u: "footer-links.html#ordertracking", s: "TRACKING" },
          { t: "\u0639\u0644\u0627\u0642\u0647\u200C\u0645\u0646\u062F\u06CC\u200C\u0647\u0627", k: "wishlist favorites", u: "wishlist.html", s: "WISHLIST" },
          { t: "\u0633\u0628\u062F \u062E\u0631\u06CC\u062F", k: "cart basket", u: "cart.html", s: "CART" },
          { t: "\u0645\u0642\u0627\u06CC\u0633\u0647 \u0645\u062D\u0635\u0648\u0644\u0627\u062A", k: "compare", u: "compare.html", s: "COMPARE" },
          { t: "\u0648\u0631\u0648\u062F / \u062B\u0628\u062A\u200C\u0646\u0627\u0645", k: "login register \u062D\u0633\u0627\u0628", u: "login.html", s: "ACCOUNT" }
        ].filter((x) => !x.u.startsWith("#") || document.querySelector(x.u));
        const norm = (s) => (s || "").toLowerCase().replace(/ي/g, "\u06CC").replace(/ك/g, "\u06A9").replace(/[\u200c\s]+/g, " ").trim();
        const ITEMS = [
          {
            id: "sofa",
            s: "SOFA",
            u: "#slider01",
            k: "sofa couch furniture \u0645\u0628\u0644 \u0645\u0628\u0644\u0645\u0627\u0646 \u06A9\u0627\u0646\u0627\u067E\u0647 \u0631\u0627\u062D\u062A\u06CC",
            oy: -24,
            c: [100, 200],
            hit: [14, 140, 172, 112],
            lx: 100,
            d: '<g transform="translate(20,150)"><rect x="14" y="8" width="132" height="46" rx="10"/><rect x="0" y="48" width="160" height="34" rx="8"/><rect x="-10" y="26" width="22" height="56" rx="9"/><rect x="148" y="26" width="22" height="56" rx="9"/><path d="M10 82v14M150 82v14M14 30h132" stroke-opacity=".5"/></g>'
          },
          {
            id: "table",
            s: "TABLES",
            u: "#slider02",
            k: "tables table desk \u0645\u06CC\u0632 \u0639\u0633\u0644\u06CC \u0645\u06CC\u0632 \u06A9\u0627\u0631 \u0627\u0646\u0648\u0627\u0639",
            oy: -24,
            c: [226, 220],
            hit: [198, 180, 56, 72],
            lx: 226,
            d: '<g transform="translate(208,0)"><ellipse cx="18" cy="192" rx="26" ry="7"/><path d="M18 199v49M4 248h28"/></g>'
          },
          {
            id: "console",
            s: "CONSOLE",
            u: "#console-slider",
            k: "console stand entryway \u06A9\u0646\u0633\u0648\u0644 \u062C\u0627\u06A9\u0641\u0634\u06CC \u0627\u0633\u062A\u0646\u062F \u0648\u0631\u0648\u062F\u06CC",
            oy: -24,
            c: [302, 208],
            hit: [244, 160, 116, 92],
            lx: 302,
            d: '<g transform="translate(250,168)"><rect x="0" y="0" width="104" height="9" rx="2"/><rect x="6" y="9" width="92" height="44" rx="3"/><path d="M6 31h92M52 9v44"/><path d="M42 20h6M56 20h6M42 42h6M56 42h6"/><path d="M12 53v27M92 53v27"/></g>'
          },
          {
            id: "dining",
            s: "DINING",
            u: "#mergen-v3",
            k: "dining table chair \u0646\u0627\u0647\u0627\u0631\u062E\u0648\u0631\u06CC \u0645\u06CC\u0632 \u0646\u0627\u0647\u0627\u0631\u062E\u0648\u0631\u06CC \u0635\u0646\u062F\u0644\u06CC",
            oy: -24,
            c: [430, 218],
            hit: [354, 170, 160, 82],
            lx: 430,
            d: '<g transform="translate(380,188)"><rect x="0" y="0" width="100" height="8" rx="2"/><path d="M10 8v52M90 8v52"/><path d="M-20 14v46M-20 40h20M0 40v20"/><path d="M120 14v46M120 40h-20M100 40v20"/></g>'
          },
          {
            id: "crib",
            s: "KIDS",
            u: "baby-collection.html",
            k: "baby crib kids \u0646\u0648\u0632\u0627\u062F \u06A9\u0648\u062F\u06A9 \u0627\u062A\u0627\u0642 \u06A9\u0648\u062F\u06A9 \u062A\u062E\u062A \u06A9\u0648\u062F\u06A9",
            oy: 166,
            c: [74, 205],
            hit: [14, 150, 120, 100],
            lx: 74,
            d: '<g transform="translate(24,168)"><path d="M0 12h100M0 -14v94M100 -14v94M14 12v50M30 12v50M46 12v50M62 12v50M78 12v50M94 12v50M0 62h100"/></g>'
          },
          {
            id: "bed",
            s: "BEDROOM",
            u: "#layers",
            k: "bed bedroom \u0633\u0631\u0648\u06CC\u0633 \u062E\u0648\u0627\u0628 \u062A\u062E\u062A \u062E\u0648\u0627\u0628",
            oy: 166,
            c: [215, 200],
            hit: [142, 148, 148, 104],
            lx: 215,
            d: '<g transform="translate(150,150)"><rect x="0" y="0" width="130" height="44" rx="6"/><rect x="-6" y="44" width="142" height="30" rx="6"/><rect x="14" y="24" width="40" height="16" rx="6"/><rect x="76" y="24" width="40" height="16" rx="6"/><path d="M0 74v24M130 74v24"/></g>'
          },
          {
            id: "wardrobe",
            s: "WARDROBE",
            u: "#layers",
            k: "wardrobe closet cabinet \u06A9\u0645\u062F \u06A9\u0645\u062F \u0644\u0628\u0627\u0633 \u062F\u0631\u0627\u0648\u0631",
            oy: 166,
            c: [344, 190],
            hit: [298, 114, 92, 140],
            lx: 344,
            d: '<g transform="translate(306,120)"><rect x="0" y="0" width="76" height="120" rx="3"/><path d="M38 0v120M30 56v10M46 56v10M6 120v8M70 120v8"/></g>'
          },
          {
            id: "desk",
            s: "DESK",
            u: "#slider02",
            k: "desk office work table \u0645\u06CC\u0632 \u06A9\u0627\u0631 \u0645\u06CC\u0632 \u062A\u062D\u0631\u06CC\u0631",
            oy: 166,
            c: [450, 216],
            hit: [372, 170, 134, 82],
            lx: 450,
            d: '<g transform="translate(398,184)"><rect x="0" y="0" width="104" height="8" rx="2"/><rect x="64" y="8" width="38" height="46" rx="2"/><path d="M64 28h38M8 8v56M-24 20v44M-24 44h18M-6 44v20"/></g>'
          }
        ];
        ITEMS.forEach((i) => {
          i.c = [i.c[0], i.c[1] + i.oy];
          i.hit = [i.hit[0], i.hit[1] + i.oy, i.hit[2], i.hit[3]];
        });
        const DECO = '<g transform="translate(0,-24)"><rect x="46" y="38" width="46" height="62" rx="2"/><rect x="104" y="50" width="36" height="46" rx="2"/></g><path d="M0 224H520M0 414H520"/>';
        const items = () => ITEMS.map((i) => `<g class="item" data-id="${i.id}" transform="translate(0,${i.oy})">${i.d}<text class="lbl" x="${i.lx}" y="268">${i.s}</text></g>`).join("");
        const box = document.createElement("div");
        box.className = "mg-search";
        box.setAttribute("aria-hidden", "true");
        box.innerHTML = `<div class="mgs-scrim"></div><aside class="mgs-panel" role="dialog" aria-label="\u062C\u0633\u062A\u062C\u0648">
    <button class="mgs-close" type="button" aria-label="\u0628\u0633\u062A\u0646">\xD7</button>
    <div class="mgs-top"><span class="mgs-kicker">MERGEN / SEARCH</span>
      <label class="mgs-field"><i class="fa-solid fa-magnifying-glass"></i><input type="search" placeholder="\u062F\u0646\u0628\u0627\u0644 \u0686\u06CC \u0645\u06CC\u200C\u06AF\u0631\u062F\u06CC\u061F" autocomplete="off"><kbd>ESC</kbd></label>
      <div class="mgs-chips">${["\u0645\u0628\u0644\u0645\u0627\u0646", "\u0633\u0631\u0648\u06CC\u0633 \u062E\u0648\u0627\u0628", "\u0645\u06CC\u0632", "\u06A9\u0646\u0633\u0648\u0644", "\u0645\u062A\u0631\u06CC\u0627\u0644"].map((c) => `<button type="button">${c}</button>`).join("")}</div>
      <ul class="mgs-results"></ul></div>
    <div class="mgs-play"><p class="mgs-hint">\u0646\u0648\u0631 \u0631\u0627 \u062D\u0631\u06A9\u062A \u0628\u062F\u0647 \u062A\u0627 \u0634\u0648\u0631\u0648\u0645 \u0631\u0627 \u06A9\u0634\u0641 \u06A9\u0646\u06CC</p>
      <svg viewBox="0 0 520 450" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <radialGradient id="mgsBeam"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
          <mask id="mgsMask" maskUnits="userSpaceOnUse" x="0" y="0" width="520" height="450"><rect width="520" height="450" fill="#000"/><circle class="beam" cx="260" cy="215" r="105" fill="url(#mgsBeam)"/></mask>
        </defs>
        <g class="scene dim">${DECO}${items()}</g>
        <g mask="url(#mgsMask)"><g class="scene lit">${DECO}${items()}</g></g>
        <g class="hits">${ITEMS.map((i) => `<rect data-id="${i.id}" x="${i.hit[0]}" y="${i.hit[1]}" width="${i.hit[2]}" height="${i.hit[3]}"/>`).join("")}</g>
      </svg></div></aside>`;
        document.body.appendChild(box);
        const input = box.querySelector("input"), list = box.querySelector(".mgs-results"), play = box.querySelector(".mgs-play"), svg = play.querySelector("svg"), beam = svg.querySelector(".beam");
        const litItems = [...svg.querySelectorAll(".lit .item")], dimItems = [...svg.querySelectorAll(".dim .item")];
        const byId = (id) => ITEMS.find((i) => i.id === id);
        function go(u) {
          close();
          if (u.startsWith("#")) setTimeout(() => {
            const el = document.querySelector(u);
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 350);
          else location.href = u;
        }
        let qHit = null;
        function search() {
          const q = norm(input.value).split(" ").filter(Boolean);
          litItems.forEach((g) => g.classList.remove("hit"));
          qHit = null;
          if (!q.length) {
            list.innerHTML = "";
            return;
          }
          const res = IDX.filter((x) => {
            const h = norm(x.t + " " + x.k + " " + x.s);
            return q.every((w) => h.includes(w));
          }).slice(0, 6);
          list.innerHTML = res.length ? res.map((x) => `<li><a href="${x.u}" data-u="${x.u}">${x.t}<small>${x.s}</small></a></li>`).join("") : '<li class="empty">\u0646\u062A\u06CC\u062C\u0647\u200C\u0627\u06CC \u067E\u06CC\u062F\u0627 \u0646\u0634\u062F\u061B \u0634\u0648\u0631\u0648\u0645 \u0631\u0627 \u0628\u06AF\u0631\u062F\u060C \u0634\u0627\u06CC\u062F \u0686\u06CC\u0632\u06CC \u067E\u06CC\u062F\u0627 \u06A9\u0646\u06CC.</li>';
          ITEMS.forEach((it, n) => {
            if (q.every((w) => norm(it.k).includes(w))) {
              litItems[n].classList.add("hit");
              qHit = qHit || it.c;
            }
          });
          if (qHit) {
            tx = qHit[0];
            ty = qHit[1];
            tr = 120;
            idle = performance.now();
          }
        }
        list.addEventListener("click", (e) => {
          const a = e.target.closest("a[data-u]");
          if (a) {
            e.preventDefault();
            go(a.dataset.u);
          }
        });
        box.querySelectorAll(".mgs-chips button").forEach((b) => b.addEventListener("click", () => {
          input.value = b.textContent;
          search();
          input.focus();
        }));
        input.addEventListener("input", search);
        input.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            const a = list.querySelector("a");
            if (a) a.click();
          }
        });
        let bx = 260, by = 215, br = 105, tx = 260, ty = 215, tr = 105, hot = null, idle = 0, raf = 0;
        const reduce = matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
        function loop(t) {
          if (!hot && !qHit && !reduce && t - idle > 2200) {
            tx = 260 + 190 * Math.sin(t / 2800);
            ty = 215 + 150 * Math.sin(t / 3400);
            tr = 105;
          }
          bx += (tx - bx) * 0.07;
          by += (ty - by) * 0.07;
          br += (tr - br) * 0.06;
          beam.setAttribute("cx", bx);
          beam.setAttribute("cy", by);
          beam.setAttribute("r", br);
          ITEMS.forEach((it, n) => {
            const near = Math.hypot(bx - it.c[0], by - it.c[1]) < br * 0.8;
            litItems[n].classList.toggle("near", near);
          });
          raf = requestAnimationFrame(loop);
        }
        const pt = (e) => {
          const p = svg.createSVGPoint();
          p.x = e.clientX;
          p.y = e.clientY;
          const m = svg.getScreenCTM();
          return m ? p.matrixTransform(m.inverse()) : { x: 260, y: 215 };
        };
        svg.addEventListener("pointermove", (e) => {
          if (hot) return;
          const p = pt(e);
          tx = p.x;
          ty = p.y;
          tr = 105;
          idle = performance.now();
        });
        svg.addEventListener("pointerover", (e) => {
          const id = e.target.dataset && e.target.dataset.id;
          if (id) {
            hot = byId(id);
            tx = hot.c[0];
            ty = hot.c[1];
            tr = 125;
            litItems.forEach((g, n) => g.classList.toggle("hit", ITEMS[n] === hot));
          }
        });
        svg.addEventListener("pointerout", (e) => {
          if (e.target.dataset && e.target.dataset.id) {
            hot = null;
            search();
          }
        });
        svg.addEventListener("click", (e) => {
          const id = e.target.dataset && e.target.dataset.id;
          if (id) go(byId(id).u);
        });
        function open() {
          box.classList.add("open");
          box.setAttribute("aria-hidden", "false");
          document.documentElement.style.overflow = "hidden";
          idle = performance.now();
          if (!raf) raf = requestAnimationFrame(loop);
          setTimeout(() => input.focus(), 420);
        }
        function close() {
          box.classList.remove("open");
          box.setAttribute("aria-hidden", "true");
          document.documentElement.style.overflow = "";
          setTimeout(() => {
            if (!box.classList.contains("open")) {
              cancelAnimationFrame(raf);
              raf = 0;
            }
          }, 900);
        }
        document.addEventListener("click", (e) => {
          if (e.target.closest("[data-search]")) {
            e.preventDefault();
            open();
          }
        });
        box.querySelector(".mgs-scrim").addEventListener("click", close);
        box.querySelector(".mgs-close").addEventListener("click", close);
        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape" && box.classList.contains("open")) close();
        });
      })();
    } catch (e) {
      console.error("MERGEN JS [SECTION 01 HEADER \u2014 SEARCH]:", e);
    }
    try {
      $(function() {
        const $hero = $(".mergen-hero"), slides = $(".mergen-slide").toArray(), $title = $(".hero-title"), $kicker = $(".hero-kicker"), $desc = $(".hero-desc"), $current = $("#slide-current"), $progress = $("#progress"), $thumbs = $("#thumbs"), duration = 7e3;
        $("#slide-total").text(String(slides.length).padStart(2, "0"));
        slides.forEach((s, i) => {
          const bg = s.querySelector(".slide-bg").style.backgroundImage.slice(5, -2);
          $thumbs.append(`<button class="hero-thumb ${i === 0 ? "active" : ""}" data-index="${i}"><img src="${bg}" alt=""><div class="text-center"><div class="hero-thumb-num">0${i + 1}</div><div class="hero-thumb-title">${s.dataset.title}</div><div class="hero-thumb-desc">${s.dataset.desc}</div></div></button>`);
        });
        function ui(i) {
          const s = slides[i];
          $current.text(String(i + 1).padStart(2, "0"));
          $progress.css({ transition: "none", width: "0%" });
          requestAnimationFrame(() => requestAnimationFrame(() => {
            $progress.css({ transition: `width ${duration}ms linear`, width: "100%" });
          }));
          $(".hero-thumb").removeClass("active").eq(i).addClass("active");
        }
        $hero.owlCarousel({ rtl: true, items: 1, loop: true, dots: false, nav: false, autoplay: true, autoplayTimeout: duration, smartSpeed: 1100, mouseDrag: true, touchDrag: true, animateOut: "fadeOut", animateIn: "fadeIn" });
        $hero.on("changed.owl.carousel", (e) => ui(e.relatedTarget.relative(e.item.index)));
        $("#mergen-hero-slider .hero-nav-arrow.prev").on("click", () => $hero.trigger("prev.owl.carousel"));
        $("#mergen-hero-slider .hero-nav-arrow.next").on("click", () => $hero.trigger("next.owl.carousel"));
        $thumbs.on("click", ".hero-thumb", function() {
          $hero.trigger("to.owl.carousel", [$(this).data("index"), 900, true]);
        });
        ui(0);
      });
    } catch (e) {
      console.error("MERGEN JS [SECTION 01 HERO \u2014 \u0627\u0633\u0644\u0627\u06CC\u062F\u0631 \u0627\u0635\u0644\u06CC]:", e);
    }
    try {
      const phil = document.querySelector(".mg-philosophy");
      if (phil) {
        const io = new IntersectionObserver(
          (es) => es.forEach((e) => phil.classList.toggle("is-active", e.isIntersecting)),
          { threshold: 0.28 }
        );
        io.observe(phil);
      }
    } catch (e) {
      console.error("MERGEN JS [SECTION 02 PHILOSOPHY]:", e);
    }
    try {
      let updateLayers = function() {
        const vh = innerHeight;
        layers.forEach((s, i) => {
          const next = layers[i + 1];
          const r = s.getBoundingClientRect();
          let p = next ? Math.max(0, Math.min(1, (vh - next.getBoundingClientRect().top) / vh)) : 0;
          let outgoing = p > 0 && p < 1;
          s.style.transform = `scale(${1 - p * 0.055})`;
          s.style.opacity = 1 - p * 0.88;
          s.style.filter = `blur(${p * 2.8}px)`;
          s.classList.toggle("outgoing", outgoing);
          s.classList.toggle("is-current", p < 0.05);
          const bg = s.querySelector(".layer-bg");
          if (bg) bg.style.transform = `scale(${1.04 + p * 0.08}) translateY(${-p * 2}%)`;
        });
      };
      const layers = [...document.querySelectorAll("[data-layer]")];
      addEventListener("scroll", updateLayers, { passive: true });
      addEventListener("resize", updateLayers);
      updateLayers();
      {
        const layers2 = document.querySelectorAll("#layers .layer-section");
        if (layers2.length) {
          const updateLayers2 = () => {
            const center = innerHeight * 0.5;
            layers2.forEach((el) => {
              const r = el.getBoundingClientRect();
              const active = r.top <= center && r.bottom >= center;
              el.classList.toggle("is-active", active);
            });
          };
          addEventListener("scroll", updateLayers2, { passive: true });
          addEventListener("resize", updateLayers2);
          updateLayers2();
        }
      }
    } catch (e) {
      console.error("MERGEN JS [SECTION 03 LAYERED SCROLL]:", e);
    }
    try {
      $(function() {
        $("#furnitureCarousel").owlCarousel({ rtl: true, loop: true, center: true, margin: 20, nav: true, dots: false, autoplay: true, autoplayTimeout: 3e3, autoplayHoverPause: true, smartSpeed: 700, responsive: { 0: { items: 1 }, 600: { items: 2 }, 900: { items: 3 } } });
      });
    } catch (e) {
      console.error("MERGEN JS [SECTION 04 SLIDER 01 \u2014 \u06A9\u0627\u0631\u0648\u0633\u0644 \u0645\u0628\u0644\u0645\u0627\u0646]:", e);
    }
    try {
      (() => {
        const section = document.getElementById("horizontal-layered");
        if (!section) return;
        const sticky = section.querySelector(".mg-hlayer-sticky");
        const track = section.querySelector(".mg-hlayer-track");
        const cards = [...section.querySelectorAll(".mg-hlayer-track > .mg-hlayer")];
        const progress = section.querySelector(".mg-hlayer-progress i");
        if (!sticky || !track || !cards.length) return;
        const mobile = window.matchMedia("(max-width: 700px)");
        let travel = 0, raf = 0;
        function layout() {
          if (mobile.matches) {
            section.style.height = "";
            track.style.transform = "";
            if (progress) progress.style.width = "100%";
            return;
          }
          const cs = getComputedStyle(track);
          const gap = parseFloat(cs.columnGap) || 24;
          const pad = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
          const total = cards.reduce((s, c) => s + c.offsetWidth, 0) + gap * (cards.length - 1) + pad;
          travel = Math.max(0, total - window.innerWidth);
          section.style.height = window.innerHeight + travel + "px";
          update();
        }
        function update() {
          if (mobile.matches) return;
          const range = Math.max(section.offsetHeight - window.innerHeight, 1);
          const passed = Math.max(0, Math.min(range, -section.getBoundingClientRect().top));
          const ratio = passed / range;
          track.style.transform = "translate3d(" + travel * ratio + "px,0,0)";
          if (progress) progress.style.width = ratio * 100 + "%";
        }
        window.addEventListener("scroll", () => {
          if (!raf) raf = requestAnimationFrame(() => {
            raf = 0;
            update();
          });
        }, { passive: true });
        window.addEventListener("resize", layout);
        window.addEventListener("load", layout);
        layout();
      })();
    } catch (e) {
      console.error("MERGEN JS [SECTION 05 HORIZONTAL LAYERED]:", e);
    }
    try {
      (() => {
        const scene = document.querySelector("#slider02 .ms-scene");
        if (!scene) return;
        const row1Items = [
          { title: "\u0633\u0631\u0648\u06CC\u0633 \u0645\u062F\u0644 \u0627\u0648\u0644", desc: "\u0637\u0631\u0627\u062D\u06CC \u0645\u06CC\u0646\u06CC\u0645\u0627\u0644 \u0628\u0627 \u062F\u0631\u0628\u200C\u0647\u0627\u06CC \u0628\u062F\u0648\u0646 \u062F\u0633\u062A\u06AF\u06CC\u0631\u0647", img: "./img/bed1.jpg" },
          { title: "\u0633\u0631\u0648\u06CC\u0633 \u0645\u062F\u0644 \u062F\u0648\u0645", desc: "\u062A\u0631\u06A9\u06CC\u0628 \u0686\u0648\u0628 \u0648 \u0646\u0648\u0631 \u0645\u062E\u0641\u06CC \u067E\u0634\u062A \u067E\u0646\u0644", img: "./img/bed2.jpg" },
          { title: "\u0633\u0631\u0648\u06CC\u0633 \u0645\u062F\u0644 \u0633\u0648\u0645", desc: "\u0642\u0641\u0633\u0647\u200C\u0628\u0646\u062F\u06CC \u0628\u0627\u0632 \u0628\u0627 \u0646\u0648\u0631\u067E\u0631\u062F\u0627\u0632\u06CC \u0646\u0642\u0637\u0647\u200C\u0627\u06CC", img: "./img/bed3.jpg" },
          { title: "\u0633\u0631\u0648\u06CC\u0633 \u0645\u062F\u0644 \u0686\u0647\u0627\u0631\u0645", desc: "\u062F\u0631\u0628\u200C\u0647\u0627\u06CC \u0628\u0631\u0627\u0642 \u0628\u0627 \u0647\u0646\u062F\u0644 \u0645\u062E\u0641\u06CC", img: "./img/bed4.jpg" },
          { title: "\u0633\u0631\u0648\u06CC\u0633 \u0645\u062F\u0644 \u067E\u0646\u062C\u0645", desc: "\u0631\u0646\u06AF\u200C\u0628\u0646\u062F\u06CC \u062E\u0646\u062B\u06CC \u0648 \u062E\u0637\u0648\u0637 \u0633\u0627\u062F\u0647", img: "./img/bed5.jpg" },
          { title: "\u0633\u0631\u0648\u06CC\u0633 \u0645\u062F\u0644 \u0634\u0634\u0645", desc: "\u062C\u062F\u0627\u06A9\u0646\u0646\u062F\u0647 \u0641\u0636\u0627 \u0628\u0627 \u0637\u0631\u062D \u0647\u0646\u062F\u0633\u06CC", img: "./img/bed6.jpg" },
          { title: "\u0633\u0631\u0648\u06CC\u0633 \u0645\u062F\u0644 \u0647\u0641\u062A\u0645", desc: "\u062A\u0631\u06A9\u06CC\u0628 \u0633\u0646\u06AF \u0648 \u0641\u0644\u0632 \u062F\u0631 \u0637\u0631\u0627\u062D\u06CC \u0646\u0634\u06CC\u0645\u0646", img: "./img/bed7.jpg" },
          { title: "\u0633\u0631\u0648\u06CC\u0633 \u0645\u062F\u0644 \u0647\u0634\u062A\u0645", desc: "\u0646\u0648\u0631\u067E\u0631\u062F\u0627\u0632\u06CC \u063A\u06CC\u0631\u0645\u0633\u062A\u0642\u06CC\u0645 \u062F\u0648\u0631 \u0633\u0642\u0641", img: "./img/bed8.jpg" }
        ];
        const row2Items = [
          { title: "\u0633\u0631\u0648\u06CC\u0633 \u0645\u062F\u0644 \u0646\u0647\u0645", desc: "\u0637\u0631\u0627\u062D\u06CC \u0628\u0627 \u0642\u0627\u0628\u200C\u0647\u0627\u06CC \u0628\u0631\u062C\u0633\u062A\u0647 \u0648 \u0631\u0646\u06AF \u06AF\u0631\u0645", img: "./img/bed9.jpg" },
          { title: "\u0633\u0631\u0648\u06CC\u0633 \u0645\u062F\u0644 \u062F\u0647\u0645", desc: "\u0628\u0627\u0641\u062A \u0633\u0646\u06AF \u0637\u0628\u06CC\u0639\u06CC \u062F\u0631 \u062F\u06CC\u0648\u0627\u0631 \u067E\u0630\u06CC\u0631\u0627\u06CC\u06CC", img: "./img/bed10.jpg" },
          { title: "\u0633\u0631\u0648\u06CC\u0633 \u0645\u062F\u0644 \u06CC\u0627\u0632\u062F\u0647\u0645", desc: "\u0646\u0645\u0627\u06CC\u0634 \u062F\u06A9\u0648\u0631\u06CC \u0627\u0634\u06CC\u0627 \u062F\u0631 \u0637\u0628\u0642\u0627\u062A \u0628\u0627\u0632", img: "./img/bed11.jpg" },
          { title: "\u0633\u0631\u0648\u06CC\u0633 \u0645\u062F\u0644 \u062F\u0648\u0627\u0632\u062F\u0647\u0645", desc: "\u0637\u0631\u0627\u062D\u06CC \u062C\u0632\u06CC\u0631\u0647\u200C\u0627\u06CC \u0628\u0627 \u0631\u0648\u0634\u0646\u0627\u06CC\u06CC \u0622\u0648\u06CC\u0632", img: "./img/bed12.jpg" },
          { title: "\u0633\u0631\u0648\u06CC\u0633 \u0645\u062F\u0644 \u0633\u06CC\u0632\u062F\u0647\u0645", desc: "\u0628\u0627\u0641\u062A \u06AF\u0631\u0645 \u0686\u0648\u0628 \u062F\u0631 \u0641\u0636\u0627\u06CC \u062E\u0648\u0627\u0628", img: "./img/bed13.jpg" },
          { title: "\u0633\u0631\u0648\u06CC\u0633 \u0645\u062F\u0644 \u0686\u0647\u0627\u0631\u062F\u0647\u0645", desc: "\u0637\u0631\u062D \u0645\u0634\u0628\u06A9 \u0641\u0644\u0632\u06CC \u0628\u0631\u0627\u06CC \u062A\u0641\u06A9\u06CC\u06A9 \u0641\u0636\u0627", img: "./img/bed14.jpg" },
          { title: "\u0633\u0631\u0648\u06CC\u0633 \u0645\u062F\u0644 \u067E\u0627\u0646\u0632\u062F\u0647\u0645", desc: "\u0637\u0631\u0627\u062D\u06CC \u0633\u0627\u062F\u0647 \u0628\u0627 \u0635\u0646\u062F\u0644\u06CC\u200C\u0647\u0627\u06CC \u0647\u0645\u0627\u0647\u0646\u06AF", img: "./img/bed15.jpg" },
          { title: "\u0633\u0631\u0648\u06CC\u0633 \u0645\u062F\u0644 \u0634\u0627\u0646\u0632\u062F\u0647\u0645", desc: "\u062E\u0637\u0648\u0637 \u0646\u0648\u0631\u06CC \u06A9\u0645\u200C\u0645\u0635\u0631\u0641 \u062F\u0631 \u0637\u0631\u0627\u062D\u06CC \u0633\u0642\u0641", img: "./img/bed16.jpg" }
        ];
        const track1 = document.getElementById("msTrack1");
        const track2 = document.getElementById("msTrack2");
        const row1El = document.querySelector("#slider02 .ms-row-1");
        const row2El = document.querySelector("#slider02 .ms-row-2");
        const title1 = document.getElementById("msTitle1");
        const title2 = document.getElementById("msTitle2");
        const LEN = row1Items.length;
        const tripled = (items) => [...items, ...items, ...items];
        function buildTrack(trackEl, items) {
          trackEl.innerHTML = tripled(items).map((it, i) => `
                <article class="ms-card" data-i="${i}">
                    <img src="${it.img}" alt="${it.title}" loading="lazy">
                    <div class="ms-info">
                        <h3>${it.title}</h3>
                        <p>${it.desc}</p>
                    </div>
                </article>
            `).join("");
        }
        buildTrack(track1, row1Items);
        buildTrack(track2, row2Items);
        function metrics() {
          const mobile = window.innerWidth <= 600;
          return {
            width: mobile ? 180 : 220,
            gap: mobile ? 14 : 20
          };
        }
        function offsetFor(rowEl, idx) {
          const { width, gap } = metrics();
          const step = width + gap;
          return rowEl.clientWidth / 2 - width / 2 - idx * step;
        }
        function render(trackEl, rowEl, idx, skipAnim = false) {
          if (skipAnim) trackEl.classList.add("ms-no-anim");
          trackEl.querySelectorAll(".ms-card").forEach((card, i) => {
            card.classList.remove("ms-center", "ms-neighbor");
            if (i === idx) card.classList.add("ms-center");
            else if (i === idx - 1 || i === idx + 1) card.classList.add("ms-neighbor");
          });
          trackEl.style.transform = `translateX(${offsetFor(rowEl, idx)}px)`;
          if (skipAnim) {
            void trackEl.offsetWidth;
            trackEl.classList.remove("ms-no-anim");
          }
        }
        const state = {
          row1: { idx: LEN, dir: 1, track: track1, el: row1El },
          row2: { idx: LEN * 2 - 1, dir: -1, track: track2, el: row2El }
        };
        render(track1, row1El, state.row1.idx, true);
        render(track2, row2El, state.row2.idx, true);
        let focusedRow = "row1";
        let paused = false;
        let timer;
        function setFocus(rowKey) {
          title1.classList.toggle("focused", rowKey === "row1");
          title2.classList.toggle("focused", rowKey === "row2");
          scene.querySelectorAll(".ms-card.ms-focused").forEach((c) => c.classList.remove("ms-focused"));
          const s = state[rowKey];
          const center = s.track.querySelector(`.ms-card[data-i="${s.idx}"]`);
          if (center) center.classList.add("ms-focused");
        }
        function advance(rowKey) {
          const s = state[rowKey];
          s.idx += s.dir;
          render(s.track, s.el, s.idx);
          setTimeout(() => {
            if (s.idx >= LEN * 2) {
              s.idx -= LEN;
              render(s.track, s.el, s.idx, true);
            } else if (s.idx < LEN) {
              s.idx += LEN;
              render(s.track, s.el, s.idx, true);
            }
          }, 950);
        }
        function tick() {
          if (paused) return;
          const next = focusedRow === "row1" ? "row2" : "row1";
          advance(next);
          setTimeout(() => {
            if (paused) return;
            focusedRow = next;
            setFocus(next);
          }, 820);
        }
        function start2() {
          clearInterval(timer);
          timer = setInterval(tick, 2700);
        }
        scene.querySelectorAll(".ms-row").forEach((row) => {
          row.addEventListener("mouseenter", () => paused = true);
          row.addEventListener("mouseleave", () => paused = false);
        });
        let resizeTimer;
        window.addEventListener("resize", () => {
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(() => {
            render(track1, row1El, state.row1.idx, true);
            render(track2, row2El, state.row2.idx, true);
          }, 120);
        });
        setFocus("row1");
        start2();
      })();
    } catch (e) {
      console.error("MERGEN JS [SECTION 06 SLIDER 02 / INTERIOR DETAILS]:", e);
    }
    try {
      const ms = document.querySelector("#material-space");
      const msStages = ms ? [...ms.querySelectorAll(".mg-ms-stage")] : [];
      const msImage = ms?.querySelector(".mg-ms-image");
      const msProgress = ms?.querySelector(".mg-ms-progress i");
      const msImages = ["./img/mobl7.png", "./img/mobl8.png", "./img/mobl9.png", "./img/mobl10.png", "./img/mobl11.png", "./img/mobl12.png"];
      if (ms && msStages.length) {
        const updateMS = () => {
          const rect = ms.getBoundingClientRect();
          const max = Math.max(ms.offsetHeight - innerHeight, 1);
          const pct = Math.max(0, Math.min(1, -rect.top / max));
          const idx = Math.min(msStages.length - 1, Math.floor(pct * msStages.length));
          msStages.forEach((el, i) => el.classList.toggle("is-active", i === idx));
          if (msImage) {
            msImage.style.backgroundImage = 'url("' + msImages[idx] + '")';
            msImage.style.transform = "scale(" + (1.02 + pct * 0.06) + ")";
          }
          if (msProgress) msProgress.style.width = pct * 100 + "%";
        };
        addEventListener("scroll", updateMS, { passive: true });
        addEventListener("resize", updateMS);
        updateMS();
      }
    } catch (e) {
      console.error("MERGEN JS [SECTION 07 SOFASPACE]:", e);
    }
    try {
      (() => {
        const section = document.getElementById("orbit-slider");
        if (!section) return;
        const stage = section.querySelector(".mg-orbit-stage");
        const cards = [...section.querySelectorAll(".mg-orbit-card")];
        if (!stage || cards.length !== 12 || !cards[0].animate) return;
        let animations = [];
        let visible = false;
        const MOVE = 9600;
        const GAP = 1400;
        const PAIR = MOVE + GAP;
        const TOTAL = PAIR * 6;
        const EASE = "cubic-bezier(.45,0,.25,1)";
        function build() {
          const oldTime = animations.length ? animations[0].currentTime || 0 : 0;
          animations.forEach((a) => a.cancel());
          animations = [];
          const S = stage.clientWidth;
          const H = stage.clientHeight;
          const small = S < 700;
          const cw = small ? Math.round(S * 0.58) : Math.min(
            Math.max(Math.round(S * 0.24), 280),
            420
          );
          const ch = Math.min(
            Math.round(cw * (small ? 1.05 : 0.8)),
            Math.round(H * 0.52)
          );
          stage.style.setProperty("--ocw", cw + "px");
          stage.style.setProperty("--och", ch + "px");
          const leftX = Math.round(S * 0.1);
          const rightX = Math.round(
            S - cw - S * 0.1
          );
          const topY = Math.max(
            0,
            Math.round(H * 0.015)
          );
          const bottomY = Math.min(
            H - ch,
            Math.round(H - ch - H * 0.015)
          );
          const enterRight = S + 80;
          const enterLeft = -cw - 80;
          function pathA(start2, end) {
            const o = (v) => start2 + v * (end - start2);
            return [
              /*
               * ورود از راست بالا
               */
              {
                offset: o(0) / TOTAL,
                opacity: 0,
                transform: `translate3d(${enterRight}px,${topY}px,0) scale(.94)`,
                filter: "blur(22px)"
              },
              {
                offset: o(0.14) / TOTAL,
                opacity: 1,
                transform: `translate3d(${leftX}px,${topY}px,0) scale(1)`,
                filter: "blur(0)"
              },
              /*
               * مکث بالا چپ
               */
              {
                offset: o(0.24) / TOTAL,
                opacity: 1,
                transform: `translate3d(${leftX}px,${topY}px,0) scale(1)`,
                filter: "blur(0)"
              },
              /*
               * پایین
               */
              {
                offset: o(0.38) / TOTAL,
                opacity: 1,
                transform: `translate3d(${leftX}px,${bottomY}px,0) scale(1)`,
                filter: "blur(0)"
              },
              /*
               * حرکت پایین به راست
               */
              {
                offset: o(0.56) / TOTAL,
                opacity: 1,
                transform: `translate3d(${rightX}px,${bottomY}px,0) scale(1)`,
                filter: "blur(0)"
              },
              /*
               * مکث پایین راست
               */
              {
                offset: o(0.64) / TOTAL,
                opacity: 1,
                transform: `translate3d(${rightX}px,${bottomY}px,0) scale(1)`,
                filter: "blur(0)"
              },
              /*
               * بالا
               */
              {
                offset: o(0.77) / TOTAL,
                opacity: 1,
                transform: `translate3d(${rightX}px,${topY}px,0) scale(1)`,
                filter: "blur(0)"
              },
              /*
               * مکث بالا راست
               */
              {
                offset: o(0.83) / TOTAL,
                opacity: 1,
                transform: `translate3d(${rightX}px,${topY}px,0) scale(1)`,
                filter: "blur(0)"
              },
              /*
               * خروج مستقیم به چپ
               * بدون برگشت به راست
               */
              {
                offset: o(0.94) / TOTAL,
                opacity: 1,
                transform: `translate3d(${leftX}px,${topY}px,0) scale(.98)`,
                filter: "blur(0)"
              },
              {
                offset: o(0.975) / TOTAL,
                opacity: 0.55,
                transform: `translate3d(${Math.round((leftX + enterLeft) / 2)}px,${topY}px,0) scale(.96)`,
                filter: "blur(9px)"
              },
              {
                offset: o(1) / TOTAL,
                opacity: 0,
                transform: `translate3d(${enterLeft}px,${topY}px,0) scale(.92)`,
                filter: "blur(22px)"
              }
            ];
          }
          function pathB(start2, end) {
            const o = (v) => start2 + v * (end - start2);
            return [
              /*
               * ورود از چپ پایین
               */
              {
                offset: o(0) / TOTAL,
                opacity: 0,
                transform: `translate3d(${enterLeft}px,${bottomY}px,0) scale(.94)`,
                filter: "blur(22px)"
              },
              {
                offset: o(0.14) / TOTAL,
                opacity: 1,
                transform: `translate3d(${rightX}px,${bottomY}px,0) scale(1)`,
                filter: "blur(0)"
              },
              /*
               * مکث پایین راست
               */
              {
                offset: o(0.24) / TOTAL,
                opacity: 1,
                transform: `translate3d(${rightX}px,${bottomY}px,0) scale(1)`,
                filter: "blur(0)"
              },
              /*
               * بالا راست
               */
              {
                offset: o(0.38) / TOTAL,
                opacity: 1,
                transform: `translate3d(${rightX}px,${topY}px,0) scale(1)`,
                filter: "blur(0)"
              },
              /*
               * بالا به چپ
               */
              {
                offset: o(0.56) / TOTAL,
                opacity: 1,
                transform: `translate3d(${leftX}px,${topY}px,0) scale(1)`,
                filter: "blur(0)"
              },
              /*
               * مکث بالا چپ
               */
              {
                offset: o(0.64) / TOTAL,
                opacity: 1,
                transform: `translate3d(${leftX}px,${topY}px,0) scale(1)`,
                filter: "blur(0)"
              },
              /*
               * پایین چپ
               */
              {
                offset: o(0.77) / TOTAL,
                opacity: 1,
                transform: `translate3d(${leftX}px,${bottomY}px,0) scale(1)`,
                filter: "blur(0)"
              },
              /*
               * مکث پایین چپ
               */
              {
                offset: o(0.83) / TOTAL,
                opacity: 1,
                transform: `translate3d(${leftX}px,${bottomY}px,0) scale(1)`,
                filter: "blur(0)"
              },
              /*
               * خروج مستقیم به راست
               */
              {
                offset: o(0.94) / TOTAL,
                opacity: 1,
                transform: `translate3d(${rightX}px,${bottomY}px,0) scale(.98)`,
                filter: "blur(0)"
              },
              {
                offset: o(0.975) / TOTAL,
                opacity: 0.55,
                transform: `translate3d(${Math.round((rightX + enterRight) / 2)}px,${bottomY}px,0) scale(.96)`,
                filter: "blur(9px)"
              },
              {
                offset: o(1) / TOTAL,
                opacity: 0,
                transform: `translate3d(${enterRight}px,${bottomY}px,0) scale(.92)`,
                filter: "blur(22px)"
              }
            ];
          }
          for (let pair = 0; pair < 6; pair++) {
            const first = pair * 2;
            const second = first + 1;
            const pairStart = pair * PAIR;
            const a = cards[first].animate(
              pathA(pairStart, pairStart + MOVE),
              {
                duration: TOTAL,
                iterations: Infinity,
                fill: "both",
                easing: "linear"
              }
            );
            const b = cards[second].animate(
              pathB(pairStart, pairStart + MOVE),
              {
                duration: TOTAL,
                iterations: Infinity,
                fill: "both",
                easing: "linear"
              }
            );
            animations.push(a, b);
          }
          animations.forEach((a) => {
            a.currentTime = oldTime % TOTAL;
            if (!visible) {
              a.pause();
            }
          });
        }
        if (window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches) {
          cards.forEach((card) => {
            card.style.opacity = 0;
          });
          cards[0].style.opacity = 1;
          return;
        }
        build();
        new IntersectionObserver(
          (entries) => {
            visible = entries[0].isIntersecting;
            animations.forEach((a) => {
              if (visible) {
                a.play();
              } else {
                a.pause();
              }
            });
          },
          {
            threshold: 0.15
          }
        ).observe(section);
        let resizeTimer;
        window.addEventListener("resize", () => {
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(() => {
            build();
          }, 150);
        });
      })();
    } catch (e) {
      console.error(
        "MERGEN JS [SECTION 08 ORBIT SLIDER]:",
        e
      );
    }
    try {
      let selectCollection = function(index) {
        if (index === currentIndex && !changing) return;
        currentIndex = index;
        changing = true;
        const item = vcCollections[index], content = document.getElementById("heroContent"), image = document.getElementById("heroImage");
        content.style.opacity = "0";
        content.style.transform = "translateY(25px)";
        image.style.opacity = "0";
        image.style.transform = "scale(1.08)";
        setTimeout(() => {
          document.getElementById("title").innerText = item.title;
          document.getElementById("english").innerText = item.english;
          document.getElementById("description").innerText = item.description;
          document.getElementById("largeNumber").innerText = item.number;
          image.style.backgroundImage = `url("${item.image}")`;
          document.querySelectorAll("#collection .collection").forEach((btn2) => btn2.classList.remove("active"));
          const btn = document.querySelector(`#collection .collection[data-index="${index}"]`);
          if (btn) btn.classList.add("active");
          document.getElementById("counter").innerText = `${item.number} / 05`;
          document.getElementById("imageProgress").style.width = `${(index + 1) / vcCollections.length * 100}%`;
          document.getElementById("verticalProgress").style.height = `${(index + 1) / vcCollections.length * 100}%`;
          setTimeout(() => {
            image.style.opacity = "1";
            image.style.transform = "scale(1)";
            content.style.opacity = "1";
            content.style.transform = "translateY(0)";
            changing = false;
          }, 100);
        }, 350);
      };
      const vcCollections = [
        { number: "01", title: "\u06A9\u0646\u0633\u0648\u0644", english: "BEDROOM COLLECTION", description: "\u0637\u0631\u0627\u062D\u06CC \u0648 \u0627\u062C\u0631\u0627\u06CC \u0627\u0646\u0648\u0627\u0639 \u06A9\u0646\u0633\u0648\u0644 \u0647\u0627\u06CC \u0645\u062F\u0631\u0646 \u0648 \u0633\u0641\u0627\u0631\u0634\u06CC \u0628\u0627 \u062C\u0632\u0626\u06CC\u0627\u062A \u062F\u0642\u06CC\u0642\u060C \u0645\u062A\u0646\u0627\u0633\u0628 \u0628\u0627 \u0641\u0636\u0627\u06CC \u0634\u0645\u0627.", image: "./img/console.webp" },
        { number: "02", title: "\u06A9\u0627\u0648\u0631 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631", english: "LIVING COLLECTION", description: "\u06A9\u0627\u0648\u0631 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0632 \u0645\u062F\u0631\u0646 \u0648 \u0644\u0648\u06A9\u0633 \u0628\u0631\u0627\u06CC \u0627\u06CC\u062C\u0627\u062F \u0641\u0636\u0627\u06CC\u06CC \u0645\u062A\u0641\u0627\u0648\u062A\u060C \u06AF\u0631\u0645 \u0648 \u0645\u0627\u0646\u062F\u06AF\u0627\u0631.", image: "./img/coverradiator.webp" },
        { number: "03", title: "\u0645\u06CC\u0632 \u0648 \u0635\u0646\u062F\u0644\u06CC", english: "DINING COLLECTION", description: "\u0645\u06CC\u0632\u0647\u0627\u06CC \u063A\u0630\u0627\u062E\u0648\u0631\u06CC\u060C \u0645\u062F\u06CC\u0631\u06CC\u062A\u06CC \u0648 \u0633\u0641\u0627\u0631\u0634\u06CC \u0628\u0627 \u062A\u0645\u0631\u06A9\u0632 \u0628\u0631 \u0641\u0631\u0645\u060C \u0645\u062A\u0631\u06CC\u0627\u0644 \u0648 \u062C\u0632\u0626\u06CC\u0627\u062A.", image: "./img/chair.jpg" },
        { number: "04", title: "\u06A9\u0645\u062F \u0644\u0628\u0627\u0633", english: "CONSOLE COLLECTION", description: "\u06A9\u0645\u062F \u0647\u0627\u06CC \u0644\u0628\u0627\u0633 \u0645\u06CC\u0646\u06CC\u0645\u0627\u0644 \u0648 \u062E\u0627\u0635 \u0628\u0631\u0627\u06CC \u06A9\u0627\u0645\u0644 \u06A9\u0631\u062F\u0646 \u0647\u0648\u06CC\u062A \u0628\u0635\u0631\u06CC \u0641\u0636\u0627\u06CC \u062F\u0627\u062E\u0644\u06CC.", image: "./img/wardrobe.jpeg" },
        { number: "05", title: "\u06A9\u062A\u0627\u0628\u062E\u0627\u0646\u0647", english: "INTERIOR DESIGN", description: "\u0627\u0632 \u0627\u06CC\u062F\u0647 \u062A\u0627 \u0627\u062C\u0631\u0627\u061B \u0637\u0631\u0627\u062D\u06CC \u0641\u0636\u0627\u0647\u0627\u06CC \u0645\u0633\u06A9\u0648\u0646\u06CC \u0648 \u062A\u062C\u0627\u0631\u06CC \u0628\u0627 \u0646\u06AF\u0627\u0647 \u06CC\u06A9\u067E\u0627\u0631\u0686\u0647.", image: "./img/library.jpeg" }
      ];
      let currentIndex = 0, changing = false;
      document.getElementById("heroImage").style.backgroundImage = `url("${vcCollections[0].image}")`;
      document.querySelectorAll("#collection .collection").forEach((btn) => {
        const i = +btn.dataset.index;
        btn.addEventListener("mouseenter", () => selectCollection(i));
        btn.addEventListener("click", () => selectCollection(i));
      });
      let autoPlay = setInterval(() => selectCollection((currentIndex + 1) % vcCollections.length), 7e3);
      const collectionHero = document.getElementById("hero");
      collectionHero.addEventListener("mouseenter", () => clearInterval(autoPlay));
      collectionHero.addEventListener("mouseleave", () => {
        clearInterval(autoPlay);
        autoPlay = setInterval(() => selectCollection((currentIndex + 1) % vcCollections.length), 7e3);
      });
    } catch (e) {
      console.error("MERGEN JS [SECTION 10 COLLECTION SHOWCASE]:", e);
    }
    try {
      let v3Wrap = function(n) {
        return (n + v3Products.length) % v3Products.length;
      }, v3Position = function() {
        v3Cards.forEach((c, i) => {
          let d = i - v3Current;
          if (d > 3) d -= v3Products.length;
          if (d < -3) d += v3Products.length;
          c.className = "card " + (d === 0 ? "pos0" : d === 1 ? "pos1" : d === 2 ? "pos2" : d === 3 ? "pos3" : d === -1 ? "pos-1" : d === -2 ? "pos-2" : "posm3") + (d === 0 ? " active" : "");
        });
        document.getElementById("v3title").textContent = v3Products[v3Current].title;
        document.getElementById("v3desc").textContent = v3Products[v3Current].desc;
        document.getElementById("v3counter").textContent = String(v3Current + 1).padStart(2, "0");
        document.getElementById("v3progress").style.width = (v3Current + 1) / v3Products.length * 100 + "%";
        [...v3Thumbs.children].forEach((t, i) => t.classList.toggle("active", i === v3Current));
      }, v3Select = function(i) {
        let d = i - v3Current;
        if (d > v3Products.length / 2) d -= v3Products.length;
        if (d < -v3Products.length / 2) d += v3Products.length;
        v3Go(d);
      }, v3Go = function(step) {
        if (v3Animating || step === 0) return;
        v3Animating = true;
        v3Current = v3Wrap(v3Current + step);
        v3Position();
        setTimeout(() => v3Animating = false, 870);
      }, restartV3Timer = function() {
        clearInterval(v3Timer);
        v3Timer = setInterval(() => v3Go(1), 5200);
      };
      const v3Products = [
        { title: "\u0645\u062F\u0644 \u0627\u0648\u0644", desc: "\u0622\u0631\u0627\u0645\u0634 \u062F\u0631 \u062C\u0632\u0626\u06CC\u0627\u062A", img: "./img/dining1.jpg" },
        { title: "\u0645\u062F\u0644 \u062F\u0648\u0645", desc: "\u0631\u0627\u062D\u062A\u06CC \u062F\u0631 \u06A9\u0646\u0627\u0631 \u0632\u06CC\u0628\u0627\u06CC\u06CC", img: "./img/dining2.jpg" },
        { title: "\u0645\u062F\u0644 \u0633\u0648\u0645", desc: "\u062A\u0631\u06A9\u06CC\u0628 \u0632\u06CC\u0628\u0627\u06CC\u06CC \u0648 \u06A9\u0627\u0631\u0627\u06CC\u06CC", img: "./img/dining3.jpg" },
        { title: "\u0645\u062F\u0644 \u0686\u0647\u0627\u0631\u0645", desc: "\u0646\u0638\u0645 \u0628\u0627 \u0637\u0631\u0627\u062D\u06CC \u0627\u062E\u062A\u0635\u0627\u0635\u06CC", img: "./img/dining4.jpg" },
        { title: "\u0645\u062F\u0644 \u067E\u0646\u062C\u0645", desc: "\u0637\u0631\u0627\u062D\u06CC \u0645\u062F\u0631\u0646 \u0648 \u0645\u0627\u0646\u062F\u06AF\u0627\u0631", img: "./img/dining5.jpg" },
        { title: "\u0645\u062F\u0644 \u0634\u0634\u0645", desc: "\u0641\u0636\u0627\u06CC\u06CC \u06A9\u0647 \u0634\u0628\u06CC\u0647 \u0634\u0645\u0627\u0633\u062A", img: "./img/dining6.jpg" }
      ];
      const v3Carousel = document.getElementById("carousel"), v3Thumbs = document.getElementById("v3Thumbs");
      let v3Current = 0, v3Animating = false, v3StartX = 0, v3Dragging = false;
      const v3Cards = [];
      v3Products.forEach((p, i) => {
        const c = document.createElement("article");
        c.className = "card";
        c.innerHTML = `<img src="${p.img}" alt="${p.title}">
    <div class="meta"><small>MERGEN /
    ${String(i + 1).padStart(2, "0")}</small><strong>${p.title}</strong><span>${p.desc}</span></div>`;
        c.addEventListener("click", () => {
          if (!v3Animating) {
            const d = (i - v3Current + v3Products.length) % v3Products.length;
            if (d === 0) return;
            if (d <= 3) v3Go(d);
            else v3Go(d - v3Products.length);
          }
        });
        v3Carousel.appendChild(c);
        v3Cards.push(c);
        const t = document.createElement("button");
        t.className = "thumb";
        t.innerHTML = `<img src="${p.img}" alt="">`;
        t.addEventListener("click", () => v3Select(i));
        v3Thumbs.appendChild(t);
      });
      document.getElementById("next").onclick = () => v3Go(1);
      document.getElementById("prev").onclick = () => v3Go(-1);
      window.addEventListener(
        "keydown",
        (e) => {
          if (e.key === "ArrowRight") v3Go(1);
          if (e.key === "ArrowLeft") v3Go(-1);
        }
      );
      v3Carousel.addEventListener("pointerdown", (e) => {
        v3Dragging = true;
        v3StartX = e.clientX;
        v3Carousel.setPointerCapture(e.pointerId);
        clearInterval(v3Timer);
      });
      v3Carousel.addEventListener(
        "pointerup",
        (e) => {
          if (!v3Dragging) return;
          v3Dragging = false;
          const dx = e.clientX - v3StartX;
          if (Math.abs(dx) > 55) v3Go(dx < 0 ? 1 : -1);
          restartV3Timer();
        }
      );
      v3Carousel.addEventListener("pointercancel", () => {
        v3Dragging = false;
        restartV3Timer();
      });
      v3Position();
      let v3Timer = setInterval(() => v3Go(1), 5200);
      ["mouseenter", "touchstart"].forEach((ev) => v3Carousel.addEventListener(ev, () => clearInterval(v3Timer)));
      ["mouseleave", "touchend"].forEach((ev) => v3Carousel.addEventListener(ev, restartV3Timer));
    } catch (e) {
      console.error("MERGEN JS [SECTION 11 SIGNATURE V3 \u2014 \u06A9\u0627\u0631\u0648\u0633\u0644 \u06A9\u0627\u0631\u062A\u06CC]:", e);
    }
    try {
      const guide = document.getElementById("guide");
      document.getElementById("guideOpen").onclick = () => guide.classList.add("open");
      document.getElementById("guideClose").onclick = () => guide.classList.remove("open");
      guide.addEventListener("click", (e) => {
        if (e.target === guide) guide.classList.remove("open");
      });
    } catch (e) {
      console.error("MERGEN JS [SECTION 12 SHOPPING GUIDE \u2014 \u067E\u0646\u0644 \u0631\u0627\u0647\u0646\u0645\u0627]:", e);
    }
    try {
      (function() {
        const root = document.querySelector(".mergen-experience");
        if (!root) return;
        const items = [...root.querySelectorAll(".me-item")], image = root.querySelector("#meImage"), index = root.querySelector("#meVisualIndex"), label = root.querySelector("#meVisualLabel"), title = root.querySelector("#meVisualTitle"), desc = root.querySelector("#meVisualDesc");
        const data = [
          {
            label: "EXHIBITION",
            title: "\u0641\u0636\u0627 \u0631\u0627 \u0642\u0628\u0644 \u0627\u0632 \u0627\u0646\u062A\u062E\u0627\u0628 \u0644\u0645\u0633 \u06A9\u0646.",
            desc: "\u0646\u0645\u0648\u0646\u0647\u200C\u06A9\u0627\u0631\u0647\u0627\u060C \u0645\u062A\u0631\u06CC\u0627\u0644 \u0648 \u062C\u0632\u0626\u06CC\u0627\u062A \u0631\u0627 \u062F\u0631 \u0641\u0636\u0627\u06CC\u06CC \u0648\u0627\u0642\u0639\u06CC \u0628\u0628\u06CC\u0646\u06CC\u062F \u0648 \u0627\u0646\u062A\u062E\u0627\u0628 \u062F\u0642\u06CC\u0642\u200C\u062A\u0631\u06CC \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u06CC\u062F.",
            image: "./img/exhibition.webp"
          },
          {
            label: "SHOWROOM",
            title: "\u0645\u062D\u0635\u0648\u0644 \u0631\u0627 \u0627\u0632 \u0646\u0632\u062F\u06CC\u06A9 \u0628\u0628\u06CC\u0646.",
            desc: "\u062F\u0631 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0645\u0631\u06AF\u0646\u060C \u0641\u0631\u0645\u060C \u0645\u062A\u0631\u06CC\u0627\u0644\u060C \u0631\u0646\u06AF \u0648 \u062C\u0632\u0626\u06CC\u0627\u062A \u0631\u0627 \u0627\u0632 \u0646\u0632\u062F\u06CC\u06A9 \u0645\u0642\u0627\u06CC\u0633\u0647 \u0648 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F.",
            image: "./img/showroom.webp"
          },
          {
            label: "3D DESIGN",
            title: "\u0642\u0628\u0644 \u0627\u0632 \u0633\u0627\u062E\u062A\u060C \u0646\u062A\u06CC\u062C\u0647 \u0631\u0627 \u0628\u0628\u06CC\u0646.",
            desc: "\u062A\u0646\u0627\u0633\u0628\u0627\u062A\u060C \u0631\u0646\u06AF\u060C \u0686\u06CC\u062F\u0645\u0627\u0646 \u0648 \u0646\u0648\u0631\u067E\u0631\u062F\u0627\u0632\u06CC \u0631\u0627 \u067E\u06CC\u0634 \u0627\u0632 \u062A\u0648\u0644\u06CC\u062F \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F \u062A\u0627 \u062A\u0635\u0645\u06CC\u0645 \u0646\u0647\u0627\u06CC\u06CC \u062F\u0642\u06CC\u0642\u200C\u062A\u0631 \u0628\u0627\u0634\u062F.",
            image: "./img/designing.webp"
          },
          {
            label: "SERVICES",
            title: "\u0627\u0632 \u0627\u06CC\u062F\u0647 \u062A\u0627 \u0627\u062C\u0631\u0627\u06CC \u0646\u0647\u0627\u06CC\u06CC\u060C \u06A9\u0646\u0627\u0631 \u0634\u0645\u0627.",
            desc: "\u0637\u0631\u0627\u062D\u06CC\u060C CNC\u060C \u0633\u0627\u062E\u062A \u0633\u0641\u0627\u0631\u0634\u06CC \u0648 \u0627\u062C\u0631\u0627\u06CC \u067E\u0631\u0648\u0698\u0647 \u062F\u0631 \u06CC\u06A9 \u0645\u0633\u06CC\u0631 \u0645\u0646\u0633\u062C\u0645 \u0648 \u062F\u0642\u06CC\u0642 \u0627\u0646\u062C\u0627\u0645 \u0645\u06CC\u200C\u0634\u0648\u062F.",
            image: "./img/workshop.webp"
          }
        ];
        let active = -1, timer = null;
        function activate(i) {
          if (i === active) return;
          active = i;
          items.forEach((e, n) => e.classList.toggle("active", n === i));
          const d = data[i];
          image.style.opacity = "0";
          image.style.transform = "scale(1.035)";
          setTimeout(
            () => {
              image.src = d.image;
              label.textContent = d.label;
              title.textContent = d.title;
              desc.textContent = d.desc;
              index.textContent = String(i + 1).padStart(2, "0") + " / 04";
              requestAnimationFrame(() => {
                image.style.opacity = "1";
                image.style.transform = "scale(1)";
              });
            },
            220
          );
        }
        function start2() {
          clearInterval(timer);
          timer = setInterval(
            () => activate((active + 1) % data.length),
            5200
          );
        }
        items.forEach((e, i) => {
          [
            "mouseenter",
            "focus",
            "click"
          ].forEach((ev) => e.addEventListener(
            ev,
            () => {
              activate(i);
              start2();
            }
          ));
        });
        root.addEventListener("mouseenter", () => clearInterval(timer));
        root.addEventListener("mouseleave", start2);
        activate(0);
        start2();
      })();
    } catch (e) {
      console.error("MERGEN JS [SECTION 13 MERGEN EXPERIENCE]:", e);
    }
    try {
      $(function() {
        $("#customCarousel").owlCarousel(
          {
            rtl: true,
            loop: true,
            center: true,
            margin: 22,
            nav: true,
            dots: false,
            autoplay: true,
            autoplayTimeout: 3200,
            autoplayHoverPause: true,
            smartSpeed: 750,
            responsive: { 0: { items: 1.1 }, 600: { items: 2 }, 900: { items: 3 } }
          }
        );
      });
    } catch (e) {
      console.error("MERGEN JS [SECTION 14 SLIDER 03 / CUSTOM PRODUCTS]:", e);
    }
    try {
      (function() {
        const materials = document.getElementById("materialsCanvas"), open = document.getElementById("materialsOpen"), close = document.getElementById("materialsClose"), grid = document.getElementById("materialGrid");
        if (materials && open && close) {
          open.addEventListener(
            "click",
            () => {
              materials.classList.add("open");
              materials.setAttribute("aria-hidden", "false");
              document.body.classList.add("canvas-open");
            }
          );
          close.addEventListener(
            "click",
            () => {
              materials.classList.remove("open");
              materials.setAttribute("aria-hidden", "true");
              document.body.classList.remove("canvas-open");
            }
          );
          materials.addEventListener(
            "click",
            (e) => {
              if (e.target === materials) close.click();
            }
          );
        }
        const materialData = {
          wood: [
            ["\u0628\u0644\u0648\u0637 \u0637\u0628\u06CC\u0639\u06CC", "./img/placeholders/ph-3.svg"],
            ["\u06AF\u0631\u062F\u0648", "./img/placeholders/ph-2.svg"],
            ["\u0631\u0627\u0634", "./img/placeholders/ph-6.svg"],
            ["\u0648\u0646\u06AF\u0647", "./img/placeholders/ph-5.svg"]
          ],
          color: [
            ["\u0633\u0628\u0632 \u0645\u0631\u06AF\u0646", "#173b32"],
            ["\u0633\u0628\u0632 \u062A\u06CC\u0631\u0647", "#0b1713"],
            ["\u0632\u063A\u0627\u0644\u06CC", "#171b19"],
            ["\u06A9\u0631\u0645 \u06AF\u0631\u0645", "#c9bca7"],
            ["\u0633\u0641\u06CC\u062F \u06AF\u0631\u0645", "#eee9df"],
            ["\u0642\u0647\u0648\u0647\u200C\u0627\u06CC \u06AF\u0631\u062F\u0648\u06CC\u06CC", "#4b3628"]
          ],
          vacuum: [
            ["\u0631\u0648\u06A9\u0634 \u0686\u0648\u0628", "./img/placeholders/ph-1.svg"],
            ["\u0645\u0627\u062A \u0633\u0646\u06AF", "./img/placeholders/ph-2.svg"],
            ["\u0637\u0631\u062D \u0645\u0631\u0645\u0631", "./img/placeholders/ph-2.svg"],
            ["\u0637\u0631\u062D \u0628\u062A\u0646", "./img/placeholders/ph-1.svg"]
          ],
          fabric: [
            ["Linen 01", "./img/placeholders/ph-5.svg"],
            ["Boucle 02", "./img/placeholders/ph-1.svg"],
            ["Velvet 03", "./img/placeholders/ph-1.svg"],
            ["Texture 04", "./img/placeholders/ph-6.svg"]
          ]
        };
        function renderMaterial(type) {
          if (!grid) return;
          grid.innerHTML = materialData[type].map((x) => type === "color" ? `<button class="mm-swatch">
    <span style="background:${x[1]}"></span>
    <b>${x[0]}</b></button>` : `<button class="mm-sample">
    <img src="${x[1]}" alt="${x[0]}">
    <b>${x[0]}</b></button>`).join("");
        }
        document.querySelectorAll(".mm-tab").forEach((t) => t.addEventListener("click", () => {
          document.querySelectorAll(".mm-tab").forEach((x) => x.classList.remove("active"));
          t.classList.add("active");
          renderMaterial(t.dataset.material);
        }));
        renderMaterial("wood");
        const support = document.getElementById("supportButton"), panel = document.getElementById("supportPanel"), sc = document.getElementById("supportClose");
        function toggleSupport(v) {
          panel.classList.toggle("open", v);
          panel.setAttribute("aria-hidden", String(!v));
        }
        support && support.addEventListener("click", () => toggleSupport(!panel.classList.contains("open")));
        sc && sc.addEventListener("click", () => toggleSupport(false));
        document.addEventListener("click", (e) => {
          if (panel && panel.classList.contains("open") && !panel.contains(e.target) && !support.contains(e.target)) toggleSupport(false);
        });
        document.addEventListener(
          "keydown",
          (e) => {
            if (e.key === "Escape") {
              if (materials && materials.classList.contains("open"))
                close.click();
              if (panel && panel.classList.contains("open")) toggleSupport(false);
            }
          }
        );
      })();
    } catch (e) {
      console.error("MERGEN JS [SECTION 15 MATERIAL LIBRARY / OFF-CANVAS / SUPPORT]:", e);
    }
    (() => {
      const section = document.querySelector("#mg-growing-room");
      if (!section) return;
      const image = section.querySelector("#mgGrowImage");
      const counter = section.querySelector("#mgGrowCounter");
      const bigNumber = section.querySelector("#mgGrowBigNumber");
      const stageLabel = section.querySelector("#mgGrowStage");
      const stageName = section.querySelector("#mgGrowStageName");
      const progress = section.querySelector("#mgGrowProgress");
      const teaser = section.querySelector("#mgGrowTeaser");
      const teaserNumber = section.querySelector("#mgGrowTeaserNumber");
      const teaserKicker = section.querySelector("#mgGrowTeaserKicker");
      const teaserTitle = section.querySelector("#mgGrowTeaserTitle");
      const teaserText = section.querySelector("#mgGrowTeaserText");
      const buttons = section.querySelectorAll(".mg-grow-stage");
      const data = [
        {
          image: "./img/baby-collection1.png",
          stage: "STAGE 01",
          name: "FIRST ROOM",
          kicker: "FIRST ROOM",
          title: "\u0627\u0648\u0644\u06CC\u0646 \u067E\u0646\u0627\u0647",
          text: "\u0641\u0636\u0627\u06CC\u06CC \u0622\u0631\u0627\u0645 \u0648 \u0627\u0645\u0646 \u0628\u0631\u0627\u06CC \u0627\u0648\u0644\u06CC\u0646 \u0633\u0627\u0644\u200C\u0647\u0627\u06CC \u0632\u0646\u062F\u06AF\u06CC."
        },
        {
          image: "./img/baby-collection2.jpg",
          stage: "STAGE 02",
          name: "PLAY WORLD",
          kicker: "PLAY WORLD",
          title: "\u062F\u0646\u06CC\u0627\u06CC \u0628\u0627\u0632\u06CC",
          text: "\u0641\u0636\u0627\u06CC\u06CC \u0628\u0631\u0627\u06CC \u0628\u0627\u0632\u06CC\u060C \u06A9\u0634\u0641 \u06A9\u0631\u062F\u0646 \u0648 \u0634\u06A9\u0644\u200C\u06AF\u06CC\u0631\u06CC \u0627\u0648\u0644\u06CC\u0646 \u0627\u0633\u062A\u0642\u0644\u0627\u0644\u200C\u0647\u0627\u06CC \u06A9\u0648\u062F\u06A9."
        },
        {
          image: "./img/baby-collection3.png",
          stage: "STAGE 03",
          name: "LEARNING",
          kicker: "LEARNING",
          title: "\u062F\u0646\u06CC\u0627\u06CC \u06CC\u0627\u062F\u06AF\u06CC\u0631\u06CC",
          text: "\u0645\u06CC\u0632 \u0645\u0637\u0627\u0644\u0639\u0647\u060C \u06A9\u062A\u0627\u0628\u062E\u0627\u0646\u0647 \u0648 \u0641\u0636\u0627\u06CC\u06CC \u06A9\u0647 \u06A9\u0648\u062F\u06A9 \u062F\u0631 \u0622\u0646 \u0622\u0631\u0627\u0645\u200C\u0622\u0631\u0627\u0645 \u062F\u0646\u06CC\u0627\u06CC \u062E\u0648\u062F\u0634 \u0631\u0627 \u0645\u06CC\u200C\u0633\u0627\u0632\u062F."
        },
        {
          image: "./img/baby-collection4.jpg",
          stage: "STAGE 04",
          name: "HIS OWN SPACE",
          kicker: "HIS OWN SPACE",
          title: "\u0627\u062A\u0627\u0642 \u062E\u0648\u062F\u0634",
          text: "\u0627\u062A\u0627\u0642\u06CC \u06A9\u0647 \u062F\u06CC\u06AF\u0631 \u0641\u0642\u0637 \u0627\u062A\u0627\u0642 \u06A9\u0648\u062F\u06A9 \u0646\u06CC\u0633\u062A\u061B \u0628\u062E\u0634\u06CC \u0627\u0632 \u0634\u062E\u0635\u06CC\u062A \u0627\u0648\u0633\u062A."
        }
      ];
      let current = 0;
      let hoverTimer = null;
      function setActive(index, animate = true) {
        const item = data[index];
        current = index;
        buttons.forEach((button, i) => {
          const dot = button.querySelector(".mg-grow-dot");
          const title = button.querySelector("strong");
          if (i === index) {
            dot.classList.add(
              "border-emerald-400",
              "bg-emerald-400",
              "shadow-[0_0_0_7px_rgba(16,185,129,0.08)]"
            );
            dot.classList.remove(
              "border-white/20",
              "bg-[#06100c]"
            );
            title.classList.remove("text-white/50");
            title.classList.add("text-white");
          } else {
            dot.classList.remove(
              "border-emerald-400",
              "bg-emerald-400",
              "shadow-[0_0_0_7px_rgba(16,185,129,0.08)]"
            );
            dot.classList.add(
              "border-white/20",
              "bg-[#06100c]"
            );
            title.classList.remove("text-white");
            title.classList.add("text-white/50");
          }
        });
        counter.textContent = String(index + 1).padStart(2, "0");
        bigNumber.textContent = String(index + 1).padStart(2, "0");
        stageLabel.textContent = item.stage;
        stageName.textContent = item.name;
        teaserNumber.textContent = String(index + 1).padStart(2, "0");
        teaserKicker.textContent = item.kicker;
        teaserTitle.textContent = item.title;
        teaserText.textContent = item.text;
        progress.style.width = `${index / 3 * 100}%`;
        if (!animate) {
          image.src = item.image;
          return;
        }
        image.classList.add(
          "opacity-0",
          "scale-[1.07]",
          "blur-sm"
        );
        setTimeout(() => {
          image.src = item.image;
          image.onload = () => {
            image.classList.remove(
              "opacity-0",
              "scale-[1.07]",
              "blur-sm"
            );
            image.classList.add(
              "opacity-100",
              "scale-[1.025]"
            );
          };
        }, 250);
        teaser.classList.remove(
          "opacity-100",
          "translate-y-0"
        );
        teaser.classList.add(
          "opacity-0",
          "translate-y-3"
        );
      }
      function startThreeSecondReveal(index) {
        clearTimeout(hoverTimer);
        const loader = buttons[index].querySelector(
          ".mg-grow-loader span"
        );
        const loaderWrap = buttons[index].querySelector(
          ".mg-grow-loader"
        );
        loader.style.transition = "none";
        loader.style.width = "0%";
        loaderWrap.classList.remove("opacity-0");
        loaderWrap.classList.add("opacity-100");
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            loader.style.transition = "width 3s linear";
            loader.style.width = "100%";
          });
        });
        hoverTimer = setTimeout(() => {
          if (current !== index) return;
          teaser.classList.remove(
            "opacity-0",
            "translate-y-3"
          );
          teaser.classList.add(
            "opacity-100",
            "translate-y-0"
          );
        }, 3e3);
      }
      function cancelThreeSecondReveal(index) {
        clearTimeout(hoverTimer);
        const loader = buttons[index].querySelector(
          ".mg-grow-loader span"
        );
        const loaderWrap = buttons[index].querySelector(
          ".mg-grow-loader"
        );
        loader.style.transition = "none";
        loader.style.width = "0%";
        loaderWrap.classList.remove("opacity-100");
        loaderWrap.classList.add("opacity-0");
      }
      buttons.forEach((button, index) => {
        button.addEventListener("mouseenter", () => {
          setActive(index);
          startThreeSecondReveal(index);
        });
        button.addEventListener("mouseleave", () => {
          cancelThreeSecondReveal(index);
        });
        button.addEventListener("click", () => {
          setActive(index);
        });
      });
      const visual = section.querySelector("#mgGrowVisual");
      visual.addEventListener("mousemove", (event) => {
        if (window.innerWidth < 1024) return;
        const rect = visual.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        image.style.transform = `scale(1.04) translate(${x * -8}px, ${y * -8}px)`;
      });
      visual.addEventListener("mouseleave", () => {
        image.style.transform = "scale(1.025) translate(0,0)";
      });
      setActive(0, false);
    })();
    try {
      (function() {
        const metrics = document.querySelector("#brandMetrics");
        if (!metrics) return;
        const counters = [...metrics.querySelectorAll(".about-metric")];
        let started = false;
        function animateMetrics() {
          if (started) return;
          started = true;
          counters.forEach((item) => {
            const target = Number(item.dataset.target || 0);
            const suffix = item.dataset.suffix || "";
            const number = item.querySelector(".metric-number");
            const duration = 1500;
            const start2 = performance.now();
            function frame(now) {
              const p = Math.min((now - start2) / duration, 1);
              const eased = 1 - Math.pow(1 - p, 3);
              number.textContent = Math.floor(target * eased).toLocaleString("fa-IR") + suffix;
              if (p < 1) requestAnimationFrame(frame);
            }
            requestAnimationFrame(frame);
          });
        }
        const observer = new IntersectionObserver((entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            animateMetrics();
            observer.disconnect();
          }
        }, { threshold: 0.25 });
        observer.observe(metrics);
      })();
    } catch (e) {
      console.error("MERGEN JS [SECTION 16 ABOUT / BRAND STORY \u2014 animated metrics]:", e);
    }
    try {
      const ring = document.getElementById("mgcRing");
      if (ring) {
        let render = function() {
          const idx = (cur % N + N) % N;
          ring.style.setProperty("--rot", -cur * step + "deg");
          cards.forEach((c, i) => {
            const df = Math.abs(i - idx);
            c.dataset.d = Math.min(df, N - df);
          });
          const it = items[idx];
          $2("mgcTitle").textContent = it.t;
          $2("mgcDesc").textContent = it.d;
          $2("mgcBig").textContent = pad(idx + 1);
          $2("mgcMeta").innerHTML = it.m.map((x) => `<span>${x}</span>`).join("");
          $2("mgcCount").textContent = pad(idx + 1) + " / " + pad(N);
          bar.style.transition = "none";
          bar.style.width = "0%";
          requestAnimationFrame(() => requestAnimationFrame(() => {
            bar.style.transition = "width 5.2s linear";
            bar.style.width = "100%";
          }));
        };
        const items = [
          { en: "AURA CONSOLE", t: "\u06A9\u0646\u0633\u0648\u0644 \u0622\u0648\u0631\u0627", d: "\u062E\u0637\u0648\u0637 \u0645\u06CC\u0646\u06CC\u0645\u0627\u0644 \u0648 \u062A\u0646\u0627\u0633\u0628\u0627\u062A \u0638\u0631\u06CC\u0641\u061B \u0646\u0642\u0637\u0647\u200C\u06CC \u06A9\u0627\u0646\u0648\u0646\u06CC \u0648\u0631\u0648\u062F\u06CC \u062E\u0627\u0646\u0647.", m: ["\u0628\u0644\u0648\u0637 \u0637\u0628\u06CC\u0639\u06CC", "\u06F1\u06F6\u06F0 \xD7 \u06F4\u06F0 \xD7 \u06F8\u06F5", "\u06F3 \u06A9\u0634\u0648"], img: "./img/console1.jpg" },
          { en: "NOVA CONSOLE", t: "\u06A9\u0646\u0633\u0648\u0644 \u0646\u0648\u0627", d: "\u0644\u0628\u0647\u200C\u0647\u0627\u06CC \u0646\u0631\u0645 \u0648 \u067E\u0627\u06CC\u0647\u200C\u0647\u0627\u06CC \u0634\u0646\u0627\u0648\u0631 \u0628\u0631\u0627\u06CC \u0641\u0636\u0627\u0647\u0627\u06CC \u0628\u0627\u0632.", m: ["\u06AF\u0631\u062F\u0648\u06CC \u0622\u0645\u0631\u06CC\u06A9\u0627\u06CC\u06CC", "\u06F1\u06F4\u06F0 \xD7 \u06F3\u06F5 \xD7 \u06F8\u06F0", "\u06F2 \u062F\u0631\u0650 \u0631\u06CC\u0644\u06CC"], img: "./img/console2.jpg" },
          { en: "ARCO CONSOLE", t: "\u06A9\u0646\u0633\u0648\u0644 \u0622\u0631\u06A9\u0648", d: "\u0642\u0648\u0633\u200C\u0647\u0627\u06CC \u0645\u0639\u0645\u0627\u0631\u06CC \u0628\u0627 \u0633\u0637\u062D \u0633\u0646\u06AF \u0648 \u0633\u0627\u062E\u062A\u0627\u0631 \u0686\u0648\u0628\u06CC.", m: ["\u0686\u0648\u0628 + \u0633\u0646\u06AF", "\u06F1\u06F8\u06F0 \xD7 \u06F4\u06F0 \xD7 \u06F8\u06F5", "\u06F4 \u06A9\u0634\u0648"], img: "./img/console3.jpg" },
          { en: "LINEA CONSOLE", t: "\u06A9\u0646\u0633\u0648\u0644 \u0644\u06CC\u0646\u06CC\u0627", d: "\u062E\u0637\u06CC\u060C \u0633\u0628\u06A9 \u0648 \u062F\u0642\u06CC\u0642\u061B \u0645\u0646\u0627\u0633\u0628 \u0631\u0627\u0647\u0631\u0648\u0647\u0627\u06CC \u0628\u0627\u0631\u06CC\u06A9.", m: ["MDF \u0644\u0627\u06A9", "\u06F1\u06F2\u06F0 \xD7 \u06F3\u06F0 \xD7 \u06F8\u06F0", "\u06F1 \u06A9\u0634\u0648"], img: "./img/console4.jpg" },
          { en: "ONYX SHOE CABINET", t: "\u062C\u0627\u06A9\u0641\u0634\u06CC \u0627\u0648\u0646\u06CC\u06A9\u0633", d: "\u062C\u0627\u06A9\u0641\u0634\u06CC \u0631\u06CC\u0644\u06CC \u0628\u0627 \u0633\u0637\u062D \u0645\u0627\u062A \u0648 \u062F\u0633\u062A\u06AF\u06CC\u0631\u0647\u200C\u06CC \u067E\u0646\u0647\u0627\u0646.", m: ["\u0645\u0627\u062A", "\u06F9\u06F0 \xD7 \u06F3\u06F5 \xD7 \u06F1\u06F1\u06F0", "\u06F6 \u062C\u0641\u062A"], img: "./img/console5.jpg" },
          { en: "ATLAS CONSOLE", t: "\u06A9\u0646\u0633\u0648\u0644 \u0627\u0637\u0644\u0633", d: "\u0633\u0637\u062D \u0641\u0644\u0632\u06CC \u0633\u0627\u062A\u0646 \u0628\u0627 \u0628\u062F\u0646\u0647\u200C\u06CC \u0686\u0648\u0628 \u0637\u0628\u06CC\u0639\u06CC.", m: ["\u0641\u0644\u0632 + \u0686\u0648\u0628", "\u06F1\u06F5\u06F0 \xD7 \u06F4\u06F0 \xD7 \u06F8\u06F5", "\u06F2 \u0637\u0628\u0642\u0647"], img: "./img/console6.jpg" }
        ];
        const N = items.length, step = 360 / N;
        let cur = 0, timer = null, sx = null;
        ring.innerHTML = items.map((it, i) => `<article class="mgc-card" data-i="${i}" style="--a:${i * step}deg"><div class="mgc-art" style="${it.img ? "background-image:url('" + it.img + "')" : ""}"></div><span class="mgc-no">${String(i + 1).padStart(2, "0")}</span><b>${it.en}</b></article>`).join("");
        const cards = [...ring.children], $2 = (id) => document.getElementById(id), bar = $2("mgcBar");
        const pad = (n) => String(n).padStart(2, "0");
        const go = (d) => {
          cur += d;
          render();
          restart();
        };
        const restart = () => {
          clearInterval(timer);
          timer = setInterval(() => go(1), 5200);
        };
        $2("mgcNext").addEventListener("click", () => go(1));
        $2("mgcPrev").addEventListener("click", () => go(-1));
        cards.forEach((c) => c.addEventListener("click", () => {
          const i = +c.dataset.i, idx = (cur % N + N) % N;
          let d = i - idx;
          if (d > N / 2) d -= N;
          if (d < -N / 2) d += N;
          if (d) go(d);
        }));
        const stage = $2("mgcStage");
        stage.addEventListener("pointerdown", (e) => {
          sx = e.clientX;
        });
        window.addEventListener("pointerup", (e) => {
          if (sx === null) return;
          const dx = e.clientX - sx;
          sx = null;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        });
        stage.addEventListener("pointermove", (e) => {
          const r = stage.getBoundingClientRect();
          ring.style.setProperty("--tilt", -5 + ((e.clientY - r.top) / r.height - 0.5) * -6 + "deg");
        });
        document.addEventListener("keydown", (e) => {
          const r = stage.getBoundingClientRect();
          if (r.top < innerHeight && r.bottom > 0) {
            if (e.key === "ArrowRight") go(-1);
            if (e.key === "ArrowLeft") go(1);
          }
        });
        render();
        restart();
      }
    } catch (e) {
      console.error("MERGEN JS [SECTION 16B CONSOLE SLIDER]:", e);
    }
    try {
      document.querySelectorAll(".faq-q").forEach((q) => q.onclick = () => {
        const item = q.parentElement;
        document.querySelectorAll(".faq-item").forEach((x) => {
          if (x !== item) x.classList.remove("open");
        });
        item.classList.toggle("open");
      });
    } catch (e) {
      console.error("MERGEN JS [SECTION 17 FAQ]:", e);
    }
    try {
      (() => {
        const f = document.querySelector(".mergen-footer");
        if (!f) return;
        const plan = f.querySelector(".plan");
        const rooms = [...f.querySelectorAll(".room")];
        rooms.forEach((r) => {
          r.addEventListener("mouseenter", () => {
            f.classList.add("room-focus");
            rooms.forEach((x) => x.classList.toggle("is-hovered", x === r));
          });
          r.addEventListener("mouseleave", () => {
            f.classList.remove("room-focus");
            rooms.forEach((x) => x.classList.remove("is-hovered"));
          });
        });
        plan.addEventListener("mousemove", (e) => {
          const b = plan.getBoundingClientRect();
          const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
          rooms.forEach((r, i) => {
            const dx = x * (i % 3 - 1) * 10, dy = y * (i % 2 - 0.5) * 8;
            r.style.transform = `translate3d(${dx}px,${dy}px,0)`;
          });
        });
        plan.addEventListener("mouseleave", () => rooms.forEach((r) => r.style.transform = ""));
      })();
    } catch (e) {
      console.error("MERGEN JS [SECTION 18 FOOTER \u2014 \u0627\u0641\u06A9\u062A \u0647\u0627\u0648\u0631 \u0646\u0642\u0634\u0647 \u0627\u062A\u0627\u0642\u200C\u0647\u0627]:", e);
    }
    try {
      (() => {
        const q = (s) => document.querySelector(s);
        const qa = (s) => document.querySelectorAll(s);
        const map = q("[data-map]"), addr = q("[data-map-addr]"), go = q("[data-map-go]");
        qa("[data-map-tab]").forEach((tab) => tab.addEventListener("click", () => {
          qa("[data-map-tab]").forEach((t) => t.setAttribute("aria-selected", t === tab));
          const place = encodeURIComponent(tab.dataset.q);
          map.src = `https://maps.google.com/maps?q=${place}&output=embed`;
          go.href = `https://www.google.com/maps/search/?api=1&query=${place}`;
          addr.textContent = tab.dataset.t;
        }));
        const more = q("[data-social-more]"), btn = q("[data-social-btn]");
        btn?.addEventListener("click", () => {
          const open = more.dataset.open !== "true";
          more.dataset.open = open;
          btn.setAttribute("aria-expanded", open);
          btn.textContent = open ? "\u2212" : "+\u06F1\u06F2";
        });
        qa("[data-acc] > button").forEach((b) => b.addEventListener("click", () => {
          if (window.innerWidth > 900) return;
          const col = b.parentElement;
          col.dataset.open = col.dataset.open !== "true";
        }));
        q("[data-join]")?.addEventListener("submit", (e) => {
          e.preventDefault();
          e.target.querySelector("button").textContent = "\u062B\u0628\u062A \u0634\u062F \u2713";
          e.target.reset();
        });
      })();
    } catch (e) {
      console.error("MERGEN JS [SECTION 18b FOOTER]:", e);
    }
  }
  var init_home = __esm({
    "src/site/pages/home.js"() {
      init_core();
    }
  });

  // src/site/entries/home.js
  var require_home = __commonJS({
    "src/site/entries/home.js"() {
      init_core();
      init_home();
      start(home_default, "home");
    }
  });
  require_home();
})();
