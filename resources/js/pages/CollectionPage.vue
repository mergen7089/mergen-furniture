<script setup>
const products = [
    {
        number: '01',
        name: 'مبل آوید',
        category: 'مجموعه نشیمن',
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1400&q=85',
        href: '/product',
    },
    {
        number: '02',
        name: 'صندلی رُها',
        category: 'مجموعه نشیمن',
        image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=85',
        href: '/product-3d',
    },
];
</script>

<template>
    <section class="collection-hero">
        <div class="collection-hero__copy">
            <p class="eyebrow">طراحی برای زندگی امروز</p>
            <h1>فرم، متریال<br><span>و آرامش.</span></h1>
            <p class="max-w-xl leading-8 text-white/65">
                مجموعه‌ای از فرم‌های ساده و ماندگار؛ طراحی‌شده برای فضاهایی که شخصیت خودشان را دارند.
            </p>
            <a class="text-link" href="#collection-items">مشاهده مجموعه <span>←</span></a>
        </div>
        <div class="collection-hero__visual">
            <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90"
                alt="فضای داخلی معاصر با مبلمان"
            >
            <span class="visual-caption">MERGEN / COLLECTION 01</span>
        </div>
    </section>

    <section id="collection-items" class="content-section">
        <div class="section-heading">
            <div>
                <p class="eyebrow">انتخاب مرگن</p>
                <h2>قطعات شاخص مجموعه</h2>
            </div>
            <p>هر قطعه با تمرکز بر تناسبات، جزئیات و کیفیت ساخت انتخاب شده است.</p>
        </div>
        <div class="product-grid">
            <a v-for="product in products" :key="product.number" :href="product.href" class="product-card">
                <div class="product-card__image">
                    <img :src="product.image" :alt="product.name" loading="lazy">
                    <span>{{ product.number }}</span>
                </div>
                <div class="product-card__meta">
                    <div>
                        <p>{{ product.category }}</p>
                        <h3>{{ product.name }}</h3>
                    </div>
                    <span aria-hidden="true">↗</span>
                </div>
            </a>
        </div>
    </section>
</template>
