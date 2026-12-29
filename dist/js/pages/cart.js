/* ----------------------------------------------------------------------------
   PAGE · CART  —  فایل: cart.html
   ---------------------------------------------------------------------------- */
PAGES['cart'] = function () {
try {
    const CART_KEY = "mergen-cart";
    const THEME_KEY = "mergen-theme";


    /* ---------------------------------------------
       Theme
    --------------------------------------------- */

    function applyTheme(theme) {
      document.documentElement.classList.toggle(
        "dark",
        theme === "dark"
      );
    }


    const savedTheme =
      localStorage.getItem(THEME_KEY) ||
      (document.documentElement.classList.contains('dark') ? 'dark' : 'light');

    applyTheme(savedTheme);




    /* ---------------------------------------------
       Cart
    --------------------------------------------- */

    function getCart() {

      try {

        const raw =
          localStorage.getItem(CART_KEY);

        if (!raw) return [];

        const cart =
          JSON.parse(raw);

        return Array.isArray(cart)
          ? cart
          : [];

      } catch (error) {

        return [];

      }

    }


    function saveCart(cart) {

      localStorage.setItem(
        CART_KEY,
        JSON.stringify(cart)
      );

    }


    function toman(number) {

      return new Intl.NumberFormat("fa-IR")
        .format(number) + " تومان";

    }


    function totalItems(cart) {

      return cart.reduce(
        (sum, item) =>
          sum + Number(item.qty || 0),
        0
      );

    }


    function subtotal(cart) {

      return cart.reduce(
        (sum, item) =>
          sum +
          Number(item.price || 0) *
          Number(item.qty || 0),
        0
      );

    }


    let discountRate = 0;


    /* ---------------------------------------------
       Toast
    --------------------------------------------- */

    function showToast(message) {

      const toast =
        document.getElementById("toast");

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

    }


    /* ---------------------------------------------
       Render
    --------------------------------------------- */

    function renderCart() {

      const cart =
        getCart();

      const container =
        document.getElementById("cartItems");

      const empty =
        document.getElementById("emptyCart");

      const clearButton =
        document.getElementById("clearCartBtn");

      const countLabel =
        document.getElementById("cartCountLabel");


      const esc = (v) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

      container.innerHTML = "";


      if (!cart.length) {

        empty.classList.remove("hidden");

        clearButton.classList.add("hidden");

        countLabel.textContent =
          "سبد خرید خالی است";

        updateSummary();

        return;

      }


      empty.classList.add("hidden");

      clearButton.classList.remove("hidden");


      countLabel.textContent =
        `${new Intl.NumberFormat("fa-IR").format(totalItems(cart))} محصول در سبد خرید`;


      cart.forEach((item, index) => {

        const card =
          document.createElement("article");

        card.className =
          "group relative overflow-hidden rounded-[26px] border border-black/[0.07] bg-white/75 p-3 shadow-[0_20px_60px_rgba(36,28,21,.05)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(36,28,21,.10)] dark:border-white/[0.08] dark:bg-white/[0.035]";


        card.innerHTML = `

          <div class="flex flex-col gap-4 sm:flex-row">

            <!-- Image -->
            <div class="relative h-52 shrink-0 overflow-hidden rounded-[20px] sm:h-44 sm:w-52">

              <img loading="lazy" decoding="async"
                src="${esc(item.image || "img/sofatable.jpg")}"
                alt="${esc((mgEN && item.nameEn) || item.name || "")}"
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
                      ${esc(item.category || "محصول مرگن")}
                    </p>

                    <h3 class="mt-2 text-lg font-bold">
                      ${esc((mgEN && item.nameEn) || item.name || "محصول")}
                    </h3>

                    <p class="mt-1 text-[9px] tracking-[0.2em] text-[#7C6C58] dark:text-[#A9B7AF]">
                      ${esc(item.englishName || "MERGEN")}
                    </p>

                  </div>

                  <button
                    type="button"
                    onclick="removeItem(${index})"
                    class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm text-[#7C6C58] transition-all duration-300 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10"
                    aria-label="حذف محصول"
                  >
                    ×
                  </button>

                </div>


                <div class="mt-5 flex flex-wrap items-center gap-2">

                  <span class="rounded-full bg-black/5 px-3 py-1.5 text-[10px] text-[#7C6C58] dark:bg-white/5 dark:text-[#A9B7AF]">
                    ${esc(item.material || "ساخت سفارشی")}
                  </span>

                  <span class="flex items-center gap-2 rounded-full bg-black/5 px-3 py-1.5 text-[10px] text-[#7C6C58] dark:bg-white/5 dark:text-[#A9B7AF]">

                    <span
                      class="h-2.5 w-2.5 rounded-full border border-black/10"
                      style="background:${esc(item.colorHex || "#17251F")}"
                    ></span>

                    ${esc(item.color || "انتخابی")}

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
                    −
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
                    قیمت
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

    }


    /* ---------------------------------------------
       Quantity
    --------------------------------------------- */

    function changeQuantity(index, delta) {

      const cart =
        getCart();

      if (!cart[index]) return;

      cart[index].qty =
        Math.max(
          1,
          Number(cart[index].qty || 1) + delta
        );

      saveCart(cart);

      renderCart();

    }


    /* ---------------------------------------------
       Remove
    --------------------------------------------- */

    function removeItem(index) {

      const cart =
        getCart();

      if (!cart[index]) return;

      const name =
        cart[index].name || "این محصول";

      cart.splice(index, 1);

      saveCart(cart);

      renderCart();

      showToast(
        `${name} از سبد حذف شد`
      );

    }


    /* ---------------------------------------------
       Clear
    --------------------------------------------- */

    document
      .getElementById("clearCartBtn")
      .addEventListener("click", () => {

        const cart =
          getCart();

        if (!cart.length) return;

        const confirmed =
          confirm(
            "آیا از حذف همه محصولات مطمئن هستید؟"
          );

        if (!confirmed) return;

        localStorage.removeItem(CART_KEY);

        discountRate = 0;

        renderCart();

        showToast(
          "سبد خرید خالی شد"
        );

      });


    /* ---------------------------------------------
       Summary
    --------------------------------------------- */

    function updateSummary() {

      const cart =
        getCart();

      const sub =
        subtotal(cart);

      const discount =
        Math.round(
          sub * discountRate
        );

      const total =
        Math.max(
          0,
          sub - discount
        );


      document.getElementById("subtotal")
        .textContent =
        toman(sub);


      document.getElementById("discount")
        .textContent =
        discount
          ? toman(discount)
          : "۰ تومان";


      document.getElementById("total")
        .textContent =
        toman(total);


      document.getElementById("checkoutTotal")
        .textContent =
        toman(total);


      document.getElementById("checkoutBtn")
        .disabled =
        !cart.length;

    }


    /* ---------------------------------------------
       Coupon
    --------------------------------------------- */

    document
      .getElementById("couponBtn")
      .addEventListener("click", () => {

        const input =
          document.getElementById("couponInput");

        const message =
          document.getElementById("couponMessage");

        const code =
          input.value
            .trim()
            .toUpperCase();


        if (code === "MERGEN10") {

          discountRate = 0.10;

          message.textContent =
            "کد تخفیف با موفقیت اعمال شد.";

          updateSummary();

          showToast(
            "۱۰٪ تخفیف اعمال شد"
          );

          return;

        }


        discountRate = 0;

        message.textContent =
          "کد تخفیف معتبر نیست.";

        updateSummary();

      });


    /* ---------------------------------------------
       Demo Product
    --------------------------------------------- */

    const demoProduct = {

      id: "console-sepideh",

      name: "میز کنسول سپیده",

      englishName: "Sepideh",

      category: "میز کنسول",

      material: "MDF با روکش سفارشی",

      color: "سبز تیره",

      colorHex: "#17251F",

      price: 18000000,

      qty: 1,

      image: "img/console.webp"

    };


    function addDemoProduct() {

      const cart =
        getCart();

      const existing =
        cart.find(
          item =>
            item.id === demoProduct.id
        );


      if (existing) {

        existing.qty =
          Number(existing.qty || 1) + 1;

      } else {

        cart.push({
          ...demoProduct
        });

      }


      saveCart(cart);

      renderCart();

      showToast(
        "میز کنسول آورا به سبد اضافه شد"
      );

    }


    document
      .getElementById("demoProductBtn")
      .addEventListener(
        "click",
        addDemoProduct
      );


    /* ---------------------------------------------
       Checkout
    --------------------------------------------- */

    const checkoutModal =
      document.getElementById("checkoutModal");

    const checkoutStep1 =
      document.getElementById("checkoutStep1");

    const checkoutStep2 =
      document.getElementById("checkoutStep2");

    const checkoutStep3 =
      document.getElementById("checkoutStep3");


    function openCheckout() {

      if (!getCart().length) {

        showToast(
          "ابتدا یک محصول به سبد اضافه کنید"
        );

        return;

      }

      checkoutModal.classList.remove("hidden");

      checkoutModal.classList.add("flex");

      document.body.classList.add("overflow-hidden");

      showStep(1);

    }


    function closeCheckout() {

      checkoutModal.classList.add("hidden");

      checkoutModal.classList.remove("flex");

      document.body.classList.remove("overflow-hidden");

    }


    function showStep(step) {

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

          const active =
            index + 1 === step;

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

    }


    document
      .getElementById("checkoutBtn")
      .addEventListener(
        "click",
        openCheckout
      );


    document
      .getElementById("closeCheckout")
      .addEventListener(
        "click",
        closeCheckout
      );


    checkoutModal.addEventListener(
      "click",
      event => {

        if (
          event.target === checkoutModal
        ) {
          closeCheckout();
        }

      }
    );


    document
      .getElementById("toStep2")
      .addEventListener(
        "click",
        () => {

          const name =
            document
              .getElementById("customerName")
              .value.trim();

          const phone =
            document
              .getElementById("customerPhone")
              .value.trim();


          if (!name || !phone) {

            showToast(
              "نام و شماره تماس را وارد کنید"
            );

            return;

          }

          showStep(2);

        }
      );


    document
      .getElementById("backToStep1")
      .addEventListener(
        "click",
        () => showStep(1)
      );


    document
      .getElementById("toStep3")
      .addEventListener(
        "click",
        () => {

          const address =
            document
              .getElementById("customerAddress")
              .value.trim();

          const city =
            document
              .getElementById("customerCity")
              .value.trim();


          if (!address || !city) {

            showToast(
              "آدرس و شهر را وارد کنید"
            );

            return;

          }


          updateSummary();

          showStep(3);

        }
      );


    document
      .getElementById("backToStep2")
      .addEventListener(
        "click",
        () => showStep(2)
      );


    document
      .getElementById("finalPayment")
      .addEventListener("click", async () => {
        const cart = getCart();
        if (!cart.length) return;
        const v = id => document.getElementById(id).value.trim();
        const sub = subtotal(cart);
        const lines = [
          "سلام، سفارش از سایت مرگن:",
          ...cart.map(i => `• ${i.name}${i.color ? " - " + i.color : ""} × ${i.qty}: ${toman(i.price * i.qty)}`),
          `مبلغ: ${toman(sub - Math.round(sub * discountRate))}${discountRate ? " (با تخفیف)" : ""}`,
          `نام: ${v("customerName")}`,
          `تلفن: ${v("customerPhone")}`,
          `نشانی: ${v("customerCity")}، ${v("customerAddress")}`,
          v("customerNote") && `توضیحات: ${v("customerNote")}`
        ];
        try {
          const { code } = await mgApi("orders", { type: "cart", name: v("customerName"), phone: v("customerPhone"),
            details: lines.slice(1).filter(Boolean).join("\n") });
          lines.splice(1, 0, `کد رهگیری: ${code}`);
        } catch (err) {
          if (!confirm(`سفارش در سایت ثبت نشد: ${err.message}\nاز طریق واتساپ ارسال شود؟`)) return;
        }
        location.href = "https://wa.me/989119725419?text=" + encodeURIComponent(lines.filter(Boolean).join("\n"));
      });


    /* ---------------------------------------------
       Initial Render
    --------------------------------------------- */

    renderCart();


window.changeQuantity = changeQuantity;
window.removeItem = removeItem;
} catch (e) { console.error('MERGEN JS [PAGE cart]:', e); }
};
