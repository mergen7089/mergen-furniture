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

  // src/site/pages/register.js
  function register_default() {
    try {
      const root = document.documentElement;
      const saved = localStorage.getItem("mergen-theme");
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const dark = saved ? saved === "dark" : true;
      root.classList.toggle("dark", dark);
      root.classList.toggle("light", !dark);
      document.querySelectorAll("[data-toggle]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const input = document.getElementById(btn.dataset.toggle);
          input.type = input.type === "password" ? "text" : "password";
          btn.textContent = input.type === "password" ? "\u0646\u0645\u0627\u06CC\u0634" : "\u0645\u062E\u0641\u06CC";
        });
      });
      const password = document.getElementById("password");
      const bars = document.querySelectorAll(".strength");
      password.addEventListener("input", () => {
        const v = password.value;
        let score = 0;
        if (v.length >= 6) score++;
        if (/[A-Z]/.test(v) && /[a-z]/.test(v)) score++;
        if (/\d/.test(v)) score++;
        if (/[^A-Za-z0-9]/.test(v)) score++;
        bars.forEach((b, i) => b.style.background = i < score ? "#79D6AA" : "rgba(255,255,255,.10)");
      });
      document.getElementById("registerForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const toast = document.getElementById("toast");
        if (password.value !== document.getElementById("confirmPassword").value) {
          toast.textContent = "\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0648 \u062A\u06A9\u0631\u0627\u0631 \u0622\u0646 \u06CC\u06A9\u0633\u0627\u0646 \u0646\u06CC\u0633\u062A.";
        } else {
          toast.textContent = "\u0627\u06CC\u0646 \u0646\u0633\u062E\u0647 \u0646\u0645\u0627\u06CC\u0634\u06CC \u0627\u0633\u062A\u061B \u0641\u0631\u0645 \u0622\u0645\u0627\u062F\u0647 \u0627\u062A\u0635\u0627\u0644 \u0628\u0647 \u0628\u06A9\u200C\u0627\u0646\u062F \u0645\u0631\u06AF\u0646 \u0627\u0633\u062A.";
        }
        toast.classList.remove("opacity-0", "translate-y-8");
        setTimeout(() => toast.classList.add("opacity-0", "translate-y-8"), 3200);
      });
    } catch (e) {
      console.error("MERGEN JS [PAGE register]:", e);
    }
  }
  var init_register = __esm({
    "src/site/pages/register.js"() {
    }
  });

  // src/site/entries/register.js
  var require_register = __commonJS({
    "src/site/entries/register.js"() {
      init_core();
      init_register();
      start(register_default, "register");
    }
  });
  require_register();
})();
