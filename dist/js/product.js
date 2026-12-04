import { products } from "./products.js";

const translations = {
  fa: {
    navHome: "خانه",
    navCollection: "مجموعه‌ها",
    navDesign: "طراحی",
    navCraft: "فرایند ساخت",
    headerCta: "درخواست مشاوره",

    heroCategory: "مجموعه اتاق خواب",
    heroEyebrow: "طراحی برای لحظه‌های آرام",
    heroDescription: "تعریفی تازه از آرامش؛ ترکیبی از فرم‌های ساده، تناسبات متعادل و حضور گرم متریال.",
    exploreProduct: "کشف محصول",

    designEyebrow: "THE DESIGN DNA",
    designTitle: "زیبایی در<br><span class='text-[#c6a77b]'>سادگیِ دقیق</span>",
    designDescription: "طراحی ARKA بر پایه تعادل میان حجم، تناسب و جزئیات شکل گرفته است. هر عنصر باید در کنار زیبایی، دلیل مشخصی برای حضور خود داشته باشد.",
    designStyle: "سبک",
    designCharacter: "ویژگی",
    designCharacterValue: "مینیمال",
    designCode: "کد محصول",

    galleryEyebrow: "A CLOSER LOOK",
    galleryTitle: "جزئیات را کشف کنید",
    galleryDescription: "از نمای کلی تا جزئیات متریال؛ هر زاویه بخشی از هویت محصول را نشان می‌دهد.",
    galleryLabel: "ARKA / DETAIL VIEW",

    customEyebrow: "MAKE IT YOURS",
    customTitle: "انتخابی که<br><span class='text-[#c6a77b]'>به فضای شما تعلق دارد.</span>",
    customDescription: "متریال و پرداخت دلخواه خود را انتخاب کنید. گزینه‌های این نسخه نمایشی نمونه هستند و قابلیت تولید هر انتخاب باید پیش از سفارش تأیید شود.",
    selectedOptions: "انتخاب فعلی شما",
    materialTitle: "انتخاب متریال",
    finishTitle: "انتخاب پرداخت",
    customNote: "انتخاب‌های بالا صرفاً برای نمایش تجربه سفارشی‌سازی هستند؛ جزئیات نهایی با توجه به طراحی و امکان تولید تأیید می‌شوند.",

    craftEyebrow: "FROM CODE TO CRAFT",
    craftTitle: "از یک ایده<br>تا یک محصول واقعی.",
    craftDescription: "مسیر ساخت، بخشی از هویت محصول است. طراحی دیجیتال، آماده‌سازی فایل، ساخت قطعات و مونتاژ باید با دقت و هماهنگی پیش بروند.",
    stepDesign: "طراحی",
    stepDesignText: "شکل‌گیری فرم، تناسبات و جزئیات محصول.",
    stepPrecision: "دقت در ساخت",
    stepPrecisionText: "آماده‌سازی فایل‌ها و تولید قطعات.",
    stepAssembly: "مونتاژ",
    stepAssemblyText: "اتصال اجزا و کنترل کیفیت ساخت.",
    stepLiving: "زندگی روزمره",
    stepLivingText: "محصول در فضای واقعی و زندگی شما.",

    passportTitle: "شناسنامه محصول",
    passportDescription: "اطلاعات پایه برای شناخت بهتر محصول و بررسی امکان سفارش.",
    passportCode: "شناسه محصول",
    passportCategory: "خانواده",
    passportCategoryValue: "اتاق خواب",
    passportMaterials: "متریال",
    passportMaterialsValue: "قابل انتخاب",
    passportDimensions: "ابعاد",
    passportDimensionsValue: "پس از انتخاب مدل",
    passportOrder: "وضعیت سفارش",
    passportOrderValue: "نیازمند استعلام",
    passport3d: "نمایش سه‌بعدی",
    passport3dValue: "آماده توسعه در آینده",

    inquiryEyebrow: "START A CONVERSATION",
    inquiryTitle: "شاید این محصول،<br>شروع یک فضای تازه باشد.",
    inquiryDescription: "برای بررسی جزئیات، ابعاد و امکان سفارشی‌سازی این محصول با MERGEN در ارتباط باشید.",
    inquiryButton: "بررسی امکان سفارش",
    inquiryMessage: "این بخش در نسخه نمایشی است؛ اطلاعات تماس و مسیر ثبت درخواست باید به سیستم واقعی متصل شود.",

    footerText: "طراحی و ساخت با نگاه به جزئیات.",
    noProduct: "این محصول هنوز اطلاعات کامل نمایشی ندارد.",
    noGallery: "تصاویر این محصول هنوز اضافه نشده‌اند.",
    noMaterials: "گزینه‌های سفارشی‌سازی این محصول هنوز تعریف نشده‌اند."
  },

  en: {
    navHome: "Home",
    navCollection: "Collections",
    navDesign: "Design",
    navCraft: "Craft",
    headerCta: "GET IN TOUCH",

    heroCategory: "BEDROOM COLLECTION",
    heroEyebrow: "DESIGNED FOR QUIET MOMENTS",
    heroDescription: "A new perspective on rest, combining simple forms, balanced proportions and the warmth of natural materials.",
    exploreProduct: "EXPLORE PRODUCT",

    designEyebrow: "THE DESIGN DNA",
    designTitle: "BEAUTY IN<br><span class='text-[#c6a77b]'>PRECISE SIMPLICITY</span>",
    designDescription: "ARKA is shaped around a balance of volume, proportion and detail. Every element has a reason to be there, beyond its appearance.",
    designStyle: "STYLE",
    designCharacter: "CHARACTER",
    designCharacterValue: "Minimal",
    designCode: "PRODUCT CODE",

    galleryEyebrow: "A CLOSER LOOK",
    galleryTitle: "Explore the details",
    galleryDescription: "From the overall form to material details, every angle reveals part of the product's identity.",
    galleryLabel: "ARKA / DETAIL VIEW",

    customEyebrow: "MAKE IT YOURS",
    customTitle: "A choice that<br><span class='text-[#c6a77b]'>belongs to your space.</span>",
    customDescription: "Choose your preferred material and finish. Options shown here are illustrative and must be confirmed for production before ordering.",
    selectedOptions: "YOUR CURRENT SELECTION",
    materialTitle: "SELECT MATERIAL",
    finishTitle: "SELECT FINISH",
    customNote: "These options demonstrate the customization experience. Final selections are subject to design and production feasibility.",

    craftEyebrow: "FROM CODE TO CRAFT",
    craftTitle: "From an idea<br>to a real product.",
    craftDescription: "The making process is part of the product's identity. Digital design, file preparation, component production and assembly must work together with precision.",
    stepDesign: "DESIGN",
    stepDesignText: "Developing form, proportions and product details.",
    stepPrecision: "PRECISION",
    stepPrecisionText: "Preparing files and producing components.",
    stepAssembly: "ASSEMBLY",
    stepAssemblyText: "Joining components and quality inspection.",
    stepLiving: "LIVING",
    stepLivingText: "The product becomes part of your space.",

    passportTitle: "Product passport",
    passportDescription: "Essential information to understand the product and explore ordering possibilities.",
    passportCode: "PRODUCT ID",
    passportCategory: "CATEGORY",
    passportCategoryValue: "Bedroom",
    passportMaterials: "MATERIAL",
    passportMaterialsValue: "Selectable",
    passportDimensions: "DIMENSIONS",
    passportDimensionsValue: "To be confirmed",
    passportOrder: "ORDER STATUS",
    passportOrderValue: "Inquiry required",
    passport3d: "3D EXPERIENCE",
    passport3dValue: "Ready for future development",

    inquiryEyebrow: "START A CONVERSATION",
    inquiryTitle: "Perhaps this product<br>is the beginning of a new space.",
    inquiryDescription: "Contact MERGEN to explore product details, dimensions and customization possibilities.",
    inquiryButton: "EXPLORE ORDER OPTIONS",
    inquiryMessage: "This is a demo section. Contact details and the inquiry process need to be connected to a real system.",

    footerText: "Designed and made with attention to detail.",
    noProduct: "This product does not have complete demo information yet.",
    noGallery: "Images for this product have not been added yet.",
    noMaterials: "Customization options have not been defined for this product yet."
  }
};

