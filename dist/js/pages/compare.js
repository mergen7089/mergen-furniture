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

  // src/site/pages/compare.js
  function compare_default() {
    try {
      let toast = function(m) {
        const e = document.createElement("div");
        e.className = "toast rounded-2xl bg-ink px-5 py-3.5 text-sm text-bg shadow-2xl";
        e.textContent = m;
        $("#toasts").append(e);
        setTimeout(() => e.remove(), 3200);
      }, build = function() {
        const it = sel.map(get);
        let h = "";
        for (let c = 0; c <= 250; c += 50) h += `<div class="tick" data-cm="${c}"><span>${fa(c)}</span></div>`;
        h += `<div id="floor" class="absolute left-0 right-0 h-px" style="background:linear-gradient(90deg,transparent,var(--soft),transparent)"></div>
 <div id="human" class="absolute">${WOMAN}<b class="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-normal text-soft">\u0642\u062F \u06F1\u06F7\u06F0</b></div>`;
        it.forEach((p, i) => {
          h += `<div class="hl" data-i="${i}" style="opacity:0"><b style="border:1px solid">${fa(i + 1)} \xB7 ${fa(p.h)} \u0633\u0627\u0646\u062A\u06CC\u200C\u0645\u062A\u0631</b></div>
 <div class="pb ph" data-i="${i}" style="background-image:url('./img/${p.img}')" title="${p.name} \u2014 ${fa(p.w)}\xD7${fa(p.h)}\xD7${fa(p.d)}"></div>
 <div class="ol" data-i="${i}" style="border-style:${["solid", "dashed", "dotted"][i]}"><b>${fa(i + 1)}</b></div>`;
        });
        $("#layer").innerHTML = h;
        layout();
      }, layout = function() {
        const st = $("#stage"), W = st.clientWidth, H = st.clientHeight, fl = 62, top0 = 44, gap = 24, hum = 60, it = sel.map(get);
        const tot = hum + it.reduce((a, b) => a + b.w, 0) + gap * it.length || 1;
        const s = Math.min((W - 150) / tot, (H - fl - top0) / Math.max(170, ...it.map((i) => i.h)));
        $("#floor").style.bottom = fl + "px";
        Object.assign($("#human").style, { left: "80px", bottom: fl + "px", width: 60 * s + "px", height: 170 * s + "px" });
        document.querySelectorAll(".tick").forEach((e) => {
          e.style.bottom = fl + e.dataset.cm * s + "px";
        });
        let x = 80 + (hum + gap) * s;
        const ov = W * 0.6;
        it.forEach((p, i) => {
          const side = x, mid = ov - p.w * s / 2;
          x += (p.w + gap) * s;
          const g = { left: side * (1 - t) + mid * t + "px", bottom: fl + "px", width: p.w * s + "px", height: p.h * s + "px" }, q = (a) => document.querySelector(`.${a}[data-i="${i}"]`);
          Object.assign(q("pb").style, g, { opacity: topI === i && !see ? 1 : 1 - 0.5 * t, zIndex: topI === i ? 1500 : 1e3 - p.w });
          Object.assign(q("ol").style, g);
          Object.assign(q("hl").style, { bottom: fl + p.h * s + "px", opacity: t });
        });
      }, setT = function(v) {
        t = v;
        $("#morph").value = v * 100;
        layout();
      }, tween = function(to, ms = 900) {
        const from = t, t0 = performance.now();
        return new Promise((r) => {
          (function f(n) {
            const k = Math.min((n - t0) / ms, 1), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
            setT(from + (to - from) * e);
            k < 1 ? requestAnimationFrame(f) : r();
          })(t0);
        });
      }, table = function() {
        const it = sel.map(get), n = it.length;
        if (n < 2) {
          $("#table").innerHTML = '<p class="px-6 py-16 text-center text-sm text-soft">\u0628\u0631\u0627\u06CC \u0645\u0642\u0627\u06CC\u0633\u0647 \u062D\u062F\u0627\u0642\u0644 \u062F\u0648 \u0645\u062D\u0635\u0648\u0644 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646.</p>';
          return;
        }
        const cols = `grid-template-columns:150px repeat(${n},minmax(190px,1fr))`, wins = it.map(() => 0);
        let rows = "";
        ROWS.forEach(([lab, f, fmt, rule], r) => {
          const vals = it.map(f), same = vals.every((v) => v === vals[0]);
          if ($("#only").checked && same) return;
          const best = rule && !same ? (rule === "min" ? Math.min : Math.max)(...vals) : null;
          rows += `<div class="grid items-center border-t border-line" style="${cols}"><div class="px-5 py-4 text-xs text-soft">${lab}</div>${vals.map((v, i) => {
            const w = best !== null && v === best;
            if (w) wins[i]++;
            return `<div class="cell px-5 py-4 text-sm ${w ? "win" : ""}" style="--i:${r * n + i}">${fmt(v)}${w ? ' <span class="mr-1 text-[10px]">\u2713 \u0628\u0647\u062A\u0631\u06CC\u0646</span>' : ""}</div>`;
          }).join("")}</div>`;
        });
        const head = `<div class="grid" style="${cols}"><div></div>${it.map((p, i) => `<div class="relative p-5" style="border-top:3px solid var(--acc)"><button data-rm="${p.id}" class="fill absolute left-3 top-3 grid h-8 w-8 place-items-center rounded-full" aria-label="\u062D\u0630\u0641 ${p.name}">\u2715</button>
 <div class="ph mb-3 h-20 w-20 rounded-2xl bg-cover bg-center" style="background-image:url('./img/${p.img}')"></div><p class="text-[11px] tracking-widest text-at">${p.cat}</p><h3 class="text-base font-medium">${p.name}</h3>
 <p class="mt-1 text-[11px] text-soft">${fa(wins[i])} \u0628\u0631\u062A\u0631\u06CC</p>
 <button data-cart="${p.id}" class="fill relative mt-4 w-full rounded-full px-4 py-2.5 text-xs font-medium ${cart.has(p.id) ? "on" : ""}">${cart.has(p.id) ? "\u2713 \u062F\u0631 \u0633\u0628\u062F" : "\u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u0647 \u0633\u0628\u062F"}</button></div>`).join("")}</div>`;
        $("#table").innerHTML = `<div style="min-width:${150 + n * 190}px">${head}${rows}</div>`;
      }, legend = function() {
        $("#legend").innerHTML = sel.map(get).map((p, i) => `<span class="flex items-center gap-2"><i class="grid h-5 w-5 place-items-center rounded-full bg-btn text-[10px] font-bold not-italic text-onbtn">${fa(i + 1)}</i><b class="font-medium">${p.name}</b><span class="text-soft">${fa(p.w)} \xD7 ${fa(p.h)} \xD7 ${fa(p.d)} \u0633\u0627\u0646\u062A\u06CC\u200C\u0645\u062A\u0631</span></span>`).join("") || '<span class="text-soft">\u0645\u062D\u0635\u0648\u0644\u06CC \u0627\u0646\u062A\u062E\u0627\u0628 \u0646\u0634\u062F\u0647.</span>';
      }, picker = function() {
        $("#picker").innerHTML = ITEMS.map((p) => {
          const i = sel.indexOf(p.id), on = i > -1;
          return `<button data-pick="${p.id}" aria-pressed="${on}" class="fill relative flex items-center gap-2 rounded-full px-4 py-2 text-xs ${on ? "on" : ""}">${on ? `<b class="grid h-4 w-4 place-items-center rounded-full bg-onbtn text-[9px] text-btn">${fa(i + 1)}</b>` : ""}${p.name}</button>`;
        }).join("");
      }, topPick = function() {
        $("#topPick").innerHTML = `<button data-top="auto" class="fill relative rounded-full px-4 py-2 ${topI === null ? "on" : ""}">\u062E\u0648\u062F\u06A9\u0627\u0631</button>` + sel.map(get).map((p, i) => `<button data-top="${i}" class="fill relative rounded-full px-4 py-2 ${topI === i ? "on" : ""}">${fa(i + 1)} \xB7 ${p.name}</button>`).join("") + `<button data-see class="fill relative rounded-full px-4 py-2 ${see ? "on" : ""}">\u0628\u0627\u0644\u0627\u06CC\u06CC \u0634\u0641\u0627\u0641 \u0628\u0627\u0634\u062F</button>`;
      }, all = function(rebuild = true) {
        sv(KEY, sel);
        if (topI !== null && topI >= sel.length) topI = null;
        $("#bigNum").textContent = fa(sel.length);
        picker();
        topPick();
        legend();
        table();
        if (rebuild) build();
      };
      const ITEMS = [
        { id: 1, cat: "\u062A\u062E\u062A", name: "\u062A\u062E\u062A \u062F\u0648\u0646\u0641\u0631\u0647 \u0622\u0631\u06CC\u0627", img: "takht9.jpg", price: 485e5, w: 190, h: 105, d: 220, mat: "\u0686\u0648\u0628 \u0631\u0627\u0634 \xB7 \u0686\u0631\u0645", war: 3, del: 14, col: 3 },
        { id: 2, cat: "\u0645\u0628\u0644", name: "\u0645\u0628\u0644 \u0631\u0627\u062D\u062A\u06CC \u0646\u06CC\u0644\u0627", img: "mobl1.jpg", price: 62e6, w: 230, h: 85, d: 95, mat: "\u067E\u0627\u0631\u0686\u0647 \u0628\u0648\u06A9\u0644\u0647", war: 2, del: 21, col: 3 },
        { id: 3, cat: "\u0646\u0627\u0647\u0627\u0631\u062E\u0648\u0631\u06CC", name: "\u0645\u06CC\u0632 \u0633\u06CC\u0646\u0627", img: "dining1.jpg", price: 349e5, w: 220, h: 76, d: 100, mat: "\u0686\u0648\u0628 \u06AF\u0631\u062F\u0648", war: 5, del: 10, col: 2 },
        { id: 4, cat: "\u0635\u0646\u062F\u0644\u06CC", name: "\u0635\u0646\u062F\u0644\u06CC \u0644\u0648\u0633\u06CC\u0627", img: "chair.jpg", price: 78e5, w: 48, h: 90, d: 52, mat: "\u0627\u0645\u200C\u062F\u06CC\u200C\u0627\u0641 \xB7 \u067E\u0627\u0631\u0686\u0647", war: 2, del: 7, col: 3 },
        { id: 5, cat: "\u06A9\u0646\u0633\u0648\u0644", name: "\u06A9\u0646\u0633\u0648\u0644 \u0645\u0627\u0647\u0627\u0646", img: "console.webp", price: 182e5, w: 140, h: 82, d: 38, mat: "\u0686\u0648\u0628 \u0627\u0641\u0631\u0627 \xB7 \u0628\u0631\u0646\u062C", war: 3, del: 12, col: 2 },
        { id: 6, cat: "\u06A9\u0645\u062F", name: "\u06A9\u0645\u062F \u062F\u06CC\u0648\u0627\u0631\u06CC \u062A\u0631\u0646\u062C", img: "wardrobe.jpeg", price: 564e5, w: 240, h: 230, d: 60, mat: "\u0627\u0645\u200C\u062F\u06CC\u200C\u0627\u0641 \u0647\u0627\u06CC\u06AF\u0644\u0627\u0633", war: 3, del: 25, col: 2 },
        { id: 7, cat: "\u062A\u062E\u062A", name: "\u062A\u062E\u062A \u06CC\u06A9\u200C\u0646\u0641\u0631\u0647 \u0631\u0647\u0627", img: "takht11.jpg", price: 41e6, w: 110, h: 100, d: 215, mat: "\u0686\u0648\u0628 \u0628\u0644\u0648\u0637 \xB7 \u0686\u0631\u0645", war: 3, del: 14, col: 2 },
        { id: 8, cat: "\u0645\u0628\u0644", name: "\u0645\u0628\u0644 \u0633\u0647\u200C\u0646\u0641\u0631\u0647 \u062F\u06CC\u0628\u0627", img: "mobl2.jpg", price: 587e5, w: 215, h: 82, d: 92, mat: "\u0645\u062E\u0645\u0644 \u0627\u06CC\u062A\u0627\u0644\u06CC\u0627\u06CC\u06CC", war: 4, del: 18, col: 3 }
      ];
      const ROWS = [["\u0642\u06CC\u0645\u062A", (i) => i.price, (v) => fa(v) + " \u062A\u0648\u0645\u0627\u0646", "min"], ["\u0639\u0631\u0636", (i) => i.w, (v) => fa(v) + " \u0633\u0627\u0646\u062A\u06CC\u200C\u0645\u062A\u0631"], ["\u0627\u0631\u062A\u0641\u0627\u0639", (i) => i.h, (v) => fa(v) + " \u0633\u0627\u0646\u062A\u06CC\u200C\u0645\u062A\u0631"], ["\u0639\u0645\u0642", (i) => i.d, (v) => fa(v) + " \u0633\u0627\u0646\u062A\u06CC\u200C\u0645\u062A\u0631"], ["\u0645\u062A\u0631\u06CC\u0627\u0644", (i) => i.mat, (v) => v], ["\u06AF\u0627\u0631\u0627\u0646\u062A\u06CC", (i) => i.war, (v) => fa(v) + " \u0633\u0627\u0644", "max"], ["\u0632\u0645\u0627\u0646 \u062A\u062D\u0648\u06CC\u0644", (i) => i.del, (v) => fa(v) + " \u0631\u0648\u0632", "min"], ["\u0631\u0646\u06AF\u200C\u0647\u0627\u06CC \u0633\u0641\u0627\u0631\u0634\u06CC", (i) => i.col, (v) => fa(v) + " \u0631\u0646\u06AF", "max"]];
      const $ = (s) => document.querySelector(s), fa = (n) => Number(n).toLocaleString("fa-IR"), KEY = "mergen-compare";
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
      let sel = ls(KEY, [2, 8, 3]), t = 0, cart = /* @__PURE__ */ new Set();
      const get = (id) => ITEMS.find((i) => i.id === id);
      let topI = null, see = false;
      const WOMAN = `<svg viewBox="0 0 60 170" width="100%" height="100%" preserveAspectRatio="xMidYMax meet"><path d="M30 0C19 0 13 8 14 20c0 10-3 18-1 27h34c2-9-1-17-1-27C47 8 41 0 30 0z" fill="#2a1a16"/><rect x="26" y="25" width="8" height="10" fill="#f1c7a5"/><path d="M21 34h18l3 25 11 51H7l11-51z" fill="var(--acc)"/><path d="M18 59h24" stroke="#fff" stroke-opacity=".4" stroke-width="2"/><path d="M20.500 37L14 80M39.500 37L46 80" stroke="#f1c7a5" stroke-width="5" stroke-linecap="round"/><circle cx="14" cy="81" r="2.800" fill="#f1c7a5"/><circle cx="46" cy="81" r="2.800" fill="#f1c7a5"/><rect x="23" y="108" width="5.500" height="57" rx="2.500" fill="#f1c7a5"/><rect x="31.500" y="108" width="5.500" height="57" rx="2.500" fill="#f1c7a5"/><ellipse cx="25.500" cy="166.500" rx="6" ry="3.500" fill="#2a1a16"/><ellipse cx="34.500" cy="166.500" rx="6" ry="3.500" fill="#2a1a16"/><ellipse cx="30" cy="16" rx="9.500" ry="11" fill="#f1c7a5"/><path d="M20.500 14C22 5.500 28 3.500 32 4.500c5 1 8 5 8 9.500-4-4-9-6-14-5-3 1-5 3-5.500 5.500z" fill="#2a1a16"/><circle cx="26" cy="18" r="1.200" fill="#2a1a16"/><circle cx="34" cy="18" r="1.200" fill="#2a1a16"/><circle cx="23.500" cy="21.500" r="2" fill="#ff7a7a" opacity=".35"/><circle cx="36.500" cy="21.500" r="2" fill="#ff7a7a" opacity=".35"/><path d="M27.500 23q2.500 2.200 5 0" stroke="#a5503f" stroke-width="1" fill="none" stroke-linecap="round"/></svg>`;
      $("#topPick").onclick = (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.see !== void 0) see = !see;
        else topI = b.dataset.top === "auto" ? null : +b.dataset.top;
        topPick();
        layout();
      };
      $("#layer").onclick = (e) => {
        const b = e.target.closest(".pb");
        if (b && t > 0.05) {
          topI = +b.dataset.i;
          topPick();
          layout();
        }
      };
      $("#picker").onclick = (e) => {
        const b = e.target.closest("[data-pick]");
        if (!b) return;
        const id = +b.dataset.pick;
        if (sel.includes(id)) sel = sel.filter((x) => x !== id);
        else if (sel.length >= 3) return toast("\u062D\u062F\u0627\u06A9\u062B\u0631 \u0633\u0647 \u0645\u062D\u0635\u0648\u0644 \u0631\u0627 \u0645\u06CC\u200C\u0634\u0648\u062F \u0645\u0642\u0627\u06CC\u0633\u0647 \u06A9\u0631\u062F");
        else sel.push(id);
        all();
      };
      $("#table").onclick = (e) => {
        const r = e.target.closest("[data-rm]"), c = e.target.closest("[data-cart]");
        if (r) {
          sel = sel.filter((x) => x !== +r.dataset.rm);
          all();
        }
        if (c) {
          const id = +c.dataset.cart;
          cart.has(id) ? cart.delete(id) : cart.add(id);
          table();
        }
      };
      $("#morph").oninput = (e) => setT(e.target.value / 100);
      $("#toSide").onclick = () => tween(0);
      $("#toOver").onclick = () => tween(1);
      $("#only").onchange = table;
      addEventListener("resize", layout);
      $("#themeBtn").onclick = () => {
        const d = document.documentElement.classList.toggle("dark");
        try {
          localStorage.setItem("mergen-theme", d ? "dark" : "light");
        } catch (e) {
        }
      };
      all();
      if (!matchMedia("(prefers-reduced-motion:reduce)").matches) setTimeout(async () => {
        await tween(1, 1400);
        await new Promise((r) => setTimeout(r, 500));
        await tween(0, 1100);
      }, 700);
    } catch (e) {
      console.error("MERGEN JS [PAGE compare]:", e);
    }
  }
  var init_compare = __esm({
    "src/site/pages/compare.js"() {
    }
  });

  // src/site/entries/compare.js
  var require_compare = __commonJS({
    "src/site/entries/compare.js"() {
      init_core();
      init_compare();
      start(compare_default, "compare");
    }
  });
  require_compare();
})();
