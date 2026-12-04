
/* ==========================================================
   MERGEN PRODUCT EXPERIENCE
   Shared template / Six demo products
========================================================== */

const PRODUCT_DATA = {

    arka: {
        id: "arka",
        sku: "MG-BR-001",

        name: {
            fa: "آرکا",
            en: "ARKA"
        },

        tagline: {
            fa: "تعادلی میان فرم و آرامش",
            en: "A balance of form and calm"
        },

        description: {
            fa: "ترکیبی از خطوط معماری، چوب گرم و طراحی آرام برای اتاق خواب مدرن.",
            en: "A combination of architectural lines, warm wood and calm design."
        },

        category: {
            fa: "سرویس خواب مدرن",
            en: "Modern Bedroom"
        },

        storyTitle: {
            fa: "زیبایی در تعادل است.",
            en: "Beauty lives in balance."
        },

        story: {
            fa: "آرکا با الهام از تناسبات معماری و ترکیب متریال گرم طراحی شده است. فرم ساده و جزئیات کنترل‌شده آن، فضایی آرام و هماهنگ ایجاد می‌کند.",
            en: "Inspired by architectural proportions and warm materials, ARKA creates a calm and balanced bedroom environment."
        },

        images: [
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1800&q=85",
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1400&q=85"
        ],

        materials: ["Walnut", "Fabric"],

        related: ["noma", "vetra", "liora"]
    },


    noma: {
        id: "noma",
        sku: "MG-BR-002",

        name: { fa: "نوما", en: "NOMA" },
        tagline: {
            fa: "سادگی، بدون اضافه‌گویی",
            en: "Simplicity without excess"
        },

        description: {
            fa: "طراحی مینیمال با تناسبات ساده و رنگ‌های طبیعی.",
            en: "A minimal design defined by simple proportions and natural tones."
        },

        category: {
            fa: "سرویس خواب مینیمال",
            en: "Minimal Bedroom"
        },

        storyTitle: {
            fa: "سادگی یک انتخاب است.",
            en: "Simplicity is a choice."
        },

        story: {
            fa: "نوما برای فضاهایی طراحی شده که آرامش، نظم و سادگی در اولویت قرار دارند.",
            en: "NOMA is designed for spaces where calm, order and simplicity matter."
        },

        images: [
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1800&q=85",
            "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1400&q=85"
        ],

        related: ["arka", "liora", "kian"]
    },


    vetra: {
        id: "vetra",
        sku: "MG-BR-003",

        name: { fa: "وترا", en: "VETRA" },
        tagline: {
            fa: "فرم‌هایی با شخصیت معماری",
            en: "Architectural forms with character"
        },

        description: {
            fa: "ترکیبی از خطوط عمودی، حجم‌های برجسته و چوب تیره.",
            en: "A combination of vertical lines, sculpted volumes and dark wood."
        },

        category: {
            fa: "سرویس خواب معماری",
            en: "Architectural Bedroom"
        },

        storyTitle: {
            fa: "فرم، هویت می‌سازد.",
            en: "Form creates identity."
        },

        story: {
            fa: "وترا با تأکید بر ریتم خطوط و حجم‌های هندسی، شخصیت متمایزی به فضای اتاق خواب می‌دهد.",
            en: "VETRA uses rhythm, geometry and volume to create a distinctive bedroom identity."
        },

        images: [
            "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1800&q=85",
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=85"
        ],

        related: ["arka", "soren", "kian"]
    },


    liora: {
        id: "liora",
        sku: "MG-BR-004",

        name: { fa: "لیورا", en: "LIORA" },
        tagline: {
            fa: "آرامش در خطوط نرم",
            en: "Softness in every line"
        },

        description: {
            fa: "فرم‌های منحنی و ترکیب پارچه‌های لطیف با رنگ‌های آرام.",
            en: "Curved forms and soft upholstery in a calm palette."
        },

        category: {
            fa: "سرویس خواب معاصر",
            en: "Contemporary Bedroom"
        },

        storyTitle: {
            fa: "آرامش، شکل می‌گیرد.",
            en: "Calm takes shape."
        },

        story: {
            fa: "لیورا با فرم‌های نرم و تناسبات متعادل، تجربه‌ای آرام و دلنشین خلق می‌کند.",
            en: "LIORA creates a gentle experience through soft forms and balanced proportions."
        },

        images: [
            "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1800&q=85",
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85"
        ],

        related: ["arka", "noma", "kian"]
    },


    soren: {
        id: "soren",
        sku: "MG-BR-005",

        name: { fa: "سورن", en: "SOREN" },
        tagline: {
            fa: "قدرت در سادگی",
            en: "Strength in simplicity"
        },

        description: {
            fa: "حجم‌های هندسی و ترکیب رنگ زغالی با چوب تیره.",
            en: "Geometric volumes, charcoal tones and dark wood."
        },

        category: {
            fa: "سرویس خواب مدرن",
            en: "Modern Bedroom"
        },

        storyTitle: {
            fa: "طراحی جسورانه.",
            en: "A bold expression."
        },

        story: {
            fa: "سورن با فرم‌های قوی و تضاد متریال، برای فضاهایی با شخصیت مشخص طراحی شده است.",
            en: "SOREN combines strong forms and material contrast for expressive spaces."
        },

        images: [
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1800&q=85",
            "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1400&q=85"
        ],

        related: ["vetra", "arka", "kian"]
    },


    kian: {
        id: "kian",
        sku: "MG-BR-006",

        name: { fa: "کیان", en: "KIAN" },
        tagline: {
            fa: "امضای متفاوت مرگن",
            en: "The MERGEN signature"
        },

        description: {
            fa: "ترکیبی از چوب، جزئیات فلزی و تناسبات لوکس.",
            en: "A refined combination of wood, metal details and luxury proportions."
        },

        category: {
            fa: "سرویس خواب اختصاصی",
            en: "Signature Bedroom"
        },

        storyTitle: {
            fa: "جزئیات، تفاوت می‌سازند.",
            en: "Details make the difference."
        },

        story: {
            fa: "کیان بر جزئیات ظریف و هماهنگی متریال تمرکز دارد تا مجموعه‌ای متمایز ایجاد کند.",
            en: "KIAN focuses on refined details and material harmony."
        },

        images: [
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1800&q=85",
            "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1400&q=85"
        ],

        related: ["arka", "vetra", "soren"]
    }

};


