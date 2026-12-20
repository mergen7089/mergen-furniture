import { PAGES } from '../core/registry.js';

// هر تعامل صفحه اصلی در ماژول مستقل خودش نگهداری می‌شود.
// ترتیب فراخوانی دقیقاً مطابق ترتیب فعلی سکشن‌های صفحه است.
import { initHomeHeader } from '../home/sections/01-header.js';
import { initHomeSearch } from '../home/sections/02-search.js';
import { initHomeHero } from '../home/sections/03-hero.js';
import { initHomePhilosophy } from '../home/sections/04-philosophy.js';
import { initHomeLayeredScroll } from '../home/sections/05-layered-scroll.js';
import { initHomeSliderOne } from '../home/sections/06-slider-01.js';
import { initHomeHorizontalLayered } from '../home/sections/07-horizontal-layered.js';
import { initHomeInteriorSlider } from '../home/sections/08-slider-02-interior.js';
import { initHomeSofaspace } from '../home/sections/09-sofaspace.js';
import { initHomeOrbitSlider } from '../home/sections/10-orbit-slider.js';
import { initHomeCollectionShowcase } from '../home/sections/11-collection-showcase.js';
import { initHomeSignature } from '../home/sections/12-signature-v3.js';
import { initHomeShoppingGuide } from '../home/sections/13-shopping-guide.js';
import { initHomeExperience } from '../home/sections/14-experience.js';
import { initHomeCustomProducts } from '../home/sections/15-custom-products.js';
import { initHomeMaterialLibrary } from '../home/sections/16-material-library.js';
import { initHomeGrowingRoom } from '../home/sections/17-growing-room.js';
import { initHomeAboutMetrics } from '../home/sections/18-about-metrics.js';
import { initHomeConsoleSlider } from '../home/sections/19-console-slider.js';
import { initHomeFaq } from '../home/sections/20-faq.js';
import { initHomeFooterMap } from '../home/sections/21-footer-map.js';
import { initHomeFooterInteractions } from '../home/sections/22-footer-interactions.js';

// راه‌انداز اصلی صفحه خانه؛ منطق جزئی در فایل‌های سکشن قرار دارد.
PAGES.home = function () {
    initHomeHeader();
    initHomeSearch();
    initHomeHero();
    initHomePhilosophy();
    initHomeLayeredScroll();
    initHomeSliderOne();
    initHomeHorizontalLayered();
    initHomeInteriorSlider();
    initHomeSofaspace();
    initHomeOrbitSlider();
    initHomeCollectionShowcase();
    initHomeSignature();
    initHomeShoppingGuide();
    initHomeExperience();
    initHomeCustomProducts();
    initHomeMaterialLibrary();
    initHomeGrowingRoom();
    initHomeAboutMetrics();
    initHomeConsoleSlider();
    initHomeFaq();
    initHomeFooterMap();
    initHomeFooterInteractions();
};