const params = new URLSearchParams(window.location.search);
const productId = params.get("id") || "arka";
const product = products[productId];

let currentLanguage = "fa";
let selectedMaterial = null;
let selectedFinish = null;

const $ = (selector) => document.querySelector(selector);

function translatePage() {
  const dictionary = translations[currentLanguage];

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "fa" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;

    if (dictionary[key]) {
      element.innerHTML = dictionary[key];
    }
  });

  $("#languageToggle").textContent =
    currentLanguage === "fa" ? "EN" : "FA";

  document.title = `${product?.name || "MERGEN"} — MERGEN Furniture`;

  renderMaterials();
  renderFinishes();
  updateSelectedOptions();
}

function updateProductInfo() {
  if (!product) {
    document.querySelector("main").innerHTML = `
      <section class="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
        <p class="text-[#c6a77b] text-xs tracking-[.25em]">MERGEN / PRODUCT</p>
        <h1 class="mt-7 text-4xl">PRODUCT NOT FOUND</h1>
        <p class="mt-5 text-sm text-white/50">
          This product ID does not exist in the current product data.
        </p>
        <a href="./collection.html"
          class="mt-8 border border-[#c6a77b] px-7 py-4 text-xs text-[#c6a77b]">
          BACK TO COLLECTION
        </a>
      </section>
    `;
    return;
  }

  $("#productName").textContent = product.name;
  $("#productDescription").textContent =
    product.description?.[currentLanguage] || "";

  document.querySelectorAll('[data-i18n="designCode"]').forEach((element) => {
    element.textContent =
      currentLanguage === "fa" ? "کد محصول" : "PRODUCT CODE";
  });

  // Update the product code wherever it is displayed.
  document.querySelectorAll(".product-code").forEach((element) => {
    element.textContent = product.code;
  });

  if (product.images?.length) {
    $("#heroImage").style.backgroundImage =
      `linear-gradient(90deg, rgba(17,17,15,.08), rgba(17,17,15,.2)), url("${product.images[0].src}")`;

    $("#mainGalleryImage").src = product.images[0].src;
    renderGallery();
  } else {
    $("#galleryThumbnails").innerHTML = `
      <p class="col-span-3 text-xs leading-7 text-white/40">
        ${translations[currentLanguage].noGallery}
      </p>
    `;
  }

  if (!product.materials?.length) {
    $("#materialOptions").innerHTML = `
      <p class="col-span-2 text-xs leading-7 text-white/40">
        ${translations[currentLanguage].noMaterials}
      </p>
    `;
  }
}

