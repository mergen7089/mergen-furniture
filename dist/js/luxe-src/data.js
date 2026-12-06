/* Shared catalog adapter for the Three.js source modules. */
const CATEGORIES = window.MERGEN_CATALOG.categories;
const PRODUCTS = window.MERGEN_CATALOG.threeDProducts;
const COLLECTIONS = window.MERGEN_CATALOG.collections;
export const byId = (id) => PRODUCTS.find((p) => p.id === id);
export const catFa = (id) => (CATEGORIES.find((c) => c.id === id) || {}).fa || '';
export const FEATURED = window.MERGEN_CATALOG.featured;
export const PHONE = window.MERGEN_CATALOG.phone;
export const PHONE_DISPLAY = window.MERGEN_CATALOG.phoneDisplay;
export { CATEGORIES, PRODUCTS, COLLECTIONS };
