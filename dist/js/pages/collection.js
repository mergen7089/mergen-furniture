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
  var products;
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
      products = {
        "aura-console": {
          id: "aura-console",
          name: "\u0645\u06CC\u0632 \u06A9\u0646\u0633\u0648\u0644 \u0622\u0648\u0631\u0627",
          englishName: "AURA CONSOLE",
          category: "\u0645\u06CC\u0632 \u06A9\u0646\u0633\u0648\u0644",
          collection: "Living Collection",
          description: "\u0645\u06CC\u0632 \u06A9\u0646\u0633\u0648\u0644 \u0622\u0648\u0631\u0627 \u0628\u0627 \u062A\u0631\u06A9\u06CC\u0628 \u062E\u0637\u0648\u0637 \u0645\u06CC\u0646\u06CC\u0645\u0627\u0644\u060C \u062A\u0646\u0627\u0633\u0628\u0627\u062A \u0638\u0631\u06CC\u0641 \u0648 \u062C\u0632\u0626\u06CC\u0627\u062A \u062F\u0642\u06CC\u0642 \u0637\u0631\u0627\u062D\u06CC \u0634\u062F\u0647 \u0627\u0633\u062A\u061B \u0645\u062D\u0635\u0648\u0644\u06CC \u06A9\u0647 \u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u062F \u0628\u0647\u200C\u0639\u0646\u0648\u0627\u0646 \u0646\u0642\u0637\u0647 \u06A9\u0627\u0646\u0648\u0646\u06CC \u0648\u0631\u0648\u062F\u06CC\u060C \u0646\u0634\u06CC\u0645\u0646 \u06CC\u0627 \u0641\u0636\u0627\u06CC \u067E\u0630\u06CC\u0631\u0627\u06CC\u06CC \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0634\u0648\u062F.",
          images: [
            "assets/products/aura-01.webp",
            "assets/products/aura-02.webp",
            "assets/products/aura-03.webp",
            "assets/products/aura-04.webp",
            "assets/products/aura-05.webp"
          ],
          colors: [
            {
              name: "\u0633\u0628\u0632 \u062A\u06CC\u0631\u0647",
              value: "#17251F"
            },
            {
              name: "\u0645\u0634\u06A9\u06CC",
              value: "#111111"
            },
            {
              name: "\u06AF\u0631\u062F\u0648\u06CC\u06CC",
              value: "#5A4030"
            }
          ],
          dimensions: {
            width: "180 cm",
            depth: "42 cm",
            height: "78 cm"
          },
          materials: [
            "MDF",
            "\u0631\u0648\u06A9\u0634 \u0686\u0648\u0628 \u0637\u0628\u06CC\u0639\u06CC",
            "\u0631\u0646\u06AF \u067E\u0644\u06CC\u200C\u0627\u0648\u0631\u062A\u0627\u0646"
          ],
          features: [
            "\u0637\u0631\u0627\u062D\u06CC \u0627\u062E\u062A\u0635\u0627\u0635\u06CC \u0645\u0631\u06AF\u0646",
            "\u0633\u0627\u062E\u062A \u0633\u0641\u0627\u0631\u0634\u06CC",
            "\u0642\u0627\u0628\u0644\u06CC\u062A \u0627\u0646\u062A\u062E\u0627\u0628 \u0631\u0646\u06AF",
            "\u0627\u062C\u0631\u0627\u06CC \u062F\u0642\u06CC\u0642 \u062C\u0632\u0626\u06CC\u0627\u062A CNC"
          ],
          related: [
            "aura-coffee-table",
            "nora-console",
            "line-side-table"
          ]
        }
      };
    }
  });

  // src/site/pages/collection.js
  function collection_default() {
    try {
      let normalizeCategory = function(category) {
        const value = category.toLowerCase();
        if (value.includes("sofa") || value.includes("\u0645\u0628\u0644")) {
          return "sofas";
        }
        if (value.includes("seat") || value.includes("chair") || value.includes("\u0635\u0646\u062F\u0644\u06CC")) {
          return "seating";
        }
        if (value.includes("table") || value.includes("\u0645\u06CC\u0632")) {
          return "tables";
        }
        if (value.includes("storage") || value.includes("console") || value.includes("\u06A9\u0646\u0633\u0648\u0644")) {
          return "storage";
        }
        return "all";
      }, renderProducts = function(list) {
        productsGrid.innerHTML = "";
        productCount.textContent = `${String(list.length).padStart(2, "0")} \u0645\u062D\u0635\u0648\u0644`;
        list.forEach((product, index) => {
          const card = document.createElement("a");
          card.href = `product.html?id=${product.id}`;
          let layoutClass = "";
          if (index % 5 === 0) {
            layoutClass = "md:col-span-2 md:w-[78%]";
          } else if (index % 5 === 1) {
            layoutClass = "md:w-[82%] md:mr-auto";
          } else if (index % 5 === 2) {
            layoutClass = "md:w-[86%]";
          } else if (index % 5 === 3) {
            layoutClass = "md:w-[78%] md:mr-auto";
          } else {
            layoutClass = "md:col-span-2 md:w-[70%] md:mx-auto";
          }
          card.className = `product-card group reveal ${layoutClass}`;
          card.innerHTML = `

        <div
          class="relative
                 aspect-[1.22/1]
                 overflow-hidden
                 bg-[#101210]"
        >

          <img
            src="${product.images[0]}"
            alt="${product.name}"
            class="product-image
                   w-full h-full
                   object-cover"
          >

          <div
            class="absolute
                   inset-0
                   bg-gradient-to-t
                   from-black/20
                   via-transparent
                   to-transparent
                   opacity-0
                   group-hover:opacity-100
                   transition duration-500"
          ></div>

        </div>


        <div
          class="product-info
                 pt-5
                 pr-1"
        >

          <div
            class="text-[9px]
                   text-white/35
                   mb-3"
          >
            ${product.category}
          </div>


          <h2
            class="product-name
                   serif
                   text-2xl
                   md:text-[28px]
                   font-normal"
          >
            ${product.name}
          </h2>


          <div
            class="mt-2
                   text-[9px]
                   tracking-[.12em]
                   text-white/35"
          >
            ${product.englishName}
          </div>


          <div
            class="mt-4
                   text-[10px]
                   text-[#c1a96f]"
          >
            \u0645\u0634\u0627\u0647\u062F\u0647 \u0645\u062D\u0635\u0648\u0644 \u2190
          </div>

        </div>

      `;
          productsGrid.appendChild(card);
        });
      };
      const productsGrid = document.getElementById("productsGrid");
      const productCount = document.getElementById("productCount");
      const allProducts = Object.values(products);
      renderProducts(allProducts);
      document.querySelectorAll("[data-category]").forEach((button) => {
        button.addEventListener(
          "click",
          () => {
            const category = button.dataset.category;
            document.querySelectorAll(".filter-item").forEach((item) => {
              item.classList.remove("active");
            });
            document.querySelectorAll(
              `.filter-item[data-category="${category}"]`
            ).forEach((item) => {
              item.classList.add("active");
            });
            if (category === "all") {
              renderProducts(allProducts);
            } else {
              const filtered = allProducts.filter(
                (product) => normalizeCategory(
                  product.category
                ) === category
              );
              renderProducts(filtered);
            }
            mobileFilter.classList.add("hidden");
          }
        );
      });
      const mobileFilter = document.getElementById("mobileFilter");
      document.getElementById("mobileFilterButton").addEventListener(
        "click",
        () => {
          mobileFilter.classList.remove(
            "hidden"
          );
        }
      );
      document.getElementById("closeMobileFilter").addEventListener(
        "click",
        () => {
          mobileFilter.classList.add(
            "hidden"
          );
        }
      );
      document.querySelectorAll(".color-filter").forEach((button) => {
        button.addEventListener(
          "click",
          () => {
            document.querySelectorAll(".color-filter").forEach((item) => {
              item.style.boxShadow = "none";
            });
            button.style.boxShadow = "0 0 0 1px #e8dfca";
            const color = button.dataset.color;
            if (color === "all") {
              renderProducts(allProducts);
              return;
            }
            const filtered = allProducts.filter((product) => {
              return product.colors?.some(
                (item) => item.name.toLowerCase().includes(color)
              );
            });
            renderProducts(filtered);
          }
        );
      });
    } catch (e) {
      console.error("MERGEN JS [PAGE collection]:", e);
    }
  }
  var init_collection = __esm({
    "src/site/pages/collection.js"() {
      init_core();
    }
  });

  // src/site/entries/collection.js
  var require_collection = __commonJS({
    "src/site/entries/collection.js"() {
      init_core();
      init_collection();
      start(collection_default, "collection");
    }
  });
  require_collection();
})();
