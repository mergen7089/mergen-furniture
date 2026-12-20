/* JavaScript اختصاصی صفحه collection2؛ از HTML جدا شده تا ساختار صفحه سبک بماند. */
/* =====================================================
   CURSOR
====================================================== */

const cursor = document.querySelector(".cursor");
const ring = document.querySelector(".cursor-ring");

document.addEventListener("mousemove", e => {

  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";

  ring.style.left = e.clientX + "px";
  ring.style.top = e.clientY + "px";

});


/* =====================================================
   EXHIBITION SCROLL
====================================================== */

const exhibition = document.querySelector(".exhibition");
const object = document.querySelector("#object");

window.addEventListener("scroll", () => {

  const rect = exhibition.getBoundingClientRect();

  const progress =
    Math.min(
      1,
      Math.max(
        0,
        -rect.top / (rect.height - window.innerHeight)
      )
    );

  const rotate = progress * 18;
  const scale = 1 + progress * .22;
  const moveX = progress * -180;

  object.style.transform =
    `translate(calc(50% + ${moveX}px), -50%)
     rotateY(${rotate}deg)
     scale(${scale})`;

  object.style.filter =
    `blur(${Math.max(0, 5 - progress * 5)}px)`;

});


/* =====================================================
   REVEAL SCROLL
====================================================== */

const reveal = document.querySelector(".reveal");
const revealProduct = document.querySelector(".reveal-product");

window.addEventListener("scroll", () => {

  const rect = reveal.getBoundingClientRect();

  const progress =
    Math.min(
      1,
      Math.max(
        0,
        -rect.top / (rect.height - window.innerHeight)
      )
    );

  const x = (progress - .5) * 400;
  const rotate = (progress - .5) * 20;
  const scale = .65 + progress * .55;

  revealProduct.style.transform =
    `translate(calc(-50% + ${x}px), -50%)
     rotate(${rotate}deg)
     scale(${scale})`;

});


/* =====================================================
   PARALLAX HERO
====================================================== */

const heroGlow = document.querySelector(".hero-glow");
const heroGrid = document.querySelector(".hero-grid");

window.addEventListener("scroll", () => {

  const y = window.scrollY;

  if(y < window.innerHeight){

    heroGlow.style.transform =
      `translateY(${y * .15}px)`;

    heroGrid.style.transform =
      `perspective(600px)
       rotateX(55deg)
       scale(1.5)
       translateY(${y * .08}px)`;

  }

});
