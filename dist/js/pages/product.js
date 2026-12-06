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

  // src/site/pages/product.js
  function product_default() {
    try {
      document.addEventListener("DOMContentLoaded", () => {
        const params = new URLSearchParams(window.location.search);
        const productId = params.get("id");
        const product = typeof products !== "undefined" ? products[productId] : null;
        if (!product) {
          document.title = "MERGEN \u2014 Product Not Found";
          const main = document.querySelector("main");
          if (main) {
            main.innerHTML = `
                <div class="min-h-screen flex flex-col items-center justify-center px-6 text-center">

                    <p class="text-[9px] tracking-[.4em] text-[#c1a96f] mb-6">
                        MERGEN / 404
                    </p>

                    <h1 class="serif text-5xl text-[#e8dfca]">
                        \u0645\u062D\u0635\u0648\u0644 \u067E\u06CC\u062F\u0627 \u0646\u0634\u062F
                    </h1>

                    <p class="mt-5 text-sm text-[#77756e]">
                        \u0627\u06CC\u0646 \u0645\u062D\u0635\u0648\u0644 \u062F\u0631 \u06A9\u0627\u0644\u06A9\u0634\u0646 \u0645\u0631\u06AF\u0646 \u0648\u062C\u0648\u062F \u0646\u062F\u0627\u0631\u062F.
                    </p>

                    <a href="collection.html"
                       class="mt-10 border border-[#8d7950]/60
                              px-8 py-4
                              text-[9px] tracking-[.25em]
                              text-[#c1a96f]
                              hover:bg-[#c1a96f]
                              hover:text-[#080908]
                              transition">
                        \u0628\u0627\u0632\u06AF\u0634\u062A \u0628\u0647 \u06A9\u0627\u0644\u06A9\u0634\u0646
                    </a>

                </div>
            `;
          }
          return;
        }
        document.title = `MERGEN \u2014 ${product.englishName || product.name}`;
        const breadcrumb = document.getElementById("breadcrumbName");
        if (breadcrumb)
          breadcrumb.textContent = product.name;
        const name = document.getElementById("productName");
        if (name)
          name.textContent = product.name;
        const englishName = document.getElementById("productEnglishName");
        if (englishName)
          englishName.textContent = product.englishName;
        const description = document.getElementById("productDescription");
        if (description)
          description.textContent = product.description;
        const category = document.getElementById("productCategory");
        if (category)
          category.textContent = product.category;
        const metaCategory = document.getElementById("metaCategory");
        if (metaCategory)
          metaCategory.textContent = product.category;
        const metaMaterial = document.getElementById("metaMaterial");
        if (metaMaterial)
          metaMaterial.textContent = product.materials?.join(" / ") || "\u2014";
        const metaDesigner = document.getElementById("metaDesigner");
        if (metaDesigner)
          metaDesigner.textContent = "MERGEN";
        const images = Array.isArray(product.images) ? product.images : [];
        const mainImage = document.getElementById("mainImage");
        const thumbnails = document.getElementById("thumbnails");
        const counter = document.getElementById("imageCounter");
        let currentImage = 0;
        function showImage(index) {
          if (!images.length) {
            if (mainImage)
              mainImage.style.display = "none";
            if (counter)
              counter.textContent = "NO IMAGE";
            return;
          }
          currentImage = (index + images.length) % images.length;
          if (mainImage) {
            mainImage.style.opacity = "0";
            setTimeout(() => {
              mainImage.src = images[currentImage];
              mainImage.alt = product.name;
              mainImage.style.opacity = "1";
            }, 120);
          }
          if (counter) {
            counter.textContent = `${String(currentImage + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;
          }
          document.querySelectorAll(".thumb").forEach((thumb, i) => {
            thumb.classList.toggle(
              "active",
              i === currentImage
            );
          });
        }
        if (thumbnails) {
          thumbnails.innerHTML = "";
          images.forEach((image, index) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "thumb aspect-square overflow-hidden border border-[#8d7950]/20 opacity-60";
            button.innerHTML = `
                <img
                    src="${image}"
                    alt="${product.name}"
                    class="w-full h-full object-cover"
                >
            `;
            button.addEventListener(
              "click",
              () => showImage(index)
            );
            thumbnails.appendChild(button);
          });
        }
        const prev = document.getElementById("prevImage");
        if (prev) {
          prev.addEventListener(
            "click",
            () => showImage(currentImage - 1)
          );
        }
        const next = document.getElementById("nextImage");
        if (next) {
          next.addEventListener(
            "click",
            () => showImage(currentImage + 1)
          );
        }
        showImage(0);
        const specifications = document.getElementById("specifications");
        if (specifications) {
          specifications.innerHTML = "";
          if (product.dimensions) {
            Object.entries(product.dimensions).forEach(([key, value]) => {
              const labels = {
                width: "\u0639\u0631\u0636",
                depth: "\u0639\u0645\u0642",
                height: "\u0627\u0631\u062A\u0641\u0627\u0639"
              };
              const row = document.createElement("div");
              row.className = "border-b border-[#8d7950]/20 py-6 px-1 flex items-center justify-between gap-6";
              row.innerHTML = `
                        <span class="text-[9px] tracking-[.2em] text-[#77756e]">
                            ${labels[key] || key}
                        </span>

                        <span class="text-sm text-[#b6b1a5]">
                            ${value}
                        </span>
                    `;
              specifications.appendChild(row);
            });
          }
          if (product.materials?.length) {
            const row = document.createElement("div");
            row.className = "border-b border-[#8d7950]/20 py-6 px-1 flex items-center justify-between gap-6";
            row.innerHTML = `
                <span class="text-[9px] tracking-[.2em] text-[#77756e]">
                    \u0645\u062A\u0631\u06CC\u0627\u0644
                </span>

                <span class="text-sm text-[#b6b1a5] text-left">
                    ${product.materials.join(" / ")}
                </span>
            `;
            specifications.appendChild(row);
          }
          if (product.features?.length) {
            const row = document.createElement("div");
            row.className = "border-b border-[#8d7950]/20 py-6 px-1 flex items-start justify-between gap-6";
            row.innerHTML = `
                <span class="text-[9px] tracking-[.2em] text-[#77756e]">
                    \u0648\u06CC\u0698\u06AF\u06CC\u200C\u0647\u0627
                </span>

                <div class="text-sm text-[#b6b1a5] text-left leading-7">
                    ${product.features.join("<br>")}
                </div>
            `;
            specifications.appendChild(row);
          }
        }
        const colorOptions = document.getElementById("colorOptions");
        if (colorOptions) {
          colorOptions.innerHTML = "";
          if (!product.colors?.length) {
            colorOptions.innerHTML = `
                <div class="col-span-full
                            border border-[#8d7950]/20
                            p-8 text-center">

                    <p class="text-[10px] text-[#77756e]">
                        \u0627\u0645\u06A9\u0627\u0646 \u0627\u0646\u062A\u062E\u0627\u0628 \u0631\u0646\u06AF \u0628\u0631 \u0627\u0633\u0627\u0633 \u0633\u0641\u0627\u0631\u0634
                    </p>

                </div>
            `;
          } else {
            product.colors.forEach((color) => {
              const item = document.createElement("div");
              item.className = "border border-[#8d7950]/20 p-4";
              item.innerHTML = `
                    <div class="flex items-center gap-4">

                        <span
                            class="w-8 h-8 rounded-full border border-white/10"
                            style="background:${color.value}">
                        </span>

                        <span class="text-xs text-[#a8a398]">
                            ${color.name}
                        </span>

                    </div>
                `;
              colorOptions.appendChild(item);
            });
          }
        }
        const whatsappButton = document.getElementById("whatsappButton");
        if (whatsappButton) {
          const message = encodeURIComponent(
            `\u0633\u0644\u0627\u0645\u060C \u0628\u0631\u0627\u06CC \u0645\u062D\u0635\u0648\u0644 ${product.name} \u0627\u0632 \u06A9\u0627\u0644\u06A9\u0634\u0646 \u0645\u0631\u06AF\u0646 \u0642\u06CC\u0645\u062A \u0645\u06CC\u200C\u062E\u0648\u0627\u0633\u062A\u0645.`
          );
          const whatsappNumber = "YOUR_WHATSAPP_NUMBER";
          whatsappButton.href = `https://wa.me/${whatsappNumber}?text=${message}`;
        }
        const storyText = document.getElementById("storyText");
        if (storyText) {
          storyText.textContent = product.description;
        }
        const materialText = document.getElementById("materialText");
        if (materialText && product.materials?.length) {
          materialText.textContent = `\u062F\u0631 \u0633\u0627\u062E\u062A ${product.name} \u0627\u0632 ${product.materials.join("\u060C ")} \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0634\u062F\u0647 \u0627\u0633\u062A. \u0627\u0646\u062A\u062E\u0627\u0628 \u0645\u062A\u0631\u06CC\u0627\u0644 \u062F\u0631 \u06A9\u0646\u0627\u0631 \u0627\u062C\u0631\u0627\u06CC \u062F\u0642\u06CC\u0642 \u062C\u0632\u0626\u06CC\u0627\u062A\u060C \u0628\u062E\u0634\u06CC \u0627\u0632 \u0634\u062E\u0635\u06CC\u062A \u0627\u06CC\u0646 \u0645\u062D\u0635\u0648\u0644 \u0631\u0627 \u0634\u06A9\u0644 \u0645\u06CC\u200C\u062F\u0647\u062F.`;
        }
        const relatedContainer = document.getElementById("relatedProducts");
        if (relatedContainer) {
          relatedContainer.innerHTML = "";
          const relatedProducts = (product.related || []).map((id) => products[id]).filter(Boolean).slice(0, 3);
          relatedProducts.forEach((item) => {
            const image = item.images?.[0] || "";
            const card = document.createElement("a");
            card.href = `product.html?id=${item.id}`;
            card.className = "related-card group block";
            card.innerHTML = `

                <div class="relative
                            aspect-[4/5]
                            overflow-hidden
                            bg-[#0d0f0e]
                            border border-[#8d7950]/20">

                    <img
                        src="${image}"
                        alt="${item.name}"
                        class="w-full h-full object-cover"
                    >

                    <div class="absolute inset-0
                                bg-gradient-to-t
                                from-black/50
                                via-transparent
                                to-transparent
                                opacity-60
                                group-hover:opacity-30
                                transition">
                    </div>

                </div>


                <div class="mt-5 flex items-start justify-between gap-5">

                    <div>

                        <h3 class="serif text-xl text-[#e8dfca]">
                            ${item.name}
                        </h3>

                        <p class="mt-2 text-[8px]
                                  tracking-[.25em]
                                  text-[#77756e]">
                            ${item.englishName || "MERGEN"}
                        </p>

                    </div>

                    <span class="text-[#c1a96f] text-sm">
                        \u2192
                    </span>

                </div>

            `;
            relatedContainer.appendChild(card);
          });
          if (!relatedProducts.length) {
            relatedContainer.innerHTML = `
                <div class="col-span-full
                            border border-[#8d7950]/20
                            py-16 text-center">

                    <p class="text-[9px] tracking-[.25em]
                              text-[#66655f]">
                        MORE PRODUCTS COMING SOON
                    </p>

                </div>
            `;
          }
        }
        document.addEventListener("keydown", (event) => {
          if (event.key === "ArrowLeft") {
            showImage(currentImage + 1);
          }
          if (event.key === "ArrowRight") {
            showImage(currentImage - 1);
          }
        });
      });
    } catch (e) {
      console.error("MERGEN JS [PAGE product]:", e);
    }
  }
  var init_product = __esm({
    "src/site/pages/product.js"() {
      init_core();
    }
  });

  // src/site/entries/product.js
  var require_product = __commonJS({
    "src/site/entries/product.js"() {
      init_core();
      init_product();
      start(product_default, "product");
    }
  });
  require_product();
})();
