<script setup>
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
import CollectionPage from './pages/CollectionPage.vue';
import Collection3DPage from './pages/Collection3DPage.vue';
import ProductPage from './pages/ProductPage.vue';
import Product3DPage from './pages/Product3DPage.vue';

const props = defineProps({
    page: {
        type: String,
        default: 'collection',
    },
});

// هر آدرس Laravel فقط کامپوننت متناظر خودش را نمایش می‌دهد.
const pages = {
    collection: CollectionPage,
    'collection-3d': Collection3DPage,
    product: ProductPage,
    'product-3d': Product3DPage,
};
</script>

<template>
    <div class="min-h-screen bg-mergen-bg text-mergen-ink">
        <AppHeader />
        <main>
            <component :is="pages[props.page] || CollectionPage" />
        </main>
        <AppFooter />
    </div>
</template>
