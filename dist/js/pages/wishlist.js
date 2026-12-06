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

  // src/site/pages/wishlist.js
  function wishlist_default() {
    try {
      let card = function(i, n) {
        const k = sel[i.id] ?? 0;
        return `<article class="card group relative overflow-hidden rounded-[26px] border border-line bg-surface rise" style="--i:${n}" data-id="${i.id}">
<div class="ph relative aspect-[4/5] overflow-hidden"><img src="./img/${i.img}" alt="${i.name}" loading="lazy" onerror="this.remove()" class="absolute inset-0 h-full w-full object-cover transition duration-[1200ms] group-hover:scale-[1.07]">
<div class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10"></div>
<span class="str"></span><span class="tag">MG<br>${fa(String(i.id).padStart(3, "0"))}</span>
<button class="heart absolute left-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-black/35 backdrop-blur-md" data-act="rm" aria-label="\u062D\u0630\u0641 ${i.name} \u0627\u0632 \u0639\u0644\u0627\u0642\u0647\u200C\u0645\u0646\u062F\u06CC\u200C\u0647\u0627">${heart}</button>
${i.left ? `<span class="absolute bottom-4 right-4 z-10 flex items-center gap-2 rounded-full bg-black/55 px-3 py-1.5 text-[11px] text-white backdrop-blur-md"><span class="relative flex h-2 w-2"><i class="absolute inset-0 rounded-full" style="background:var(--warn);animation:wishlist-ping2 1.6s infinite"></i><i class="relative h-2 w-2 rounded-full" style="background:var(--warn)"></i></span>\u0641\u0642\u0637 ${fa(i.left)} \u0639\u062F\u062F \u062F\u0631 \u0627\u0646\u0628\u0627\u0631</span>` : ""}</div>
<div class="relative z-[2] p-5"><p class="mb-1 text-[11px] tracking-widest text-at">${i.cat}</p>
<h3 class="text-lg font-medium"><a href="product.html?id=${i.id}" class="transition hover:text-at">${i.name}</a></h3><p class="mt-1 text-xs text-soft">${i.mat}</p>
<div class="mt-4 flex items-center gap-2" data-sw>${i.c.map((c, j) => `<button class="sw ${j === k ? "on" : ""}" style="background:${c[0]}" data-act="sw" data-j="${j}" aria-label="\u0631\u0646\u06AF ${c[1]}" title="${c[1]}"></button>`).join("")}<span class="mr-1 text-[11px] text-soft">${i.c[k][1]}</span></div>
<div class="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4"><b class="text-[15px] font-semibold">${money(i.price)}</b>
<button data-act="cart" class="rounded-full px-5 py-2.5 text-xs font-medium transition ${cart.has(i.id) ? "bg-transparent text-at ring-1 ring-acc" : "bg-btn text-onbtn hover:-translate-y-0.5"}">${cart.has(i.id) ? "\u2713 \u062F\u0631 \u0633\u0628\u062F" : "\u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u0647 \u0633\u0628\u062F"}</button></div></div></article>`;
      }, render = function(anim = true) {
        const a = list(), all = ITEMS.filter((i) => ids.includes(i.id));
        const cats = [...new Set(all.map((i) => i.cat))];
        if (filter !== "all" && !cats.includes(filter)) filter = "all";
        $("#chips").innerHTML = ["all", ...cats].map((c) => {
          const n = c === "all" ? all.length : all.filter((i) => i.cat === c).length, on = c === filter;
          return `<button data-chip="${c}" role="tab" aria-selected="${on}" class="rounded-full border px-4 py-2 text-xs transition ${on ? "border-transparent bg-btn font-medium text-onbtn" : "border-line text-soft hover:border-acc hover:text-ink"}">${c === "all" ? "\u0647\u0645\u0647" : c} <span class="opacity-60">${fa(n)}</span></button>`;
        }).join("");
        $("#grid").innerHTML = a.map(card).map((h, n) => anim ? h : h.replace(' rise"', '"')).join("");
        $("#grid").parentElement.querySelector("#chips").parentElement.style.display = all.length ? "" : "none";
        $("#empty").classList.toggle("hidden", all.length > 0);
        const t = all.reduce((s, i) => s + i.price, 0), b = budget * 1e6, p = b ? t / b : 0;
        $("#bigNum").textContent = fa(all.length);
        $("#count").textContent = fa(all.length);
        $("#total").textContent = all.length ? money(t) : "\u2014";
        $("#inCart").textContent = fa(all.filter((i) => cart.has(i.id)).length);
        $("#pct").textContent = fa(Math.round(p * 100)) + "\u066A";
        const r = $("#ring");
        r.setAttribute("stroke-dasharray", `${Math.min(p, 1) * 339.3} 340`);
        r.style.stroke = p > 1 ? "var(--warn)" : "var(--acc)";
        $("#msg").textContent = !all.length ? "\u0644\u06CC\u0633\u062A\u062A \u062E\u0627\u0644\u06CC \u0627\u0633\u062A\u061B \u0628\u0648\u062F\u062C\u0647\u200C\u0627\u062A \u062F\u0633\u062A\u200C\u0646\u062E\u0648\u0631\u062F\u0647 \u0645\u0627\u0646\u062F\u0647." : p > 1 ? `${mil(t - b)} \u0645\u06CC\u0644\u06CC\u0648\u0646 \u062A\u0648\u0645\u0627\u0646 \u0628\u06CC\u0634\u062A\u0631 \u0627\u0632 \u0628\u0648\u062F\u062C\u0647\u200C\u0627\u062A \u0627\u0633\u062A. \u0634\u0627\u06CC\u062F \u06CC\u06A9\u06CC \u0631\u0627 \u0628\u0631\u0627\u06CC \u0628\u0639\u062F \u0646\u06AF\u0647 \u062F\u0627\u0631\u06CC\u061F` : `${mil(b - t)} \u0645\u06CC\u0644\u06CC\u0648\u0646 \u062A\u0648\u0645\u0627\u0646 \u062A\u0627 \u0633\u0642\u0641 \u0628\u0648\u062F\u062C\u0647\u200C\u0627\u062A \u0628\u0627\u0642\u06CC \u0645\u0627\u0646\u062F\u0647.`;
        $("#budget").value = budget;
      }, toast = function(m, undo) {
        const e = document.createElement("div");
        e.className = "toast overflow-hidden rounded-2xl bg-ink text-bg shadow-2xl";
        e.innerHTML = `<div class="flex items-center gap-5 px-5 py-3.5 text-sm"><span>${m}</span>${undo ? '<button class="font-semibold underline underline-offset-4" style="color:var(--at-inv,inherit)">\u0628\u0627\u0632\u06AF\u0631\u062F\u0627\u0646\u06CC</button>' : ""}</div><i></i>`;
        $("#toasts").append(e);
        const x = setTimeout(() => e.remove(), 5e3);
        if (undo) e.querySelector("button").onclick = () => {
          clearTimeout(x);
          e.remove();
          undo();
        };
      };
      const ITEMS = [
        { id: 1, cat: "\u062A\u062E\u062A", name: "\u062A\u062E\u062A \u062F\u0648\u0646\u0641\u0631\u0647 \u0622\u0631\u06CC\u0627", mat: "\u0686\u0648\u0628 \u0631\u0627\u0634 \xB7 \u0686\u0631\u0645 \u0637\u0628\u06CC\u0639\u06CC", img: "takht9.jpg", price: 485e5, left: 3, c: [["#8a6a4a", "\u06AF\u0631\u062F\u0648\u06CC\u06CC"], ["#d9cdb8", "\u06A9\u0631\u0645"], ["#2b2b2b", "\u062F\u0648\u062F\u06CC"]] },
        { id: 2, cat: "\u0645\u0628\u0644", name: "\u0645\u0628\u0644 \u0631\u0627\u062D\u062A\u06CC \u0646\u06CC\u0644\u0627", mat: "\u067E\u0627\u0631\u0686\u0647 \u0628\u0648\u06A9\u0644\u0647 \xB7 \u067E\u0627\u06CC\u0647\u200C\u06CC \u0628\u0644\u0648\u0637", img: "mobl1.jpg", price: 62e6, c: [["#c9b79c", "\u0634\u0646\u06CC"], ["#5d6b5a", "\u0633\u0628\u0632 \u0645\u0627\u062A"], ["#e9e2d3", "\u0639\u0627\u062C\u06CC"]] },
        { id: 3, cat: "\u0646\u0627\u0647\u0627\u0631\u062E\u0648\u0631\u06CC", name: "\u0645\u06CC\u0632 \u0646\u0627\u0647\u0627\u0631\u062E\u0648\u0631\u06CC \u0633\u06CC\u0646\u0627", mat: "\u0686\u0648\u0628 \u06AF\u0631\u062F\u0648 \xB7 \u0647\u0634\u062A\u200C\u0646\u0641\u0631\u0647", img: "dining1.jpg", price: 349e5, c: [["#6b4a32", "\u06AF\u0631\u062F\u0648"], ["#b9a182", "\u0628\u0644\u0648\u0637"]] },
        { id: 4, cat: "\u0635\u0646\u062F\u0644\u06CC", name: "\u0635\u0646\u062F\u0644\u06CC \u0644\u0648\u0633\u06CC\u0627", mat: "\u0627\u0645\u200C\u062F\u06CC\u200C\u0627\u0641 \u0631\u0648\u06A9\u0634\u200C\u062F\u0627\u0631 \xB7 \u067E\u0627\u0631\u0686\u0647", img: "chair.jpg", price: 78e5, left: 5, c: [["#c2411f", "\u062A\u0631\u0646\u062C"], ["#2b2b2b", "\u062F\u0648\u062F\u06CC"], ["#d9cdb8", "\u06A9\u0631\u0645"]] },
        { id: 5, cat: "\u06A9\u0646\u0633\u0648\u0644", name: "\u06A9\u0646\u0633\u0648\u0644 \u0645\u0627\u0647\u0627\u0646", mat: "\u0686\u0648\u0628 \u0627\u0641\u0631\u0627 \xB7 \u062F\u0633\u062A\u06AF\u06CC\u0631\u0647\u200C\u06CC \u0628\u0631\u0646\u062C\u06CC", img: "console.webp", price: 182e5, c: [["#b9a182", "\u0627\u0641\u0631\u0627"], ["#3a3a36", "\u06AF\u0631\u0627\u0641\u06CC\u062A"]] },
        { id: 6, cat: "\u06A9\u0645\u062F", name: "\u06A9\u0645\u062F \u062F\u06CC\u0648\u0627\u0631\u06CC \u062A\u0631\u0646\u062C", mat: "\u0627\u0645\u200C\u062F\u06CC\u200C\u0627\u0641 \u0647\u0627\u06CC\u06AF\u0644\u0627\u0633 \xB7 \u0633\u0647\u200C\u062F\u0631\u0628", img: "wardrobe.jpeg", price: 564e5, c: [["#e9e2d3", "\u0639\u0627\u062C\u06CC"], ["#4a4f4a", "\u0633\u0646\u06AF\u06CC"]] },
        { id: 7, cat: "\u062A\u062E\u062A", name: "\u062A\u062E\u062A \u06CC\u06A9\u200C\u0646\u0641\u0631\u0647 \u0631\u0647\u0627", mat: "\u0686\u0648\u0628 \u0628\u0644\u0648\u0637 \xB7 \u062A\u0627\u062C \u0686\u0631\u0645\u06CC", img: "takht11.jpg", price: 41e6, left: 2, c: [["#b9a182", "\u0628\u0644\u0648\u0637"], ["#6b4a32", "\u06AF\u0631\u062F\u0648"]] },
        { id: 8, cat: "\u0645\u0628\u0644", name: "\u0645\u0628\u0644 \u0633\u0647\u200C\u0646\u0641\u0631\u0647 \u062F\u06CC\u0628\u0627", mat: "\u0645\u062E\u0645\u0644 \u0627\u06CC\u062A\u0627\u0644\u06CC\u0627\u06CC\u06CC \xB7 \u0641\u0646\u0631 \u0632\u06CC\u06AF\u0632\u0627\u06AF", img: "mobl2.jpg", price: 587e5, c: [["#1d4a3d", "\u0633\u0628\u0632 \u062C\u0646\u06AF\u0644\u06CC"], ["#7a3b3b", "\u0639\u0646\u0627\u0628\u06CC"], ["#c9b79c", "\u0634\u0646\u06CC"]] }
      ];
      const $ = (s) => document.querySelector(s), KEY = "mergen-wishlist";
      const fa = (n) => Number(n).toLocaleString("fa-IR"), money = (n) => fa(n) + " \u062A\u0648\u0645\u0627\u0646", mil = (n) => (n / 1e6).toLocaleString("fa-IR", { maximumFractionDigits: 1 });
      const ls = (k, d) => {
        try {
          return JSON.parse(localStorage.getItem(k)) ?? d;
        } catch (e) {
          return d;
        }
      }, sv = (k, v) => {
        try {
          localStorage.setItem(k, JSON.stringify(v));
        } catch (e) {
        }
      };
      let ids = ls(KEY, ITEMS.map((i) => i.id)), cart = /* @__PURE__ */ new Set(), sel = {}, filter = "all", sort = "new", budget = ls("mergen-budget", 150);
      const heart = '<svg width="20" height="20" viewBox="0 0 24 24" fill="var(--acc)" stroke="var(--acc)" stroke-width="1.5"><path d="M12 21s-7-4.6-9.3-9.2C1.200 8.700 3 5 6.500 5c2 0 3.600 1.100 5.500 3 1.900-1.900 3.500-3 5.500-3 3.500 0 5.300 3.700 3.800 6.800C19 16.400 12 21 12 21z"/></svg>';
      const list = () => {
        let a = ITEMS.filter((i) => ids.includes(i.id));
        if (filter !== "all") a = a.filter((i) => i.cat === filter);
        if (sort === "new") a.sort((x, y) => ids.indexOf(y.id) - ids.indexOf(x.id));
        else a.sort((x, y) => sort === "lo" ? x.price - y.price : y.price - x.price);
        return a;
      };
      $("#grid").addEventListener("click", (e) => {
        const b = e.target.closest("[data-act]");
        if (!b) return;
        const c = b.closest(".card"), id = +c.dataset.id, it = ITEMS.find((i) => i.id === id), act = b.dataset.act;
        if (act === "sw") {
          sel[id] = +b.dataset.j;
          c.querySelector("[data-sw]").outerHTML = card(it, 0).match(/<div class="mt-4[\s\S]*?<\/span><\/div>/)[0];
        }
        if (act === "cart") {
          cart.has(id) ? cart.delete(id) : cart.add(id);
          render(false);
        }
        if (act === "rm") {
          b.classList.add("pop");
          const pos = ids.indexOf(id);
          c.classList.add("leaving");
          setTimeout(() => {
            ids = ids.filter((x) => x !== id);
            sv(KEY, ids);
            render(false);
            toast(`\xAB${it.name}\xBB \u062D\u0630\u0641 \u0634\u062F`, () => {
              ids.splice(pos, 0, id);
              sv(KEY, ids);
              render(false);
            });
          }, 420);
        }
      });
      $("#grid").addEventListener("mousemove", (e) => {
        const c = e.target.closest(".card");
        if (!c) return;
        const r = c.getBoundingClientRect();
        c.style.setProperty("--mx", e.clientX - r.left + "px");
        c.style.setProperty("--my", e.clientY - r.top + "px");
      });
      $("#chips").addEventListener("click", (e) => {
        const b = e.target.closest("[data-chip]");
        if (b) {
          filter = b.dataset.chip;
          render();
        }
      });
      $("#sort").onchange = (e) => {
        sort = e.target.value;
        render();
      };
      $("#budget").oninput = (e) => {
        budget = Math.max(1, +e.target.value || 1);
        sv("mergen-budget", budget);
        const v = e.target.value;
        render(false);
        $("#budget").value = v;
      };
      $("#addAll").onclick = () => {
        ITEMS.filter((i) => ids.includes(i.id)).forEach((i) => cart.add(i.id));
        render(false);
        toast("\u0647\u0645\u0647\u200C\u06CC \u0642\u0637\u0639\u0627\u062A \u0628\u0647 \u0633\u0628\u062F \u0627\u0636\u0627\u0641\u0647 \u0634\u062F");
      };
      $("#copy").onclick = () => {
        const t = ITEMS.filter((i) => ids.includes(i.id)).map((i) => `\u2022 ${i.name} \u2014 ${money(i.price)}`).join("\n");
        (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast("\u0644\u06CC\u0633\u062A \u06A9\u067E\u06CC \u0634\u062F"), () => toast("\u06A9\u067E\u06CC \u0627\u0646\u062C\u0627\u0645 \u0646\u0634\u062F"));
      };
      $("#clear").onclick = () => {
        const old = ids;
        if (!old.length) return;
        ids = [];
        sv(KEY, ids);
        render(false);
        toast("\u0647\u0645\u0647\u200C\u06CC \u0645\u0648\u0627\u0631\u062F \u067E\u0627\u06A9 \u0634\u062F", () => {
          ids = old;
          sv(KEY, ids);
          render(false);
        });
      };
      $("#themeBtn").onclick = () => {
        const d = document.documentElement.classList.toggle("dark");
        try {
          localStorage.setItem("mergen-theme", d ? "dark" : "light");
        } catch (e) {
        }
      };
      render();
    } catch (e) {
      console.error("MERGEN JS [PAGE wishlist]:", e);
    }
  }
  var init_wishlist = __esm({
    "src/site/pages/wishlist.js"() {
    }
  });

  // src/site/entries/wishlist.js
  var require_wishlist = __commonJS({
    "src/site/entries/wishlist.js"() {
      init_core();
      init_wishlist();
      start(wishlist_default, "wishlist");
    }
  });
  require_wishlist();
})();
