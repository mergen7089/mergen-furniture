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

  // src/site/pages/cart.js
  function cart_default() {
    try {
      let applyTheme = function(theme) {
        document.documentElement.classList.toggle(
          "dark",
          theme === "dark"
        );
      }, getCart = function() {
        try {
          const raw = localStorage.getItem(CART_KEY);
          if (!raw) return [];
          const cart = JSON.parse(raw);
          return Array.isArray(cart) ? cart : [];
        } catch (error) {
          return [];
        }
      }, saveCart = function(cart) {
        localStorage.setItem(
          CART_KEY,
          JSON.stringify(cart)
        );
      }, toman = function(number) {
        return new Intl.NumberFormat("fa-IR").format(number) + " \u062A\u0648\u0645\u0627\u0646";
      }, totalItems = function(cart) {
        return cart.reduce(
          (sum, item) => sum + Number(item.qty || 0),
          0
        );
      }, subtotal = function(cart) {
        return cart.reduce(
          (sum, item) => sum + Number(item.price || 0) * Number(item.qty || 0),
          0
        );
      }, showToast = function(message) {
        const toast = document.getElementById("toast");
        toast.textContent = message;
        toast.classList.remove(
          "hidden",
          "opacity-0",
          "translate-y-4"
        );
        toast.classList.add(
          "opacity-100",
          "translate-y-0"
        );
        setTimeout(() => {
          toast.classList.remove(
            "opacity-100",
            "translate-y-0"
          );
          toast.classList.add(
            "opacity-0",
            "translate-y-4"
          );
          setTimeout(() => {
            toast.classList.add("hidden");
          }, 500);
        }, 2200);
      }, renderCart = function() {
        const cart = getCart();
        const container = document.getElementById("cartItems");
        const empty = document.getElementById("emptyCart");
        const clearButton = document.getElementById("clearCartBtn");
        const countLabel = document.getElementById("cartCountLabel");
        container.innerHTML = "";
        if (!cart.length) {
          empty.classList.remove("hidden");
          clearButton.classList.add("hidden");
          countLabel.textContent = "\u0633\u0628\u062F \u062E\u0631\u06CC\u062F \u062E\u0627\u0644\u06CC \u0627\u0633\u062A";
          updateSummary();
          return;
        }
        empty.classList.add("hidden");
        clearButton.classList.remove("hidden");
        countLabel.textContent = `${new Intl.NumberFormat("fa-IR").format(totalItems(cart))} \u0645\u062D\u0635\u0648\u0644 \u062F\u0631 \u0633\u0628\u062F \u062E\u0631\u06CC\u062F`;
        cart.forEach((item, index) => {
          const card = document.createElement("article");
          card.className = "group relative overflow-hidden rounded-[26px] border border-black/[0.07] bg-white/75 p-3 shadow-[0_20px_60px_rgba(36,28,21,.05)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(36,28,21,.10)] dark:border-white/[0.08] dark:bg-white/[0.035]";
          card.innerHTML = `

          <div class="flex flex-col gap-4 sm:flex-row">

            <!-- Image -->
            <div class="relative h-52 shrink-0 overflow-hidden rounded-[20px] sm:h-44 sm:w-52">

              <img
                src="${item.image || "assets/products/aura-01.webp"}"
                alt="${item.name || ""}"
                class="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />

              <div
                class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
              ></div>

            </div>


            <!-- Content -->
            <div class="flex min-w-0 flex-1 flex-col justify-between px-2 py-1 sm:py-2">

              <div>

                <div class="flex items-start justify-between gap-3">

                  <div>

                    <p class="text-[10px] text-[#7C6C58] dark:text-[#A9B7AF]">
                      ${item.category || "\u0645\u062D\u0635\u0648\u0644 \u0645\u0631\u06AF\u0646"}
                    </p>

                    <h3 class="mt-2 text-lg font-bold">
                      ${item.name || "\u0645\u062D\u0635\u0648\u0644"}
                    </h3>

                    <p class="mt-1 text-[9px] tracking-[0.2em] text-[#7C6C58] dark:text-[#A9B7AF]">
                      ${item.englishName || "MERGEN"}
                    </p>

                  </div>

                  <button
                    type="button"
                    onclick="removeItem(${index})"
                    class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm text-[#7C6C58] transition-all duration-300 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10"
                    aria-label="\u062D\u0630\u0641 \u0645\u062D\u0635\u0648\u0644"
                  >
                    \xD7
                  </button>

                </div>


                <div class="mt-5 flex flex-wrap items-center gap-2">

                  <span class="rounded-full bg-black/5 px-3 py-1.5 text-[10px] text-[#7C6C58] dark:bg-white/5 dark:text-[#A9B7AF]">
                    ${item.material || "\u0633\u0627\u062E\u062A \u0633\u0641\u0627\u0631\u0634\u06CC"}
                  </span>

                  <span class="flex items-center gap-2 rounded-full bg-black/5 px-3 py-1.5 text-[10px] text-[#7C6C58] dark:bg-white/5 dark:text-[#A9B7AF]">

                    <span
                      class="h-2.5 w-2.5 rounded-full border border-black/10"
                      style="background:${item.colorHex || "#17251F"}"
                    ></span>

                    ${item.color || "\u0627\u0646\u062A\u062E\u0627\u0628\u06CC"}

                  </span>

                </div>

              </div>


              <div class="mt-6 flex flex-wrap items-end justify-between gap-4">

                <!-- Quantity -->
                <div
                  class="flex items-center rounded-full border border-black/10 bg-white/70 p-1 dark:border-white/10 dark:bg-white/5"
                >

                  <button
                    type="button"
                    onclick="changeQuantity(${index}, -1)"
                    class="flex h-8 w-8 items-center justify-center rounded-full text-sm transition-all duration-300 hover:bg-[#17251F] hover:text-white"
                  >
                    \u2212
                  </button>

                  <span
                    class="min-w-8 text-center text-xs font-semibold"
                  >
                    ${new Intl.NumberFormat("fa-IR").format(item.qty || 1)}
                  </span>

                  <button
                    type="button"
                    onclick="changeQuantity(${index}, 1)"
                    class="flex h-8 w-8 items-center justify-center rounded-full text-sm transition-all duration-300 hover:bg-[#17251F] hover:text-white"
                  >
                    +
                  </button>

                </div>


                <!-- Price -->
                <div class="text-left">

                  <p class="text-[10px] text-[#7C6C58] dark:text-[#A9B7AF]">
                    \u0642\u06CC\u0645\u062A
                  </p>

                  <p class="mt-1 text-base font-bold">
                    ${toman((item.price || 0) * (item.qty || 1))}
                  </p>

                </div>

              </div>

            </div>

          </div>

        `;
          container.appendChild(card);
        });
        updateSummary();
      }, changeQuantity = function(index, delta) {
        const cart = getCart();
        if (!cart[index]) return;
        cart[index].qty = Math.max(
          1,
          Number(cart[index].qty || 1) + delta
        );
        saveCart(cart);
        renderCart();
      }, removeItem = function(index) {
        const cart = getCart();
        if (!cart[index]) return;
        const name = cart[index].name || "\u0627\u06CC\u0646 \u0645\u062D\u0635\u0648\u0644";
        cart.splice(index, 1);
        saveCart(cart);
        renderCart();
        showToast(
          `${name} \u0627\u0632 \u0633\u0628\u062F \u062D\u0630\u0641 \u0634\u062F`
        );
      }, updateSummary = function() {
        const cart = getCart();
        const sub = subtotal(cart);
        const discount = Math.round(
          sub * discountRate
        );
        const total = Math.max(
          0,
          sub - discount
        );
        document.getElementById("subtotal").textContent = toman(sub);
        document.getElementById("discount").textContent = discount ? toman(discount) : "\u06F0 \u062A\u0648\u0645\u0627\u0646";
        document.getElementById("total").textContent = toman(total);
        document.getElementById("checkoutTotal").textContent = toman(total);
        document.getElementById("checkoutBtn").disabled = !cart.length;
      }, addDemoProduct = function() {
        const cart = getCart();
        const existing = cart.find(
          (item) => item.id === demoProduct.id
        );
        if (existing) {
          existing.qty = Number(existing.qty || 1) + 1;
        } else {
          cart.push({
            ...demoProduct
          });
        }
        saveCart(cart);
        renderCart();
        showToast(
          "\u0645\u06CC\u0632 \u06A9\u0646\u0633\u0648\u0644 \u0622\u0648\u0631\u0627 \u0628\u0647 \u0633\u0628\u062F \u0627\u0636\u0627\u0641\u0647 \u0634\u062F"
        );
      }, openCheckout = function() {
        if (!getCart().length) {
          showToast(
            "\u0627\u0628\u062A\u062F\u0627 \u06CC\u06A9 \u0645\u062D\u0635\u0648\u0644 \u0628\u0647 \u0633\u0628\u062F \u0627\u0636\u0627\u0641\u0647 \u06A9\u0646\u06CC\u062F"
          );
          return;
        }
        checkoutModal.classList.remove("hidden");
        checkoutModal.classList.add("flex");
        document.body.classList.add("overflow-hidden");
        showStep(1);
      }, closeCheckout = function() {
        checkoutModal.classList.add("hidden");
        checkoutModal.classList.remove("flex");
        document.body.classList.remove("overflow-hidden");
      }, showStep = function(step) {
        checkoutStep1.classList.toggle(
          "hidden",
          step !== 1
        );
        checkoutStep2.classList.toggle(
          "hidden",
          step !== 2
        );
        checkoutStep3.classList.toggle(
          "hidden",
          step !== 3
        );
        const indicators = [
          document.getElementById("stepIndicator1"),
          document.getElementById("stepIndicator2"),
          document.getElementById("stepIndicator3")
        ];
        indicators.forEach(
          (indicator, index) => {
            const active = index + 1 === step;
            indicator.classList.toggle(
              "bg-[#17251F]",
              active
            );
            indicator.classList.toggle(
              "text-white",
              active
            );
            indicator.classList.toggle(
              "bg-black/5",
              !active
            );
            indicator.classList.toggle(
              "dark:bg-white/5",
              !active
            );
            indicator.classList.toggle(
              "text-[#7C6C58]",
              !active
            );
          }
        );
      };
      const CART_KEY = "mergen-cart";
      const THEME_KEY = "mergen-theme";
      const savedTheme = localStorage.getItem(THEME_KEY) || (document.documentElement.classList.contains("dark") ? "dark" : "light");
      applyTheme(savedTheme);
      document.getElementById("themeToggle").addEventListener("click", () => {
        const isDark = document.documentElement.classList.contains("dark");
        const nextTheme = isDark ? "light" : "dark";
        localStorage.setItem(
          THEME_KEY,
          nextTheme
        );
        applyTheme(nextTheme);
      });
      let discountRate = 0;
      document.getElementById("clearCartBtn").addEventListener("click", () => {
        const cart = getCart();
        if (!cart.length) return;
        const confirmed = confirm(
          "\u0622\u06CC\u0627 \u0627\u0632 \u062D\u0630\u0641 \u0647\u0645\u0647 \u0645\u062D\u0635\u0648\u0644\u0627\u062A \u0645\u0637\u0645\u0626\u0646 \u0647\u0633\u062A\u06CC\u062F\u061F"
        );
        if (!confirmed) return;
        localStorage.removeItem(CART_KEY);
        discountRate = 0;
        renderCart();
        showToast(
          "\u0633\u0628\u062F \u062E\u0631\u06CC\u062F \u062E\u0627\u0644\u06CC \u0634\u062F"
        );
      });
      document.getElementById("couponBtn").addEventListener("click", () => {
        const input = document.getElementById("couponInput");
        const message = document.getElementById("couponMessage");
        const code = input.value.trim().toUpperCase();
        if (code === "MERGEN10") {
          discountRate = 0.1;
          message.textContent = "\u06A9\u062F \u062A\u062E\u0641\u06CC\u0641 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0627\u0639\u0645\u0627\u0644 \u0634\u062F.";
          updateSummary();
          showToast(
            "\u06F1\u06F0\u066A \u062A\u062E\u0641\u06CC\u0641 \u0627\u0639\u0645\u0627\u0644 \u0634\u062F"
          );
          return;
        }
        discountRate = 0;
        message.textContent = "\u06A9\u062F \u062A\u062E\u0641\u06CC\u0641 \u0645\u0639\u062A\u0628\u0631 \u0646\u06CC\u0633\u062A.";
        updateSummary();
      });
      const demoProduct = {
        id: "aura-console",
        name: "\u0645\u06CC\u0632 \u06A9\u0646\u0633\u0648\u0644 \u0622\u0648\u0631\u0627",
        englishName: "AURA CONSOLE",
        category: "\u0645\u06CC\u0632 \u06A9\u0646\u0633\u0648\u0644",
        material: "MDF \u0628\u0627 \u0631\u0648\u06A9\u0634 \u0633\u0641\u0627\u0631\u0634\u06CC",
        color: "\u0633\u0628\u0632 \u062A\u06CC\u0631\u0647",
        colorHex: "#17251F",
        price: 128e6,
        qty: 1,
        image: "assets/products/aura-01.webp"
      };
      document.getElementById("demoProductBtn").addEventListener(
        "click",
        addDemoProduct
      );
      const checkoutModal = document.getElementById("checkoutModal");
      const checkoutStep1 = document.getElementById("checkoutStep1");
      const checkoutStep2 = document.getElementById("checkoutStep2");
      const checkoutStep3 = document.getElementById("checkoutStep3");
      document.getElementById("checkoutBtn").addEventListener(
        "click",
        openCheckout
      );
      document.getElementById("closeCheckout").addEventListener(
        "click",
        closeCheckout
      );
      checkoutModal.addEventListener(
        "click",
        (event) => {
          if (event.target === checkoutModal) {
            closeCheckout();
          }
        }
      );
      document.getElementById("toStep2").addEventListener(
        "click",
        () => {
          const name = document.getElementById("customerName").value.trim();
          const phone = document.getElementById("customerPhone").value.trim();
          if (!name || !phone) {
            showToast(
              "\u0646\u0627\u0645 \u0648 \u0634\u0645\u0627\u0631\u0647 \u062A\u0645\u0627\u0633 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F"
            );
            return;
          }
          showStep(2);
        }
      );
      document.getElementById("backToStep1").addEventListener(
        "click",
        () => showStep(1)
      );
      document.getElementById("toStep3").addEventListener(
        "click",
        () => {
          const address = document.getElementById("customerAddress").value.trim();
          const city = document.getElementById("customerCity").value.trim();
          if (!address || !city) {
            showToast(
              "\u0622\u062F\u0631\u0633 \u0648 \u0634\u0647\u0631 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F"
            );
            return;
          }
          updateSummary();
          showStep(3);
        }
      );
      document.getElementById("backToStep2").addEventListener(
        "click",
        () => showStep(2)
      );
      document.getElementById("finalPayment").addEventListener(
        "click",
        () => {
          showToast(
            "\u0627\u06CC\u0646 \u0628\u062E\u0634 \u0622\u0645\u0627\u062F\u0647 \u0627\u062A\u0635\u0627\u0644 \u0628\u0647 \u062F\u0631\u06AF\u0627\u0647 \u067E\u0631\u062F\u0627\u062E\u062A \u0627\u0633\u062A."
          );
        }
      );
      renderCart();
      window.changeQuantity = changeQuantity;
      window.removeItem = removeItem;
    } catch (e) {
      console.error("MERGEN JS [PAGE cart]:", e);
    }
  }
  var init_cart = __esm({
    "src/site/pages/cart.js"() {
      init_core();
    }
  });

  // src/site/entries/cart.js
  var require_cart = __commonJS({
    "src/site/entries/cart.js"() {
      init_core();
      init_cart();
      start(cart_default, "cart");
    }
  });
  require_cart();
})();
