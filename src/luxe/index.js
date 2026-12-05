import { initProduct } from './product.js';
import { initCollection } from './collection.js';

const run = () => (document.body.dataset.luxe === 'collection' ? initCollection() : initProduct());
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', run) : run();
