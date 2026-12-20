import { PAGES } from '../core/registry.js';
import { products } from '../data/products.js';

   PAGE · COLLECTION (موقت)  —  فایل: collection.html
   ---------------------------------------------------------------------------- */
PAGES['collection'] = function () {
try {
        const productsGrid =
            document.getElementById("productsGrid");

        const productCount =
            document.getElementById("productCount");


        function normalizeCategory(category) {

            const value =
                category.toLowerCase();


            if (
                value.includes("sofa") ||
                value.includes("مبل")
            ) {
                return "sofas";
            }


            if (
                value.includes("seat") ||
                value.includes("chair") ||
                value.includes("صندلی")
            ) {
                return "seating";
            }


            if (
                value.includes("table") ||
                value.includes("میز")
            ) {
                return "tables";
            }


            if (
                value.includes("storage") ||
                value.includes("console") ||
                value.includes("کنسول")
            ) {
                return "storage";
            }


            return "all";

        }



        function renderProducts(list) {

            productsGrid.innerHTML = "";


            productCount.textContent =
                `${String(list.length).padStart(2, "0")} محصول`;


            list.forEach((product, index) => {

                const card =
                    document.createElement("a");


                card.href =
                    `product.html?id=${product.id}`;


                let layoutClass = "";


                if (index % 5 === 0) {

                    layoutClass =
                        "md:col-span-2 md:w-[78%]";

                } else if (index % 5 === 1) {

                    layoutClass =
                        "md:w-[82%] md:mr-auto";

                } else if (index % 5 === 2) {

                    layoutClass =
                        "md:w-[86%]";

                } else if (index % 5 === 3) {

                    layoutClass =
                        "md:w-[78%] md:mr-auto";

                } else {

                    layoutClass =
                        "md:col-span-2 md:w-[70%] md:mx-auto";

                }


                card.className =
                    `product-card group reveal ${layoutClass}`;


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
            مشاهده محصول ←
          </div>

        </div>

      `;


                productsGrid.appendChild(card);

            });

        }



        const allProducts =
            Object.values(products);


        renderProducts(allProducts);



        /* فیلتر دسته بندی */

        document
            .querySelectorAll("[data-category]")
            .forEach(button => {

                button.addEventListener(
                    "click",
                    () => {

                        const category =
                            button.dataset.category;


                        document
                            .querySelectorAll(".filter-item")
                            .forEach(item => {

                                item.classList.remove("active");

                            });


                        document
                            .querySelectorAll(
                                `.filter-item[data-category="${category}"]`
                            )
                            .forEach(item => {

                                item.classList.add("active");

                            });


                        if (category === "all") {

                            renderProducts(allProducts);

                        } else {

                            const filtered =
                                allProducts.filter(product =>
                                    normalizeCategory(
                                        product.category
                                    ) === category
                                );

                            renderProducts(filtered);

                        }


                        mobileFilter.classList.add("hidden");

                    }
                );

            });



        /* موبایل */

        const mobileFilter =
            document.getElementById("mobileFilter");


        document
            .getElementById("mobileFilterButton")
            .addEventListener(
                "click",
                () => {

                    mobileFilter.classList.remove(
                        "hidden"
                    );

                }
            );


        document
            .getElementById("closeMobileFilter")
            .addEventListener(
                "click",
                () => {

                    mobileFilter.classList.add(
                        "hidden"
                    );

                }
            );



        /* فیلتر رنگ */

        document
            .querySelectorAll(".color-filter")
            .forEach(button => {

                button.addEventListener(
                    "click",
                    () => {

                        document
                            .querySelectorAll(".color-filter")
                            .forEach(item => {

                                item.style.boxShadow =
                                    "none";

                            });


                        button.style.boxShadow =
                            "0 0 0 1px #e8dfca";


                        const color =
                            button.dataset.color;


                        if (color === "all") {

                            renderProducts(allProducts);

                            return;

                        }


                        const filtered =
                            allProducts.filter(product => {

                                return product.colors?.some(
                                    item =>
                                        item.name
                                            .toLowerCase()
                                            .includes(color)
                                );
                            });
                        renderProducts(filtered);
                    }
                );
            });

} catch (e) { console.error('MERGEN JS [PAGE collection]:', e); }
};

/* ----------------------------------------------------------------------------