function renderGallery() {
  const gallery = $("#galleryThumbnails");

  gallery.innerHTML = product.images.map((image, index) => `
    <button
      type="button"
      class="gallery-thumb ${index === 0 ? "active" : ""} overflow-hidden border border-white/10"
      data-image-index="${index}"
      aria-label="Show image ${index + 1}">
      <img
        src="${image.src}"
        alt="${image.alt}"
        class="h-24 w-full object-cover md:h-full md:min-h-0">
    </button>
  `).join("");

  gallery.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.imageIndex);

      $("#mainGalleryImage").src = product.images[index].src;

      gallery.querySelectorAll("button").forEach((item) => {
        item.classList.remove("active");
      });

      button.classList.add("active");
    });
  });
}

function renderMaterials() {
  const container = $("#materialOptions");

  if (!container || !product?.materials?.length) return;

  container.innerHTML = product.materials.map((material) => `
    <button
      type="button"
      class="material-option flex items-center gap-4 border border-white/10 p-4 text-start transition hover:border-[#c6a77b]/60 ${selectedMaterial === material.id ? "active" : ""}"
      data-material="${material.id}">

      <span
        class="h-9 w-9 shrink-0 rounded-full border border-white/10"
        style="background:${material.color}">
      </span>

      <span class="text-xs">
        ${material.name[currentLanguage]}
      </span>
    </button>
  `).join("");

  container.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      selectedMaterial = button.dataset.material;
      renderMaterials();
      updateSelectedOptions();
    });
  });
}

function renderFinishes() {
  const container = $("#finishOptions");

  if (!container || !product?.finishes?.length) return;

  container.innerHTML = product.finishes.map((finish) => `
    <button
      type="button"
      class="material-option border border-white/10 px-5 py-4 text-xs transition hover:border-[#c6a77b]/60 ${selectedFinish === finish.id ? "active" : ""}"
      data-finish="${finish.id}">
      ${finish.name[currentLanguage]}
    </button>
  `).join("");

  container.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      selectedFinish = button.dataset.finish;
      renderFinishes();
      updateSelectedOptions();
    });
  });
}

function updateSelectedOptions() {
  if (!product) return;

  const material = product.materials?.find(
    (item) => item.id === selectedMaterial
  );

  const finish = product.finishes?.find(
    (item) => item.id === selectedFinish
  );

  $("#selectedMaterial").textContent =
    material?.name[currentLanguage] || "—";

  $("#selectedFinish").textContent =
    finish?.name[currentLanguage] || "—";
}

function initializeInquiry() {
  $("#inquiryButton").addEventListener("click", () => {
    $("#inquiryMessage").classList.toggle("hidden");
  });
}

function initializeLanguageToggle() {
  $("#languageToggle").addEventListener("click", () => {
    currentLanguage = currentLanguage === "fa" ? "en" : "fa";
    translatePage();
    updateProductInfo();
  });
}

function initializeMobileMenu() {
  const button = $("#mobileMenuButton");

  button.addEventListener("click", () => {
    const existingMenu = $("#mobileMenu");

    if (existingMenu) {
      existingMenu.remove();
      return;
    }

    const menu = document.createElement("div");
    menu.id = "mobileMenu";
    menu.className =
      "absolute left-0 right-0 top-full border-b border-white/10 bg-[#171714] px-6 py-6 md:hidden";

    menu.innerHTML = `
      <nav class="flex flex-col gap-6 text-xs text-white/70">
        <a href="./index.html">${currentLanguage === "fa" ? "خانه" : "Home"}</a>
        <a href="./collection.html">${currentLanguage === "fa" ? "مجموعه‌ها" : "Collections"}</a>
        <a href="#design">${currentLanguage === "fa" ? "طراحی" : "Design"}</a>
        <a href="#craft">${currentLanguage === "fa" ? "فرایند ساخت" : "Craft"}</a>
      </nav>
    `;

    document.querySelector("header").appendChild(menu);
  });
}

function initialize() {
  if (!product) {
    updateProductInfo();
    return;
  }

  selectedMaterial = product.materials?.[0]?.id || null;
  selectedFinish = product.finishes?.[0]?.id || null;

  updateProductInfo();
  translatePage();

  initializeInquiry();
  initializeLanguageToggle();
  initializeMobileMenu();
}

initialize();
