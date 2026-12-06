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

  // src/site/pages/baby-collection.js
  function baby_collection_default() {
    try {
      let renderStage = function(i, restart = true) {
        currentStage = i;
        const s = stages[i];
        buttons.forEach((b, n) => b.classList.toggle("active", n === i));
        roomImage.classList.add("switching");
        setTimeout(() => {
          roomImage.src = s.image;
          roomAge.textContent = s.age;
          roomTitle.textContent = s.title;
          roomTag.textContent = s.tag;
          roomDescription.textContent = s.description;
          stageCounter.textContent = s.counter;
          roomPieces.innerHTML = s.pieces.map((p) => '<span class="rounded-full border border-white/[.09] px-3 py-2 text-[10px] text-[#aab6af]">' + p + "</span>").join("");
          roomImage.classList.remove("switching");
        }, 300);
        if (restart) startAuto();
      }, startAuto = function() {
        clearInterval(autoTimer);
        autoTimer = setInterval(() => renderStage((currentStage + 1) % stages.length, false), 7e3);
      }, renderHero = function(i) {
        const s = stages[i];
        heroImage.style.opacity = "0";
        heroImage.style.filter = "blur(4px)";
        setTimeout(() => {
          heroImage.src = s.image;
          heroCounter.textContent = "ROOM 0" + (i + 1) + " / 04";
          heroAge.textContent = s.age;
          heroStage.textContent = s.title;
          heroImage.style.opacity = "1";
          heroImage.style.filter = "blur(0)";
        }, 350);
      }, startHero = function() {
        let i = 0;
        clearInterval(heroTimer);
        heroTimer = setInterval(() => {
          i = (i + 1) % stages.length;
          renderHero(i);
        }, 6e3);
      };
      const stages = [
        { age: "\u06F0 \u2014 \u06F2 \u0633\u0627\u0644", title: "\u0627\u0648\u0644\u06CC\u0646 \u067E\u0646\u0627\u0647", tag: "\u0627\u0645\u0646\u06CC\u062A / \u0622\u0631\u0627\u0645\u0634 / \u0646\u0638\u0645", counter: "\u06F0\u06F1 / \u06F0\u06F4", image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=1800&q=85", description: "\u0627\u0648\u0644\u06CC\u0646 \u0627\u062A\u0627\u0642 \u0628\u0627\u06CC\u062F \u0622\u0631\u0627\u0645\u060C \u0627\u0645\u0646 \u0648 \u0645\u0646\u0638\u0645 \u0628\u0627\u0634\u062F. \u0647\u0645\u0647\u200C\u0686\u06CC\u0632 \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0648\u0627\u0644\u062F\u06CC\u0646 \u0642\u0631\u0627\u0631 \u0645\u06CC\u200C\u06AF\u06CC\u0631\u062F \u0648 \u0641\u0636\u0627\u06CC \u06A9\u0648\u062F\u06A9 \u0628\u0631\u0627\u06CC \u0627\u0633\u062A\u0631\u0627\u062D\u062A \u0648 \u0631\u0634\u062F \u0622\u0632\u0627\u062F \u0645\u06CC\u200C\u0645\u0627\u0646\u062F.", pieces: ["\u062A\u062E\u062A \u0646\u0648\u0632\u0627\u062F", "\u06A9\u0645\u062F", "\u062F\u0631\u0627\u0648\u0631", "\u0645\u06CC\u0632 \u062A\u0639\u0648\u06CC\u0636"] },
        { age: "\u06F2 \u2014 \u06F5 \u0633\u0627\u0644", title: "\u062F\u0646\u06CC\u0627\u06CC \u0628\u0627\u0632\u06CC", tag: "\u0628\u0627\u0632\u06CC / \u06A9\u0634\u0641 / \u0627\u0633\u062A\u0642\u0644\u0627\u0644", counter: "\u06F0\u06F2 / \u06F0\u06F4", image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=1800&q=85", description: "\u06A9\u0648\u062F\u06A9 \u062D\u0627\u0644\u0627 \u0628\u06CC\u0634\u062A\u0631 \u062D\u0631\u06A9\u062A \u0645\u06CC\u200C\u06A9\u0646\u062F \u0648 \u062F\u0646\u06CC\u0627 \u0631\u0627 \u06A9\u0634\u0641 \u0645\u06CC\u200C\u06A9\u0646\u062F. \u0641\u0636\u0627\u06CC \u0628\u0627\u0632\u06CC\u060C \u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC \u0628\u06CC\u0634\u062A\u0631 \u0648 \u0645\u0628\u0644\u0645\u0627\u0646 \u062F\u0631 \u0627\u0646\u062F\u0627\u0632\u0647 \u0645\u0646\u0627\u0633\u0628 \u0627\u0648 \u0628\u0647 \u0627\u062A\u0627\u0642 \u0627\u0636\u0627\u0641\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F.", pieces: ["\u062A\u062E\u062A \u06A9\u0648\u062F\u06A9", "\u06A9\u0645\u062F", "\u062F\u0631\u0627\u0648\u0631", "\u0645\u06CC\u0632 \u06A9\u0648\u062F\u06A9", "\u0635\u0646\u062F\u0644\u06CC \u06A9\u0648\u062F\u06A9", "\u0634\u0644\u0641"] },
        { age: "\u06F5 \u2014 \u06F8 \u0633\u0627\u0644", title: "\u062F\u0646\u06CC\u0627\u06CC \u06CC\u0627\u062F\u06AF\u06CC\u0631\u06CC", tag: "\u062A\u0645\u0631\u06A9\u0632 / \u062E\u0644\u0627\u0642\u06CC\u062A / \u0631\u0634\u062F", counter: "\u06F0\u06F3 / \u06F0\u06F4", image: "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?auto=format&fit=crop&w=1800&q=85", description: "\u0648\u0642\u062A \u0622\u0646 \u0627\u0633\u062A \u06A9\u0647 \u0627\u062A\u0627\u0642 \u06CC\u06A9 \u0641\u0636\u0627\u06CC \u0648\u0627\u0642\u0639\u06CC \u0628\u0631\u0627\u06CC \u06CC\u0627\u062F\u06AF\u06CC\u0631\u06CC \u0647\u0645 \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F. \u0645\u06CC\u0632 \u0645\u0637\u0627\u0644\u0639\u0647\u060C \u06A9\u062A\u0627\u0628\u062E\u0627\u0646\u0647 \u0648 \u0641\u0636\u0627\u0647\u0627\u06CC \u0633\u0627\u0632\u0645\u0627\u0646\u200C\u06CC\u0627\u0641\u062A\u0647 \u0648\u0627\u0631\u062F \u0633\u06CC\u0633\u062A\u0645 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F.", pieces: ["\u062A\u062E\u062A", "\u06A9\u0645\u062F", "\u062F\u0631\u0627\u0648\u0631", "\u0645\u06CC\u0632 \u0645\u0637\u0627\u0644\u0639\u0647", "\u06A9\u062A\u0627\u0628\u062E\u0627\u0646\u0647", "\u0634\u0644\u0641"] },
        { age: "\u06F8 \u2014 \u06F1\u06F2 \u0633\u0627\u0644", title: "\u0627\u062A\u0627\u0642 \u062E\u0648\u062F\u0634", tag: "\u0634\u062E\u0635\u06CC\u062A / \u0627\u0646\u062A\u062E\u0627\u0628 / \u0647\u0648\u06CC\u062A", counter: "\u06F0\u06F4 / \u06F0\u06F4", image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=85", description: "\u062F\u0631 \u0627\u06CC\u0646 \u0645\u0631\u062D\u0644\u0647 \u06A9\u0648\u062F\u06A9 \u062F\u06CC\u06AF\u0631 \u0641\u0642\u0637 \u0628\u0647 \u06CC\u06A9 \u0627\u062A\u0627\u0642 \u0646\u06CC\u0627\u0632 \u0646\u062F\u0627\u0631\u062F\u061B \u0628\u0647 \u06CC\u06A9 \u0641\u0636\u0627\u06CC \u0634\u062E\u0635\u06CC \u0646\u06CC\u0627\u0632 \u062F\u0627\u0631\u062F. \u0637\u0631\u0627\u062D\u06CC \u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u062F \u06A9\u0627\u0645\u0644\u0627\u064B \u0628\u0627 \u0633\u0644\u06CC\u0642\u0647\u060C \u0634\u062E\u0635\u06CC\u062A \u0648 \u0633\u0628\u06A9 \u0632\u0646\u062F\u06AF\u06CC \u0627\u0648 \u0647\u0645\u0627\u0647\u0646\u06AF \u0634\u0648\u062F.", pieces: ["\u062A\u062E\u062A \u0628\u0632\u0631\u06AF\u200C\u062A\u0631", "\u06A9\u0645\u062F", "\u062F\u0631\u0627\u0648\u0631", "\u0645\u06CC\u0632 \u0645\u0637\u0627\u0644\u0639\u0647", "\u06A9\u062A\u0627\u0628\u062E\u0627\u0646\u0647", "\u0641\u0636\u0627\u06CC \u0634\u062E\u0635\u06CC"] }
      ];
      const buttons = document.querySelectorAll("[data-stage]"), roomImage = document.getElementById("roomImage"), roomAge = document.getElementById("roomAge"), roomTitle = document.getElementById("roomTitle"), roomTag = document.getElementById("roomTag"), roomDescription = document.getElementById("roomDescription"), roomPieces = document.getElementById("roomPieces"), stageCounter = document.getElementById("stageCounter"), heroImage = document.getElementById("heroImage"), heroCounter = document.getElementById("heroCounter"), heroAge = document.getElementById("heroAge"), heroStage = document.getElementById("heroStage");
      let currentStage = 0, autoTimer = null, heroTimer = null;
      buttons.forEach((b) => b.addEventListener("click", () => renderStage(Number(b.dataset.stage))));
      const observer = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("show");
          observer.unobserve(e.target);
        }
      }), { threshold: 0.12 });
      document.querySelectorAll(".reveal").forEach((e) => observer.observe(e));
      renderStage(0, false);
      startAuto();
      startHero();
    } catch (e) {
      console.error("MERGEN JS [PAGE baby-collection]:", e);
    }
  }
  var init_baby_collection = __esm({
    "src/site/pages/baby-collection.js"() {
    }
  });

  // src/site/entries/baby-collection.js
  var require_baby_collection = __commonJS({
    "src/site/entries/baby-collection.js"() {
      init_core();
      init_baby_collection();
      start(baby_collection_default, "baby-collection");
    }
  });
  require_baby_collection();
})();