/* ==========================================================
   TRANSLATIONS
========================================================== */

const UI_TEXT = {

    fa: {
        navCollection: "مجموعه‌ها",
        navAbout: "درباره مرگن",
        navStory: "داستان طراحی",
        headerCta: "مشاوره خرید",

        heroEyebrow: "MERGEN BEDROOM COLLECTION",
        metaCategory: "دسته‌بندی",
        metaCode: "کد محصول",
        discover: "کشف داستان محصول",

        galleryKicker: "VISUAL DETAILS",
        galleryTitle: "هر زاویه، یک جزئیات",
        galleryDescription: "محصول را از نزدیک‌تر ببینید.",

        storyKicker: "BEYOND THE FORM",

        collectionKicker: "THE COLLECTION",
        collectionTitle: "شش شخصیت، یک امضا",
        collectionDescription: "هر محصول، تفسیری متفاوت از فضای زندگی.",

        inquiryKicker: "YOUR NEXT STEP",
        inquiryTitle: "فضای خودتان را طراحی کنید.",
        inquiryDescription: "برای بررسی مدل، متریال و جزئیات سفارش با MERGEN در ارتباط باشید.",
        inquiryButton: "مشاهده مجموعه‌ها"
    },

    en: {
        navCollection: "Collections",
        navAbout: "About MERGEN",
        navStory: "Design Story",
        headerCta: "Get in touch",

        heroEyebrow: "MERGEN BEDROOM COLLECTION",
        metaCategory: "CATEGORY",
        metaCode: "PRODUCT CODE",
        discover: "Explore the story",

        galleryKicker: "VISUAL DETAILS",
        galleryTitle: "Every angle tells a story",
        galleryDescription: "Discover the details up close.",

        storyKicker: "BEYOND THE FORM",

        collectionKicker: "THE COLLECTION",
        collectionTitle: "Six identities. One signature.",
        collectionDescription: "A different interpretation of living.",

        inquiryKicker: "YOUR NEXT STEP",
        inquiryTitle: "Create a space of your own.",
        inquiryDescription: "Connect with MERGEN to explore materials and product details.",
        inquiryButton: "Explore collection"
    }

};


