HOME_SECTIONS.push(function () {
/* =========================================================
   MERGEN — GROWING ROOM
========================================================= */
(() => {
    const section = document.querySelector("#mg-growing-room");
    if (!section) return;
    const image = section.querySelector("#mgGrowImage");
    const counter = section.querySelector("#mgGrowCounter");
    const bigNumber = section.querySelector("#mgGrowBigNumber");
    const stageLabel = section.querySelector("#mgGrowStage");
    const stageName = section.querySelector("#mgGrowStageName");
    const progress = section.querySelector("#mgGrowProgress");
    const teaser = section.querySelector("#mgGrowTeaser");
    const teaserNumber = section.querySelector("#mgGrowTeaserNumber");
    const teaserKicker = section.querySelector("#mgGrowTeaserKicker");
    const teaserTitle = section.querySelector("#mgGrowTeaserTitle");
    const teaserText = section.querySelector("#mgGrowTeaserText");
    const buttons = section.querySelectorAll(".mg-grow-stage");
    const data = [
        {
            image: "./img/baby-collection1.webp",
            stage: "STAGE 01",
            name: "FIRST ROOM",
            kicker: "FIRST ROOM",
            title: "اولین پناه",
            text: "فضایی آرام و امن برای اولین سال‌های زندگی."
        },
        {
            image: "./img/baby-collection2.jpg",
            stage: "STAGE 02",
            name: "PLAY WORLD",
            kicker: "PLAY WORLD",
            title: "دنیای بازی",
            text: "فضایی برای بازی، کشف کردن و شکل‌گیری اولین استقلال‌های کودک."
        },
        {
            image: "./img/baby-collection3.webp",
            stage: "STAGE 03",
            name: "LEARNING",
            kicker: "LEARNING",
            title: "دنیای یادگیری",
            text: "میز مطالعه، کتابخانه و فضایی که کودک در آن آرام‌آرام دنیای خودش را می‌سازد."
        },
        {
            image: "./img/baby-collection4.jpg",
            stage: "STAGE 04",
            name: "HIS OWN SPACE",
            kicker: "HIS OWN SPACE",
            title: "اتاق خودش",
            text: "اتاقی که دیگر فقط اتاق کودک نیست؛ بخشی از شخصیت اوست."
        }
    ];
    let current = 0;
    let hoverTimer = null;
    function setActive(index, animate = true) {
        const item = data[index];
        current = index;
        buttons.forEach((button, i) => {
            const dot = button.querySelector(".mg-grow-dot");
            const title = button.querySelector("strong");
            if (i === index) {
                dot.classList.add(
                    "border-emerald-400",
                    "bg-emerald-400",
                    "shadow-[0_0_0_7px_rgba(16,185,129,0.08)]"
                );
                dot.classList.remove(
                    "border-white/20",
                    "bg-[#06100c]"
                );
                title.classList.remove("text-white/50");
                title.classList.add("text-white");
            } else {
                dot.classList.remove(
                    "border-emerald-400",
                    "bg-emerald-400",
                    "shadow-[0_0_0_7px_rgba(16,185,129,0.08)]"
                );
                dot.classList.add(
                    "border-white/20",
                    "bg-[#06100c]"
                );
                title.classList.remove("text-white");
                title.classList.add("text-white/50");
            }
        });
        counter.textContent =
            String(index + 1).padStart(2, "0");
        bigNumber.textContent =
            String(index + 1).padStart(2, "0");
        stageLabel.textContent =
            item.stage;
        stageName.textContent =
            item.name;
        teaserNumber.textContent =
            String(index + 1).padStart(2, "0");
        teaserKicker.textContent =
            item.kicker;
        teaserTitle.textContent =
            item.title;
        teaserText.textContent =
            item.text;
        progress.style.width =
            `${(index / 3) * 100}%`;
        if (!animate) {

            image.src = item.image;

            return;
        }
        image.classList.add(
            "opacity-0",
            "scale-[1.07]",
            "blur-sm"
        );
        setTimeout(() => {
            image.src = item.image;
            image.onload = () => {
                image.classList.remove(
                    "opacity-0",
                    "scale-[1.07]",
                    "blur-sm"
                );
                image.classList.add(
                    "opacity-100",
                    "scale-[1.025]"
                );
            };
        }, 250);
        teaser.classList.remove(
            "opacity-100",
            "translate-y-0"
        );
        teaser.classList.add(
            "opacity-0",
            "translate-y-3"
        );
    }
    function startThreeSecondReveal(index) {
        clearTimeout(hoverTimer);
        const loader =
            buttons[index].querySelector(
                ".mg-grow-loader span"
            );
        const loaderWrap =
            buttons[index].querySelector(
                ".mg-grow-loader"
            );
        loader.style.transition = "none";
        loader.style.width = "0%";
        loaderWrap.classList.remove("opacity-0");
        loaderWrap.classList.add("opacity-100");
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                loader.style.transition =
                    "width 3s linear";
                loader.style.width = "100%";
            });
        });
        hoverTimer = setTimeout(() => {
            if (current !== index) return;
            teaser.classList.remove(
                "opacity-0",
                "translate-y-3"
            );
            teaser.classList.add(
                "opacity-100",
                "translate-y-0"
            );
        }, 3000);
    }
    function cancelThreeSecondReveal(index) {
        clearTimeout(hoverTimer);
        const loader =
            buttons[index].querySelector(
                ".mg-grow-loader span"
            );
        const loaderWrap =
            buttons[index].querySelector(
                ".mg-grow-loader"
            );
        loader.style.transition = "none";
        loader.style.width = "0%";
        loaderWrap.classList.remove("opacity-100");
        loaderWrap.classList.add("opacity-0");
    }
    buttons.forEach((button, index) => {
        button.addEventListener("mouseenter", () => {
            setActive(index);
            startThreeSecondReveal(index);
        });
        button.addEventListener("mouseleave", () => {

            cancelThreeSecondReveal(index);
        });
        button.addEventListener("click", () => {
            setActive(index);
        });
    });
    /* subtle image parallax */
    const visual =
        section.querySelector("#mgGrowVisual");
    visual.addEventListener("mousemove", (event) => {
        if (window.innerWidth < 1024) return;
        const rect =
            visual.getBoundingClientRect();
        const x =
            (event.clientX - rect.left) /
            rect.width - 0.5;
        const y =
            (event.clientY - rect.top) /
            rect.height - 0.5;
        image.style.transform =
            `scale(1.04) translate(${x * -8}px, ${y * -8}px)`;
    });
    visual.addEventListener("mouseleave", () => {
        image.style.transform =
            "scale(1.025) translate(0,0)";
    });
    /* پخش خودکار: هر ۶ ثانیه مرحله‌ی بعد؛ کادر توضیحات هم بعد از لحظه‌ای خودش ظاهر می‌شود (نیازی به نگه‌داشتن ماوس نیست).
       با ماوس روی بخش، پخش خودکار می‌ایستد. */
    const showTeaser = (index) => {
        if (current !== index) return;
        teaser.classList.remove("opacity-0", "translate-y-3");
        teaser.classList.add("opacity-100", "translate-y-0");
    };
    let autoTimer = null, paused = false;
    const arm = () => {
        clearInterval(autoTimer);
        autoTimer = setInterval(() => {
            if (paused || document.hidden) return;
            const next = (current + 1) % buttons.length;
            setActive(next);
            setTimeout(() => showTeaser(next), 1400);
        }, 6000);
    };
    section.addEventListener("mouseenter", () => { paused = true; });
    section.addEventListener("mouseleave", () => { paused = false; arm(); });
    /* initial state */
    setActive(0, false);
    setTimeout(() => showTeaser(0), 1400);
    arm();
})();
});
