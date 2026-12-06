/* ----------------------------------------------------------------------------
   PAGE · LOGIN  —  فایل: login.html
   ---------------------------------------------------------------------------- */
export default function () {
try {
function togglePass() { const x = document.getElementById('pass'); x.type = x.type === 'password' ? 'text' : 'password' }
window.togglePass = togglePass;
} catch (e) { console.error('MERGEN JS [PAGE login]:', e); }
}
