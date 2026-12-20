import { createApp } from 'vue';
import App from './App.vue';

// شناسه صفحه از Blade به Vue منتقل می‌شود تا هر صفحه مستقل بارگذاری شود.
const root = document.querySelector('#app');

if (root) {
    createApp(App, {
        page: root.dataset.page || 'collection',
    }).mount(root);
}
