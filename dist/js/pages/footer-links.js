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

  // src/site/pages/footer-links.js
  function footer_links_default() {
    try {
      let run = function() {
        const pb = $("#pb"), pt = $("#pt");
        pb.style.transition = "none";
        pb.style.width = "0";
        pt.textContent = "\u06F0\u066A \u0627\u0646\u062C\u0627\u0645 \u0634\u062F\u0647";
        requestAnimationFrame(() => requestAnimationFrame(() => {
          pb.style.transition = "";
          pb.style.width = PCT + "%";
          let n = 0;
          const t = setInterval(() => {
            n += 2;
            if (n >= PCT) {
              n = PCT;
              clearInterval(t);
            }
            pt.textContent = fa(n) + "\u066A \u0627\u0646\u062C\u0627\u0645 \u0634\u062F\u0647";
          }, 30);
        }));
      };
      const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], fa = (n) => n.toLocaleString("fa"), root = document.documentElement;
      root.dataset.theme = root.classList.contains("dark") ? "dark" : "light";
      $("#th").onclick = () => {
        const t = root.dataset.theme === "dark" ? "light" : "dark";
        root.dataset.theme = t;
        root.classList.toggle("dark", t === "dark");
        try {
          localStorage.setItem("mergen-theme", t);
        } catch (e) {
        }
      };
      const TERMS = [["\u0645\u0642\u062F\u0645\u0647 \u0648 \u067E\u0630\u06CC\u0631\u0634 \u0634\u0631\u0627\u06CC\u0637", "\u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0648\u0628\u200C\u0633\u0627\u06CC\u062A \u0648 \u062B\u0628\u062A \u0633\u0641\u0627\u0631\u0634 \u0628\u0647 \u0645\u0639\u0646\u06CC \u067E\u0630\u06CC\u0631\u0634 \u0627\u06CC\u0646 \u0634\u0631\u0627\u06CC\u0637 \u0627\u0633\u062A. \u0645\u0631\u06AF\u0646 \u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u062F \u062F\u0631 \u0635\u0648\u0631\u062A \u0646\u06CC\u0627\u0632 \u0634\u0631\u0627\u06CC\u0637 \u0631\u0627 \u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u06A9\u0646\u062F \u0648 \u0646\u0633\u062E\u0647 \u062C\u062F\u06CC\u062F \u062F\u0631 \u0647\u0645\u06CC\u0646 \u0635\u0641\u062D\u0647 \u0645\u0646\u062A\u0634\u0631 \u0645\u06CC\u200C\u0634\u0648\u062F."], ["\u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC", "\u0646\u06AF\u0647\u062F\u0627\u0631\u06CC \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0648\u0631\u0648\u062F \u0628\u0631 \u0639\u0647\u062F\u0647 \u06A9\u0627\u0631\u0628\u0631 \u0627\u0633\u062A. \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0648\u0627\u0631\u062F\u0634\u062F\u0647 \u0628\u0627\u06CC\u062F \u0635\u062D\u06CC\u062D \u0628\u0627\u0634\u062F \u062A\u0627 \u0647\u0645\u0627\u0647\u0646\u06AF\u06CC \u0627\u0631\u0633\u0627\u0644 \u0648 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u0628\u062F\u0648\u0646 \u0645\u0634\u06A9\u0644 \u0627\u0646\u062C\u0627\u0645 \u0634\u0648\u062F."], ["\u0633\u0641\u0627\u0631\u0634\u200C\u0647\u0627 \u0648 \u0642\u06CC\u0645\u062A\u200C\u0647\u0627", "\u0633\u0641\u0627\u0631\u0634 \u067E\u0633 \u0627\u0632 \u062A\u0623\u06CC\u06CC\u062F \u0646\u0647\u0627\u06CC\u06CC \u0648 \u062F\u0631\u06CC\u0627\u0641\u062A \u067E\u06CC\u0634\u200C\u067E\u0631\u062F\u0627\u062E\u062A \u0648\u0627\u0631\u062F \u062A\u0648\u0644\u06CC\u062F \u0645\u06CC\u200C\u0634\u0648\u062F. \u0642\u06CC\u0645\u062A\u200C\u0647\u0627 \u0645\u0645\u06A9\u0646 \u0627\u0633\u062A \u0628\u0633\u062A\u0647 \u0628\u0647 \u062A\u063A\u06CC\u06CC\u0631 \u0645\u062A\u0631\u06CC\u0627\u0644 \u0628\u0647\u200C\u0631\u0648\u0632 \u0634\u0648\u0646\u062F\u060C \u0627\u0645\u0627 \u0642\u06CC\u0645\u062A \u0633\u0641\u0627\u0631\u0634 \u062A\u0623\u06CC\u06CC\u062F\u0634\u062F\u0647 \u062A\u063A\u06CC\u06CC\u0631 \u0646\u0645\u06CC\u200C\u06A9\u0646\u062F."], ["\u067E\u0631\u062F\u0627\u062E\u062A", "\u067E\u0631\u062F\u0627\u062E\u062A \u0627\u0632 \u0637\u0631\u06CC\u0642 \u062F\u0631\u06AF\u0627\u0647 \u0627\u0645\u0646 \u0628\u0627\u0646\u06A9\u06CC \u0627\u0646\u062C\u0627\u0645 \u0645\u06CC\u200C\u0634\u0648\u062F. \u062C\u0632\u0626\u06CC\u0627\u062A \u0627\u0642\u0633\u0627\u0637 \u06CC\u0627 \u067E\u06CC\u0634\u200C\u067E\u0631\u062F\u0627\u062E\u062A \u062F\u0631 \u0645\u0631\u062D\u0644\u0647 \u062B\u0628\u062A \u0633\u0641\u0627\u0631\u0634 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F."], ["\u0645\u0627\u0644\u06A9\u06CC\u062A \u0645\u062D\u062A\u0648\u0627", "\u062A\u0635\u0627\u0648\u06CC\u0631\u060C \u0637\u0631\u062D\u200C\u0647\u0627\u060C \u0644\u0648\u06AF\u0648 \u0648 \u0645\u062A\u0646\u200C\u0647\u0627\u06CC \u0633\u0627\u06CC\u062A \u0645\u062A\u0639\u0644\u0642 \u0628\u0647 \u0645\u0631\u06AF\u0646 \u0627\u0633\u062A \u0648 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0622\u0646\u200C\u0647\u0627 \u0628\u062F\u0648\u0646 \u0645\u062C\u0648\u0632 \u06A9\u062A\u0628\u06CC \u0645\u0645\u0646\u0648\u0639 \u0627\u0633\u062A."], ["\u0645\u0633\u0626\u0648\u0644\u06CC\u062A\u200C\u0647\u0627", "\u0645\u0631\u06AF\u0646 \u062F\u0631 \u0642\u0628\u0627\u0644 \u06A9\u06CC\u0641\u06CC\u062A \u0633\u0627\u062E\u062A \u0648 \u0627\u0631\u0633\u0627\u0644 \u0645\u0633\u0626\u0648\u0644 \u0627\u0633\u062A \u0648 \u06A9\u0627\u0631\u0628\u0631 \u0645\u0648\u0638\u0641 \u0627\u0633\u062A \u0645\u062D\u0635\u0648\u0644 \u0631\u0627 \u0645\u0637\u0627\u0628\u0642 \u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u062F."]];
      const RET = [["\u0645\u0647\u0644\u062A \u0645\u0631\u062C\u0648\u0639\u06CC", "\u06F7 \u0631\u0648\u0632 \u067E\u0633 \u0627\u0632 \u062A\u062D\u0648\u06CC\u0644", "\u062F\u0631 \u0635\u0648\u0631\u062A \u0645\u063A\u0627\u06CC\u0631\u062A \u0645\u062D\u0635\u0648\u0644 \u0628\u0627 \u0633\u0641\u0627\u0631\u0634 \u06CC\u0627 \u0648\u062C\u0648\u062F \u0627\u06CC\u0631\u0627\u062F \u0633\u0627\u062E\u062A\u060C \u062A\u0627 \u06F7 \u0631\u0648\u0632 \u067E\u0633 \u0627\u0632 \u062A\u062D\u0648\u06CC\u0644 \u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u06CC\u062F \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0645\u0631\u062C\u0648\u0639\u06CC \u062B\u0628\u062A \u06A9\u0646\u06CC\u062F."], ["\u06A9\u0627\u0644\u0627\u06CC \u0622\u0633\u06CC\u0628\u200C\u062F\u06CC\u062F\u0647", "\u062C\u0628\u0631\u0627\u0646 \u0633\u0631\u06CC\u0639", "\u0627\u06AF\u0631 \u0645\u062D\u0635\u0648\u0644 \u0647\u0646\u06AF\u0627\u0645 \u062D\u0645\u0644 \u0622\u0633\u06CC\u0628 \u062F\u06CC\u062F\u0647 \u0628\u0627\u0634\u062F\u060C \u0628\u0627 \u0627\u0631\u0633\u0627\u0644 \u0639\u06A9\u0633\u060C \u062A\u0639\u0648\u06CC\u0636 \u06CC\u0627 \u062A\u0639\u0645\u06CC\u0631 \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0627\u0646\u062C\u0627\u0645 \u0645\u06CC\u200C\u0634\u0648\u062F."], ["\u0645\u062D\u0635\u0648\u0644\u0627\u062A \u0633\u0641\u0627\u0631\u0634\u06CC", "\u0634\u0631\u0627\u06CC\u0637 \u0648\u06CC\u0698\u0647", "\u0645\u062D\u0635\u0648\u0644\u0627\u062A \u0628\u0627 \u0627\u0628\u0639\u0627\u062F \u06CC\u0627 \u0631\u0646\u06AF \u0633\u0641\u0627\u0631\u0634\u06CC \u0645\u0631\u062C\u0648\u0639 \u0646\u0645\u06CC\u200C\u0634\u0648\u0646\u062F\u060C \u0645\u06AF\u0631 \u0627\u06CC\u0646\u06A9\u0647 \u0628\u0627 \u0633\u0641\u0627\u0631\u0634 \u062B\u0628\u062A\u200C\u0634\u062F\u0647 \u0645\u063A\u0627\u06CC\u0631\u062A \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u0646\u062F."], ["\u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A \u0648\u062C\u0647", "\u06F5 \u062A\u0627 \u06F7 \u0631\u0648\u0632 \u06A9\u0627\u0631\u06CC", "\u067E\u0633 \u0627\u0632 \u062A\u0623\u06CC\u06CC\u062F \u06A9\u0627\u0631\u0634\u0646\u0627\u0633\u060C \u0645\u0628\u0644\u063A \u0628\u0647 \u0647\u0645\u0627\u0646 \u0631\u0648\u0634 \u067E\u0631\u062F\u0627\u062E\u062A \u0628\u0631\u06AF\u0631\u062F\u0627\u0646\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F."], ["\u0636\u0645\u0627\u0646\u062A \u0633\u0627\u062E\u062A", "\u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u06A9\u062A\u0628\u06CC", "\u0647\u0631 \u0645\u062D\u0635\u0648\u0644 \u0628\u0627 \u0636\u0645\u0627\u0646\u062A\u200C\u0646\u0627\u0645\u0647 \u06A9\u062A\u0628\u06CC \u062A\u062D\u0648\u06CC\u0644 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F \u0648 \u0627\u06CC\u0631\u0627\u062F\u0647\u0627\u06CC \u0633\u0627\u062E\u062A \u062F\u0631 \u062F\u0648\u0631\u0647 \u0636\u0645\u0627\u0646\u062A \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0631\u0641\u0639 \u0645\u06CC\u200C\u0634\u0648\u062F."], ["\u062B\u0628\u062A \u062F\u0631\u062E\u0648\u0627\u0633\u062A", "\u06F3 \u0645\u0631\u062D\u0644\u0647 \u0633\u0627\u062F\u0647", "\u06F1) \u0648\u0631\u0648\u062F \u0628\u0647 \u062D\u0633\u0627\u0628  \u06F2) \u062B\u0628\u062A \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0647\u0645\u0631\u0627\u0647 \u0639\u06A9\u0633  \u06F3) \u0647\u0645\u0627\u0647\u0646\u06AF\u06CC \u06A9\u0627\u0631\u0634\u0646\u0627\u0633 \u0628\u0631\u0627\u06CC \u0628\u0627\u0632\u062F\u06CC\u062F \u06CC\u0627 \u062C\u0645\u0639\u200C\u0622\u0648\u0631\u06CC."]];
      const SHIP = [["\u0627\u0631\u0633\u0627\u0644 \u062A\u0647\u0631\u0627\u0646", "\u0628\u0647\u200C\u0635\u0648\u0631\u062A \u0627\u062E\u062A\u0635\u0627\u0635\u06CC \u0648 \u0628\u0627 \u062E\u0648\u062F\u0631\u0648\u06CC \u0645\u0628\u0644\u0645\u0627\u0646\u200C\u0628\u0631 \u0627\u0646\u062C\u0627\u0645 \u0645\u06CC\u200C\u0634\u0648\u062F\u060C \u0647\u0645\u0631\u0627\u0647 \u0628\u0627 \u062A\u06CC\u0645 \u0686\u06CC\u062F\u0645\u0627\u0646.", "\u06F2 \u062A\u0627 \u06F4 \u0631\u0648\u0632 \u06A9\u0627\u0631\u06CC"], ["\u0627\u0631\u0633\u0627\u0644 \u0634\u0647\u0631\u0633\u062A\u0627\u0646\u200C\u0647\u0627", "\u0628\u0627 \u062D\u0645\u0644 \u0628\u06CC\u0645\u0647\u200C\u0634\u062F\u0647 \u0648 \u0628\u0633\u062A\u0647\u200C\u0628\u0646\u062F\u06CC \u0686\u0646\u062F\u0644\u0627\u06CC\u0647 \u0628\u0647 \u0633\u0631\u0627\u0633\u0631 \u06A9\u0634\u0648\u0631 \u0627\u0631\u0633\u0627\u0644 \u0645\u06CC\u200C\u0634\u0648\u062F.", "\u06F4 \u062A\u0627 \u06F9 \u0631\u0648\u0632 \u06A9\u0627\u0631\u06CC"], ["\u0646\u0635\u0628 \u0648 \u0686\u06CC\u062F\u0645\u0627\u0646", "\u062A\u06CC\u0645 \u0645\u0631\u06AF\u0646 \u0645\u062D\u0635\u0648\u0644 \u0631\u0627 \u062F\u0631 \u0645\u062D\u0644 \u0646\u0635\u0628 \u0648 \u062A\u0631\u0627\u0632 \u0645\u06CC\u200C\u06A9\u0646\u062F \u0648 \u0628\u0633\u062A\u0647\u200C\u0628\u0646\u062F\u06CC \u0631\u0627 \u062C\u0645\u0639 \u0645\u06CC\u200C\u0628\u0631\u062F.", "\u0631\u0627\u06CC\u06AF\u0627\u0646 \u062F\u0631 \u062A\u0647\u0631\u0627\u0646"], ["\u0628\u0633\u062A\u0647\u200C\u0628\u0646\u062F\u06CC \u0648\u06CC\u0698\u0647", "\u0642\u0637\u0639\u0627\u062A \u0628\u0627 \u0641\u0648\u0645\u060C \u06AF\u0648\u0634\u0647\u200C\u06AF\u06CC\u0631 \u0648 \u06A9\u0627\u0631\u062A\u0646 \u062A\u0642\u0648\u06CC\u062A\u200C\u0634\u062F\u0647 \u0628\u0633\u062A\u0647\u200C\u0628\u0646\u062F\u06CC \u0645\u06CC\u200C\u0634\u0648\u0646\u062F \u062A\u0627 \u0628\u06CC\u200C\u0646\u0642\u0635 \u0628\u0631\u0633\u0646\u062F.", "\u0634\u0627\u0645\u0644 \u0647\u0645\u0647 \u0633\u0641\u0627\u0631\u0634\u200C\u0647\u0627"]];
      const PRIV = [["\u062C\u0645\u0639\u200C\u0622\u0648\u0631\u06CC \u062D\u062F\u0627\u0642\u0644\u06CC", "\u0641\u0642\u0637 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0644\u0627\u0632\u0645 \u0628\u0631\u0627\u06CC \u0627\u0631\u0633\u0627\u0644 \u0648 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A \u0645\u06CC\u200C\u0634\u0648\u062F."], ["\u0639\u062F\u0645 \u0641\u0631\u0648\u0634 \u0627\u0637\u0644\u0627\u0639\u0627\u062A", "\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0634\u0645\u0627 \u0647\u0631\u06AF\u0632 \u0628\u0647 \u0627\u0634\u062E\u0627\u0635 \u062B\u0627\u0644\u062B \u0641\u0631\u0648\u062E\u062A\u0647 \u0646\u0645\u06CC\u200C\u0634\u0648\u062F."], ["\u067E\u0631\u062F\u0627\u062E\u062A \u0627\u0645\u0646", "\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u06A9\u0627\u0631\u062A \u062F\u0631 \u062F\u0631\u06AF\u0627\u0647 \u0628\u0627\u0646\u06A9\u06CC \u062B\u0628\u062A \u0645\u06CC\u200C\u0634\u0648\u062F \u0648 \u062F\u0631 \u0627\u062E\u062A\u06CC\u0627\u0631 \u0645\u0627 \u0646\u06CC\u0633\u062A."], ["\u06A9\u0646\u062A\u0631\u0644 \u0628\u0627 \u0634\u0645\u0627", "\u0647\u0631 \u0632\u0645\u0627\u0646 \u0628\u062E\u0648\u0627\u0647\u06CC\u062F \u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u06CC\u062F \u062D\u0630\u0641 \u06CC\u0627 \u0648\u06CC\u0631\u0627\u06CC\u0634 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0631\u0627 \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u06A9\u0646\u06CC\u062F."]];
      const STEPS = [["\u062B\u0628\u062A \u0633\u0641\u0627\u0631\u0634", 0], ["\u062A\u0623\u06CC\u06CC\u062F \u0648 \u067E\u0631\u062F\u0627\u062E\u062A", 0], ["\u0633\u0627\u062E\u062A \u062F\u0631 \u06A9\u0627\u0631\u06AF\u0627\u0647", 0], ["\u06A9\u0646\u062A\u0631\u0644 \u06A9\u06CC\u0641\u06CC\u062A", 2], ["\u0622\u0645\u0627\u062F\u0647\u200C\u0633\u0627\u0632\u06CC \u0648 \u0627\u0631\u0633\u0627\u0644", 4], ["\u062A\u062D\u0648\u06CC\u0644 \u0648 \u0646\u0635\u0628", 6]], CUR = 3, PCT = 58;
      $("#tq").innerHTML = TERMS.map((x, i) => `<div class="q"><button><i>${fa(i + 1).padStart(2, "\u06F0")}</i>${x[0]}</button><div><p>${x[1]}</p></div></div>`).join("");
      $$(".q button").forEach((b) => b.onclick = () => {
        const q = b.parentElement, o = q.classList.contains("open");
        $$(".q").forEach((e) => e.classList.remove("open"));
        if (!o) q.classList.add("open");
      });
      $("#rt").innerHTML = RET.map((x, i) => `<button class="cd" data-i="${i}"><b>${x[0]}</b><small>${x[1]}</small></button>`).join("");
      const md = $("#md"), close = () => md.classList.remove("on");
      $$("#rt .cd").forEach((b) => b.onclick = () => {
        const x = RET[b.dataset.i];
        $("#mt").textContent = x[0];
        $("#mp").textContent = x[2];
        md.classList.add("on");
      });
      md.onclick = (e) => {
        if (e.target === md) close();
      };
      $("#mc").onclick = close;
      addEventListener("keydown", (e) => e.key === "Escape" && close());
      $("#sl").innerHTML = SHIP.map((x, i) => `<button class="cd" data-i="${i}"><b>${x[0]}</b><small>${x[2]}</small></button>`).join("");
      $$("#sl .cd").forEach((b) => b.onclick = () => {
        $$("#sl .cd").forEach((e) => e.classList.remove("on"));
        b.classList.add("on");
        const x = SHIP[b.dataset.i];
        $("#sg").innerHTML = `<div class="drop"><h3>${x[0]}</h3><p>${x[1]}</p><b>${x[2]}</b></div>`;
      });
      $("#pv").innerHTML = PRIV.map((x, i) => `<button class="flip" type="button" aria-pressed="false"><span class="flip-inner"><span class="flip-face flip-front"><span class="accent">${fa(i + 1)}</span><b>${x[0]}</b><span class="hint">\u0628\u0631\u0627\u06CC \u062F\u06CC\u062F\u0646 \u062A\u0648\u0636\u06CC\u062D\u0627\u062A \u2190 \u06A9\u0644\u06CC\u06A9 \u06A9\u0646\u06CC\u062F</span></span><span class="flip-face flip-back"><small>PRIVACY / ${String(i + 1).padStart(2, "0")}</small><p>${x[1]}</p><span style="font-size:9px;opacity:.72;position:relative;z-index:1">\u0628\u0631\u0627\u06CC \u0628\u0627\u0632\u06AF\u0634\u062A \u062F\u0648\u0628\u0627\u0631\u0647 \u06A9\u0644\u06CC\u06A9 \u06A9\u0646\u06CC\u062F</span></span></span></button>`).join("");
      $$("#pv .flip").forEach((b) => b.addEventListener("click", () => {
        const inner = $(".flip-inner", b);
        const on = b.classList.toggle("on");
        b.setAttribute("aria-pressed", on ? "true" : "false");
        inner.style.transform = on ? "rotateY(180deg)" : "rotateY(0deg)";
        inner.style.webkitTransform = on ? "rotateY(180deg)" : "rotateY(0deg)";
        inner.setAttribute("data-flipped", on ? "true" : "false");
      }));
      $("#stp").innerHTML = STEPS.map((s, i) => `<div class="s ${i < CUR ? "d" : i == CUR ? "c" : ""}" data-tip="${i < CUR ? "\u062A\u06A9\u0645\u06CC\u0644 \u0634\u062F \u2713" : i == CUR ? "\u062F\u0631 \u062D\u0627\u0644 \u0627\u0646\u062C\u0627\u0645 \xB7 \u062D\u062F\u0648\u062F " + fa(s[1]) + " \u0631\u0648\u0632 \u062A\u0627 \u067E\u0627\u06CC\u0627\u0646 \u0627\u06CC\u0646 \u0645\u0631\u062D\u0644\u0647" : "\u062D\u062F\u0648\u062F " + fa(s[1]) + " \u0631\u0648\u0632 \u062A\u0627 \u0627\u06CC\u0646 \u0645\u0631\u062D\u0644\u0647"}">${s[0]}</div>`).join("");
      $("#tf").onsubmit = (e) => {
        e.preventDefault();
        $("#cd").textContent = $("#tc").value.trim() || "MG-1405-2048";
        run();
      };
      $("#in2").onmousemove = (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", e.clientX - r.left + "px");
        e.currentTarget.style.setProperty("--my", e.clientY - r.top + "px");
      };
      let ran = 0;
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        $$("nav a").forEach((a) => a.classList.toggle("on", a.hash === "#" + e.target.id));
        if (e.target.id === "ordertracking" && !ran) {
          ran = 1;
          run();
        }
        if (e.target.id === "about") $$("[data-n]", e.target).forEach((b) => {
          if (b.done) return;
          b.done = 1;
          const N = +b.dataset.n;
          let n = 0;
          const t = setInterval(() => {
            n += Math.ceil(N / 40);
            if (n >= N) {
              n = N;
              clearInterval(t);
            }
            b.textContent = fa(n);
          }, 35);
        });
      }), { threshold: 0.35 });
      $$("section").forEach((s) => io.observe(s));
      addEventListener("load", () => {
        const e = location.hash && document.getElementById(location.hash.slice(1));
        if (e) setTimeout(() => e.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      });
      const goHash = () => {
        try {
          if (location.hash) {
            const el = document.querySelector(location.hash);
            if (el) el.scrollIntoView({ block: "start" });
          }
        } catch (e) {
        }
      };
      goHash();
      window.addEventListener("load", goHash);
      window.addEventListener("hashchange", goHash);
    } catch (e) {
      console.error("MERGEN JS [PAGE footer-links]:", e);
    }
  }
  var init_footer_links = __esm({
    "src/site/pages/footer-links.js"() {
    }
  });

  // src/site/entries/footer-links.js
  var require_footer_links = __commonJS({
    "src/site/entries/footer-links.js"() {
      init_core();
      init_footer_links();
      start(footer_links_default, "footer-links");
    }
  });
  require_footer_links();
})();
