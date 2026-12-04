export const products = {
  arka: {
    id: "arka",
    name: "ARKA",
    code: "MG-BR-001",
    category: "bedroom",

    description: {
      fa: "تعریفی تازه از آرامش؛ ترکیبی از فرم‌های ساده، تناسبات متعادل و حضور گرم متریال.",
      en: "A new perspective on rest, combining simple forms, balanced proportions and the warmth of natural materials."
    },

    images: [
      {
        src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85",
        alt: "ARKA bedroom main view"
      },
      {
        src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85",
        alt: "Bedroom interior detail"
      },
      {
        src: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1200&q=85",
        alt: "Bedroom material and furniture detail"
      },
      {
        src: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1200&q=85",
        alt: "Bedroom furniture close up"
      }
    ],

    materials: [
      {
        id: "walnut",
        name: { fa: "گردویی", en: "Walnut" },
        color: "#76543b"
      },
      {
        id: "oak",
        name: { fa: "بلوط طبیعی", en: "Natural Oak" },
        color: "#b99565"
      },
      {
        id: "dark",
        name: { fa: "قهوه‌ای تیره", en: "Dark Brown" },
        color: "#382820"
      },
      {
        id: "black",
        name: { fa: "مشکی مات", en: "Matte Black" },
        color: "#242321"
      }
    ],

    finishes: [
      {
        id: "natural",
        name: { fa: "طبیعی", en: "Natural" }
      },
      {
        id: "matte",
        name: { fa: "مات", en: "Matte" }
      },
      {
        id: "gloss",
        name: { fa: "نیمه‌براق", en: "Semi-gloss" }
      }
    ],

    modules: [
      "designDNA",
      "gallery",
      "customization",
      "makingProcess",
      "passport",
      "relatedProducts"
    ]
  },

  forma: {
    id: "forma",
    name: "FORMA",
    code: "MG-LV-001",
    category: "living-room",
    description: {
      fa: "میزی با فرم مجسمه‌وار برای مرکز فضای نشیمن.",
      en: "A sculptural table designed to anchor the living space."
    },
    modules: ["designDNA", "gallery", "customization", "passport"]
  },

  nova: {
    id: "nova",
    name: "NOVA",
    code: "MG-DN-001",
    category: "dining",
    description: {
      fa: "ترکیبی از تناسب، کارایی و زیبایی برای دورهم‌نشینی.",
      en: "A balance of proportion, function and form for gathering."
    },
    modules: ["designDNA", "gallery", "customization", "passport"]
  },

  atlas: {
    id: "atlas",
    name: "ATLAS",
    code: "MG-WS-001",
    category: "workspace",
    description: {
      fa: "فضایی منظم برای تمرکز، خلاقیت و کار روزمره.",
      en: "A considered workspace for focus, creativity and everyday work."
    },
    modules: ["designDNA", "gallery", "customization", "passport"]
  },

  vetra: {
    id: "vetra",
    name: "VETRA",
    code: "MG-ST-001",
    category: "storage",
    description: {
      fa: "راهکاری ساده و منظم برای نگهداری و سازمان‌دهی فضا.",
      en: "A clean storage solution designed to organize the space."
    },
    modules: ["designDNA", "gallery", "customization", "passport"]
  },

  kian: {
    id: "kian",
    name: "KIAN",
    code: "MG-AC-001",
    category: "accent",
    description: {
      fa: "جزئیاتی متمایز برای کامل‌کردن فضای داخلی.",
      en: "A distinctive detail to complete the interior."
    },
    modules: ["designDNA", "gallery", "customization", "passport"]
  }
};
