import { PAGES } from '../core/registry.js';
import { products } from '../data/products.js';

   PAGE · PRODUCT (موقت)  —  فایل: product.html
   ---------------------------------------------------------------------------- */
PAGES['product'] = function () {
try {
document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       PRODUCT
    ========================================= */

    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");

    const product =
        typeof products !== "undefined"
            ? products[productId]
            : null;


    /* =========================================
       PRODUCT NOT FOUND
    ========================================= */

    if (!product) {

        document.title = "MERGEN — Product Not Found";

        const main = document.querySelector("main");

        if (main) {
            main.innerHTML = `
                <div class="min-h-screen flex flex-col items-center justify-center px-6 text-center">

                    <p class="text-[9px] tracking-[.4em] text-[#c1a96f] mb-6">
                        MERGEN / 404
                    </p>

                    <h1 class="serif text-5xl text-[#e8dfca]">
                        محصول پیدا نشد
                    </h1>

                    <p class="mt-5 text-sm text-[#77756e]">
                        این محصول در کالکشن مرگن وجود ندارد.
                    </p>

                    <a href="collection.html"
                       class="mt-10 border border-[#8d7950]/60
                              px-8 py-4
                              text-[9px] tracking-[.25em]
                              text-[#c1a96f]
                              hover:bg-[#c1a96f]
                              hover:text-[#080908]
                              transition">
                        بازگشت به کالکشن
                    </a>

                </div>
            `;
        }

        return;
    }


    /* =========================================
       BASIC INFO
    ========================================= */

    document.title =
        `MERGEN — ${product.englishName || product.name}`;

    const breadcrumb =
        document.getElementById("breadcrumbName");

    if (breadcrumb)
        breadcrumb.textContent = product.name;


    const name =
        document.getElementById("productName");

    if (name)
        name.textContent = product.name;


    const englishName =
        document.getElementById("productEnglishName");

    if (englishName)
        englishName.textContent = product.englishName;


    const description =
        document.getElementById("productDescription");

    if (description)
        description.textContent = product.description;


    const category =
        document.getElementById("productCategory");

    if (category)
        category.textContent = product.category;


    const metaCategory =
        document.getElementById("metaCategory");

    if (metaCategory)
        metaCategory.textContent = product.category;


    const metaMaterial =
        document.getElementById("metaMaterial");

    if (metaMaterial)
        metaMaterial.textContent =
            product.materials?.join(" / ") || "—";


    const metaDesigner =
        document.getElementById("metaDesigner");

    if (metaDesigner)
        metaDesigner.textContent = "MERGEN";


    /* =========================================
       GALLERY
    ========================================= */

    const images = Array.isArray(product.images)
        ? product.images
        : [];


    const mainImage =
        document.getElementById("mainImage");

    const thumbnails =
        document.getElementById("thumbnails");

    const counter =
        document.getElementById("imageCounter");


    let currentImage = 0;


    function showImage(index) {

        if (!images.length) {

            if (mainImage)
                mainImage.style.display = "none";

            if (counter)
                counter.textContent = "NO IMAGE";

            return;
        }


        currentImage =
            (index + images.length) % images.length;


        if (mainImage) {

            mainImage.style.opacity = "0";


            setTimeout(() => {

                mainImage.src =
                    images[currentImage];

                mainImage.alt =
                    product.name;

                mainImage.style.opacity = "1";

            }, 120);

        }


        if (counter) {

            counter.textContent =
                `${String(currentImage + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;

        }


        document
            .querySelectorAll(".thumb")
            .forEach((thumb, i) => {

                thumb.classList.toggle(
                    "active",
                    i === currentImage
                );

            });

    }


    if (thumbnails) {

        thumbnails.innerHTML = "";


        images.forEach((image, index) => {

            const button =
                document.createElement("button");

            button.type = "button";

            button.className =
                "thumb aspect-square overflow-hidden border border-[#8d7950]/20 opacity-60";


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


    const prev =
        document.getElementById("prevImage");

    if (prev) {

        prev.addEventListener(
            "click",
            () => showImage(currentImage - 1)
        );

    }


    const next =
        document.getElementById("nextImage");

    if (next) {

        next.addEventListener(
            "click",
            () => showImage(currentImage + 1)
        );

    }


    showImage(0);


    /* =========================================
       SPECIFICATIONS
    ========================================= */

    const specifications =
        document.getElementById("specifications");


    if (specifications) {

        specifications.innerHTML = "";


        /* Dimensions */

        if (product.dimensions) {

            Object.entries(product.dimensions)
                .forEach(([key, value]) => {

                    const labels = {
                        width: "عرض",
                        depth: "عمق",
                        height: "ارتفاع"
                    };


                    const row =
                        document.createElement("div");

                    row.className =
                        "border-b border-[#8d7950]/20 py-6 px-1 flex items-center justify-between gap-6";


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


        /* Materials */

        if (product.materials?.length) {

            const row =
                document.createElement("div");

            row.className =
                "border-b border-[#8d7950]/20 py-6 px-1 flex items-center justify-between gap-6";


            row.innerHTML = `
                <span class="text-[9px] tracking-[.2em] text-[#77756e]">
                    متریال
                </span>

                <span class="text-sm text-[#b6b1a5] text-left">
                    ${product.materials.join(" / ")}
                </span>
            `;


            specifications.appendChild(row);

        }


        /* Features */

        if (product.features?.length) {

            const row =
                document.createElement("div");

            row.className =
                "border-b border-[#8d7950]/20 py-6 px-1 flex items-start justify-between gap-6";


            row.innerHTML = `
                <span class="text-[9px] tracking-[.2em] text-[#77756e]">
                    ویژگی‌ها
                </span>

                <div class="text-sm text-[#b6b1a5] text-left leading-7">
                    ${product.features.join("<br>")}
                </div>
            `;


            specifications.appendChild(row);

        }

    }


    /* =========================================
       COLORS
    ========================================= */

    const colorOptions =
        document.getElementById("colorOptions");


    if (colorOptions) {

        colorOptions.innerHTML = "";


        if (!product.colors?.length) {

            colorOptions.innerHTML = `
                <div class="col-span-full
                            border border-[#8d7950]/20
                            p-8 text-center">

                    <p class="text-[10px] text-[#77756e]">
                        امکان انتخاب رنگ بر اساس سفارش
                    </p>

                </div>
            `;

        } else {

            product.colors.forEach(color => {

                const item =
                    document.createElement("div");

                item.className =
                    "border border-[#8d7950]/20 p-4";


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


    /* =========================================
       WHATSAPP
    ========================================= */

    const whatsappButton =
        document.getElementById("whatsappButton");


    if (whatsappButton) {

        const message =
            encodeURIComponent(
                `سلام، برای محصول ${product.name} از کالکشن مرگن قیمت می‌خواستم.`
            );


        /*
          شماره واقعی واتساپ مرگن را اینجا قرار بده.
          مثال:
          989121234567
        */

        const whatsappNumber =
            "YOUR_WHATSAPP_NUMBER";


        whatsappButton.href =
            `https://wa.me/${whatsappNumber}?text=${message}`;

    }


    /* =========================================
       STORY
    ========================================= */

    const storyText =
        document.getElementById("storyText");


    if (storyText) {

        storyText.textContent =
            product.description;

    }


    /* =========================================
       MATERIAL TEXT
    ========================================= */

    const materialText =
        document.getElementById("materialText");


    if (materialText && product.materials?.length) {

        materialText.textContent =
            `در ساخت ${product.name} از ${product.materials.join("، ")} استفاده شده است. انتخاب متریال در کنار اجرای دقیق جزئیات، بخشی از شخصیت این محصول را شکل می‌دهد.`;

    }


    /* =========================================
       RELATED PRODUCTS
    ========================================= */

    const relatedContainer =
        document.getElementById("relatedProducts");


    if (relatedContainer) {

        relatedContainer.innerHTML = "";


        const relatedProducts =
            (product.related || [])
                .map(id => products[id])
                .filter(Boolean)
                .slice(0, 3);


        relatedProducts.forEach(item => {

            const image =
                item.images?.[0] || "";


            const card =
                document.createElement("a");


            card.href =
                `product.html?id=${item.id}`;


            card.className =
                "related-card group block";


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
                        →
                    </span>

                </div>

            `;


            relatedContainer.appendChild(card);

        });


        /* اگر محصول مرتبط هنوز در products.js وجود ندارد */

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


    /* =========================================
       KEYBOARD GALLERY
    ========================================= */

    document.addEventListener("keydown", event => {

        if (event.key === "ArrowLeft") {
            showImage(currentImage + 1);
        }

        if (event.key === "ArrowRight") {
            showImage(currentImage - 1);
        }

    });

});
} catch (e) { console.error('MERGEN JS [PAGE product]:', e); }
};

/* ----------------------------------------------------------------------------
