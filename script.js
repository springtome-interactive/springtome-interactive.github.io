(() => {
    "use strict";

    // Dynamic Copyright Year
    const copyrightText = document.getElementById("copyright_text");
    if (copyrightText) {
        copyrightText.textContent = `\u00A9 ${new Date().getFullYear()} Springtome Interactive`;
    }

    // Preserve Google Ads ?ref=1 conversion redirect tracking
    const base = document.documentElement.dataset.base || ".";
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("ref") === "1") {
        const playstoreBtn = document.getElementById("google-playstore-button");
        if (playstoreBtn) playstoreBtn.href = `${base}/pages/googleplaystore.html?ref=1`;

        const donateBtn = document.getElementById("donate-button");
        if (donateBtn) donateBtn.href = `${base}/pages/donate.html?ref=1`;

        const discordBtn = document.getElementById("discord-button");
        if (discordBtn) discordBtn.href = `${base}/pages/discord.html?ref=1`;

        document.querySelectorAll('[data-track="hanzideck-play"]').forEach((el) => {
            el.href = `${base}/pages/googleplaystore.html?ref=1`;
        });
        document.querySelectorAll('[data-track="donate"]').forEach((el) => {
            el.href = `${base}/pages/donate.html?ref=1`;
        });
        document.querySelectorAll('[data-track="discord"]').forEach((el) => {
            el.href = `${base}/pages/discord.html?ref=1`;
        });
    }

    // Mobile Navigation Toggle
    const navbar = document.getElementById("navbar");
    const navToggle = document.getElementById("nav-toggle");
    if (navbar && navToggle) {
        navToggle.addEventListener("click", () => {
            const isOpen = navbar.classList.toggle("nav-open");
            navToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navbar.querySelectorAll(".nav-links a").forEach((link) => {
            link.addEventListener("click", () => {
                navbar.classList.remove("nav-open");
                navToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // Screenshot Carousel Scroll Controls
    document.querySelectorAll("[data-carousel]").forEach((wrapper) => {
        const track = wrapper.querySelector(".screenshot-track");
        const prevBtn = wrapper.querySelector('[data-dir="prev"]');
        const nextBtn = wrapper.querySelector('[data-dir="next"]');
        if (!track || !prevBtn || !nextBtn) return;

        const scrollStep = () => Math.max(240, track.clientWidth * 0.65);

        prevBtn.addEventListener("click", () => {
            track.scrollBy({ left: -scrollStep(), behavior: "smooth" });
        });

        nextBtn.addEventListener("click", () => {
            track.scrollBy({ left: scrollStep(), behavior: "smooth" });
        });
    });

    // Screenshot Lightbox
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxClose = document.getElementById("lightbox-close");
    const lightboxPrev = document.getElementById("lightbox-prev");
    const lightboxNext = document.getElementById("lightbox-next");

    let activeGroup = [];
    let activeIndex = 0;

    function showLightboxImage(index) {
        if (!activeGroup.length) return;
        activeIndex = (index + activeGroup.length) % activeGroup.length;
        const img = activeGroup[activeIndex].querySelector("img");
        if (img) {
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
        }
    }

    function openLightbox(groupName, index) {
        activeGroup = Array.from(
            document.querySelectorAll(`.screenshot-item[data-lightbox-group="${groupName}"]`)
        );
        showLightboxImage(index);
        lightbox.classList.add("is-open");
        document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
        lightbox.classList.remove("is-open");
        document.body.style.overflow = "";
    }

    document.querySelectorAll(".screenshot-item").forEach((btn) => {
        btn.addEventListener("click", () => {
            const group = btn.getAttribute("data-lightbox-group");
            const index = parseInt(btn.getAttribute("data-lightbox-index"), 10) || 0;
            openLightbox(group, index);
        });
    });

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener("click", () => showLightboxImage(activeIndex - 1));
    if (lightboxNext) lightboxNext.addEventListener("click", () => showLightboxImage(activeIndex + 1));

    if (lightbox) {
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (!lightbox || !lightbox.classList.contains("is-open")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") showLightboxImage(activeIndex - 1);
        if (e.key === "ArrowRight") showLightboxImage(activeIndex + 1);
    });
})();
