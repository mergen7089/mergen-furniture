<script setup>
const gallery = [
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1500&q=90',
    'https://images.unsplash.com/photo-1550254478-ead40cc54513?auto=format&fit=crop&w=1000&q=85',
];
</script>

<template>
    <section class="product-layout">
        <div class="product-gallery">
            <img v-for="(image, index) in gallery" :key="image" :src="image" :alt="'نمای ' + (index + 1) + ' محصول'">
        </div>
        <div class="product-information">
            <p class="eyebrow">MERGEN / PRODUCT 01</p>
            <h1 class="display-title">مبل آوید</h1>
            <p class="mt-6 leading-8 text-white/60">
                فرمی متعادل با تأکید بر راحتی، تناسبات دقیق و انتخاب متریال متناسب با فضای زندگی.
            </p>
            <p class="mt-10 border-y border-white/15 py-5 text-sm text-white/70">قیمت و مشخصات: استعلام</p>
            <a class="primary-link mt-8" href="#contact">درخواست مشاوره و سفارش</a>
        </div>
    </section>
</template>
