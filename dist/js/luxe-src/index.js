import { initProduct } from './product.js';
import { initCollection } from './collection.js';
import { initCustom } from './custom.js';
import { initSiteChrome } from './chrome.js';

const PAGES = { collection: initCollection, custom: initCustom };
const run = () => { initSiteChrome(); (PAGES[document.body.dataset.luxe] || initProduct)(); };
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', run) : run();
