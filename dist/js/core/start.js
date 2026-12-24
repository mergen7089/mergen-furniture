/* =============================================================================
   MERGEN — core/start.js   ←  باید آخرین فایل JS هر صفحه باشد
   ============================================================================= */
/* ============================================================================
   PART 3 · START — بعد از آماده‌شدن DOM: اول کدهای مشترک (SHARED) و بعد کد همین صفحه
   ============================================================================ */
(function () {
  const run = () => {
    SHARED.forEach(fn => { try { fn(); } catch (e) { console.error('MERGEN JS [shared]:', e); } });
    try { (PAGES[PAGE] || function () {})(); } catch (e) { console.error('MERGEN JS [' + PAGE + ']:', e); }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
