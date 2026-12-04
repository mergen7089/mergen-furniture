import { initProduct } from './product.js';

const run = () => initProduct();
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', run) : run();
