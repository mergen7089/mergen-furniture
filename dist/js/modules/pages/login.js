import { PAGES } from '../core/registry.js';

   PAGE · LOGIN  —  فایل: login.html
   ---------------------------------------------------------------------------- */
PAGES['login'] = function () {
try {
function togglePass() { const x = document.getElementById('pass'); x.type = x.type === 'password' ? 'text' : 'password' }
window.togglePass = togglePass;
} catch (e) { console.error('MERGEN JS [PAGE login]:', e); }
};

/* ----------------------------------------------------------------------------
