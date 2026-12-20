/* JavaScript اختصاصی صفحه product2؛ از HTML جدا شده تا ساختار صفحه سبک بماند. */
/* =====================================================
HERO PARALLAX
===================================================== */

const hero =
  document.querySelector(".product-hero");

const object =
  document.querySelector(".product-object");


window.addEventListener("scroll",()=>{

  const y=window.scrollY;

  if(y<window.innerHeight){

    const progress=y/window.innerHeight;

    object.style.transform=
      `translate(-50%,-50%)
       translateY(${progress*80}px)
       scale(${1-progress*.12})
       rotateY(${progress*8}deg)`;

  }

});


/* =====================================================
DETAIL SCROLL
===================================================== */

const detail =
  document.querySelector(".detail");

const detailObject =
  document.querySelector(".detail-object");


window.addEventListener("scroll",()=>{

  const rect=
    detail.getBoundingClientRect();

  const progress=
    Math.min(
      1,
      Math.max(
        0,
        -rect.top/
        (rect.height-window.innerHeight)
      )
    );


  detailObject.style.transform=
    `translate(-50%,-50%)
     rotate(${progress*25}deg)
     scale(${.75+progress*.5})
     translateX(${progress*180}px)`;

});


/* =====================================================
REVEAL
===================================================== */

const observer=
  new IntersectionObserver(
    entries=>{

      entries.forEach(entry=>{

        if(entry.isIntersecting){

          entry.target.classList.add("visible");

        }

      });

    },
    {
      threshold:.15
    }
  );


document
  .querySelectorAll(".reveal")
  .forEach(el=>observer.observe(el));


/* =====================================================
IMAGE-FREE DEPTH EFFECT
===================================================== */

const materialCards=
  document.querySelectorAll(".material-card");

materialCards.forEach(card=>{

  card.addEventListener("mousemove",e=>{

    const rect=
      card.getBoundingClientRect();

    const x=
      (e.clientX-rect.left)/rect.width-.5;

    const y=
      (e.clientY-rect.top)/rect.height-.5;

    card.style.transform=
      `perspective(700px)
       rotateY(${x*8}deg)
       rotateX(${-y*8}deg)
       scale(1.02)`;

  });

  card.addEventListener("mouseleave",()=>{

    card.style.transform="";

  });

});