/* ==========================================================
   PAGE INITIALIZATION
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const html = document.documentElement;

    const params = new URLSearchParams(window.location.search);

    let currentId = params.get("id") || "arka";
    let currentLanguage = "fa";
    let currentImage = 0;

    let product = PRODUCT_DATA[currentId] || PRODUCT_DATA.arka;


    /* ---------------- LANGUAGE ---------------- */

    function updateLanguage() {

        const translations = UI_TEXT[currentLanguage];

        html.lang = currentLanguage;
        html.dir = currentLanguage === "fa" ? "rtl" : "ltr";

        document.querySelectorAll("[data-i18n]").forEach(element => {

            const key = element.dataset.i18n;

            if (translations[key]) {
                element.textContent = translations[key];
            }

        });

        document.getElementById("languageToggle").textContent =
            currentLanguage === "fa" ? "EN" : "FA";

        renderProduct();
        renderProductCards();

    }


    /* ---------------- PRODUCT ---------------- */

    function renderProduct() {

        const lang = currentLanguage;

        document.title = `MERGEN — ${product.name.en}`;

        document.getElementById("productName").textContent =
            product.name[lang];

        document.getElementById("productTagline").textContent =
            product.tagline[lang];

        document.getElementById("productDescription").textContent =
            product.description[lang];

        document.getElementById("productCategory").textContent =
            product.category[lang];

        document.getElementById("productSku").textContent =
            product.sku;

        document.getElementById("productIndex").textContent =
            `COLLECTION ${String(Object.keys(PRODUCT_DATA).indexOf(product.id) + 1).padStart(2,"0")} / 06`;

        document.getElementById("storyTitle").textContent =
            product.storyTitle[lang];

        document.getElementById("storyDescription").textContent =
            product.story[lang];

        document.getElementById("heroImage").src =
            product.images[0];

        document.getElementById("storyImage").src =
            product.images[1] || product.images[0];

        document.getElementById("heroImageLabel").textContent =
            `${product.name.en} / 01`;

        renderGallery();
    }


    /* ---------------- GALLERY ---------------- */

    function renderGallery() {

        const images = product.images;

        currentImage = Math.min(currentImage, images.length - 1);

        const main = document.getElementById("galleryMain");

        main.src = images[currentImage];

        document.getElementById("galleryCounter").textContent =
            `${String(currentImage + 1).padStart(2,"0")} / ${String(images.length).padStart(2,"0")}`;

        const container = document.getElementById("galleryThumbnails");

        container.innerHTML = "";

        images.forEach((image, index) => {

            const button = document.createElement("button");

            button.className =
                `pe-thumb ${index === currentImage ? "active" : ""}`;

            button.type = "button";

            button.setAttribute("aria-label", `Show image ${index + 1}`);

            const img = document.createElement("img");

            img.src = image;
            img.alt = `${product.name.en} ${index + 1}`;
            img.loading = "lazy";

            button.appendChild(img);

            button.addEventListener("click", () => {

                currentImage = index;
                renderGallery();

            });

            container.appendChild(button);

        });

    }


    document.getElementById("galleryPrev").addEventListener("click", () => {

        currentImage =
            (currentImage - 1 + product.images.length) % product.images.length;

        renderGallery();

    });


    document.getElementById("galleryNext").addEventListener("click", () => {

        currentImage =
            (currentImage + 1) % product.images.length;

        renderGallery();

    });


    /* ---------------- PRODUCT CARDS ---------------- */

    function renderProductCards() {

        const container = document.getElementById("productCards");

        container.innerHTML = "";

        Object.values(PRODUCT_DATA).forEach(item => {

            const card = document.createElement("a");

            card.href = `product.html?id=${item.id}`;

            card.className = "pe-product-card";

            const image = document.createElement("img");

            image.src = item.images[0];
            image.alt = item.name.en;
            image.loading = "lazy";

            const info = document.createElement("div");
            info.className = "pe-product-card-info";

            const title = document.createElement("h3");
            title.textContent = item.name[currentLanguage];

            const code = document.createElement("span");
            code.textContent = item.sku;

            info.append(title, code);

            card.append(image, info);

            if (item.id === product.id) {
                card.classList.add("current");
            }

            container.appendChild(card);

        });

    }


    /* ---------------- THEME ---------------- */

    document.getElementById("themeToggle").addEventListener("click", () => {

        html.classList.toggle("dark");

        const theme = html.classList.contains("dark") ? "dark" : "light";

        try {
            localStorage.setItem("mergen-theme", theme);
        } catch (error) {}

    });


    /* ---------------- LANGUAGE BUTTON ---------------- */

    document.getElementById("languageToggle").addEventListener("click", () => {

        currentLanguage = currentLanguage === "fa" ? "en" : "fa";

        updateLanguage();

    });


    /* ---------------- MOBILE MENU ---------------- */

    document.getElementById("mobileMenuToggle").addEventListener("click", () => {

        document.querySelector(".pe-nav").classList.toggle("open");

    });


    /* ---------------- START ---------------- */

    updateLanguage();

});
