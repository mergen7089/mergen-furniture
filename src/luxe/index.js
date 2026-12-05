import { initProduct } from './product.js';
import { initCollection } from './collection.js';
import { initCustom } from './custom.js';

const PAGES = { collection: initCollection, custom: initCustom };
const run = () => (PAGES[document.body.dataset.luxe] || initProduct)();
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', run) : run();
