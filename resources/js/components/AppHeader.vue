<script setup>
const links = [
    { label: 'کالکشن‌ها', href: '/collection' },
    { label: 'محصول سه‌بعدی', href: '/product-3d' },
    { label: 'درباره مرگن', href: '#about' },
];
</script>

<template>
    <header class="site-header">
        <a class="brand-mark" href="/" aria-label="صفحه اصلی مرگن">MERGEN</a>
        <nav class="hidden items-center gap-8 md:flex" aria-label="منوی اصلی">
            <a v-for="link in links" :key="link.href" :href="link.href" class="nav-link">
                {{ link.label }}
            </a>
        </nav>
        <a class="header-action" href="#contact">مشاوره و سفارش</a>
    </header>
</template>
