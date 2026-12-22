// ================= CERTIFICATIONS: SLOW LOOP + POPUP =================
function initializeCertifications() {
    const section = document.querySelector(".cert-section");
    const lightbox = document.getElementById("certLightbox");
    if (!section || !lightbox) return;

    const track = section.querySelector(".cert-track");
    const viewport = section.querySelector(".cert-viewport");
    if (!track || !viewport || track.dataset.initialized === "true") return;
    track.dataset.initialized = "true";

    const cards = Array.from(track.querySelectorAll(".cert-card"));
    const total = cards.length;
    if (!total) return;

    const SPEED = 30; // pixels per second: lower = slower

    // ---------- copies for an endless loop ----------
    do {
        cards.forEach(card => {
            const copy = card.cloneNode(true);
            copy.setAttribute("aria-hidden", "true");
            copy.setAttribute("tabindex", "-1");
            track.appendChild(copy);
        });
    } while (track.children.length < total + 4);

    track.style.transition = "none";

    const loopWidth = () => track.children[total].offsetLeft - track.children[0].offsetLeft;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let offset = 0, nudge = 0, last = 0;
    let hover = false, touching = false, focused = false;

    function frame(time) {
        const dt = Math.min((time - (last || time)) / 1000, 0.05);
        last = time;
        const loop = loopWidth();
        if (loop) {
            if (!calm && !hover && !touching && !focused &&
                !lightbox.classList.contains("active")) offset += SPEED * dt;
            const move = nudge * Math.min(1, dt * 8); // smooth arrow movement
            offset += move;
            nudge -= move;
            offset = ((offset % loop) + loop) % loop;
            track.style.transform = `translate3d(${-offset}px, 0, 0)`;
        }
        requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    // ---------- arrows, swipe, pause ----------
    const slide = dir => { nudge += dir * loopWidth() / total; };
    section.querySelector(".cert-next").addEventListener("click", () => slide(1));
    section.querySelector(".cert-prev").addEventListener("click", () => slide(-1));

    viewport.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") hover = true; });
    viewport.addEventListener("pointerleave", () => { hover = false; });

    viewport.addEventListener("focusin", e => {
        if (!e.target.matches(":focus-visible")) return;
        focused = true;
        viewport.scrollLeft = 0;
        offset = cards.indexOf(e.target) * loopWidth() / total;
        nudge = 0;
    });
    viewport.addEventListener("focusout", () => { focused = false; });

    let startX = 0;
    viewport.addEventListener("touchstart", e => {
        touching = true;
        startX = e.changedTouches[0].clientX;
    }, { passive: true });
    viewport.addEventListener("touchend", e => {
        touching = false;
        const diff = e.changedTouches[0].clientX - startX;
        if (Math.abs(diff) >= 50) slide(diff < 0 ? 1 : -1);
    }, { passive: true });
    viewport.addEventListener("touchcancel", () => { touching = false; });

    // ---------- entrance animation on scroll ----------
    if ("IntersectionObserver" in window && !calm) {
        section.classList.add("cert-wait");
        new IntersectionObserver((entries, observer) => {
            if (!entries[0].isIntersecting) return;
            section.classList.replace("cert-wait", "cert-show");
            observer.disconnect();
        }, { threshold: 0.25 }).observe(section);
    }

    // ---------- big certificate popup ----------
    const $ = id => document.getElementById(id);
    const lightImg = $("certLightImg");
    let current = 0;

    function showCertificate(i) {
        current = (i + total) % total;

        const card = cards[current];
        const img = card.querySelector("img");

        const title = card.dataset.title || img.alt || `Certificate Name ${current + 1}`;

        lightImg.src = img.getAttribute("src");
        lightImg.alt = title;

        $("certLightTitle").textContent = title;
        $("certLightCounter").textContent = `${current + 1} / ${total}`;

        lightImg.classList.remove("cert-swap");
        void lightImg.offsetWidth;
        lightImg.classList.add("cert-swap");
    }

    function setOpen(open) {
        lightbox.classList.toggle("active", open);
        lightbox.setAttribute("aria-hidden", String(!open));
        document.body.classList.toggle("cert-lock", open);
    }

    function openCard(target) {
        const card = target.closest(".cert-card");
        if (!card) return;
        showCertificate(Array.from(track.children).indexOf(card) % total);
        setOpen(true);
    }

    track.addEventListener("click", e => openCard(e.target));
    track.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openCard(e.target);
        }
    });

    $("certClose").addEventListener("click", () => setOpen(false));
    $("certLightPrev").addEventListener("click", () => showCertificate(current - 1));
    $("certLightNext").addEventListener("click", () => showCertificate(current + 1));
    lightbox.addEventListener("click", e => {
        if (e.target === lightbox || e.target.classList.contains("cert-lightbox-overlay")) setOpen(false);
    });

    document.addEventListener("keydown", e => {
        if (!lightbox.classList.contains("active")) return;
        if (e.key === "Escape") setOpen(false);
        if (e.key === "ArrowLeft") { e.preventDefault(); showCertificate(current - 1); }
        if (e.key === "ArrowRight") { e.preventDefault(); showCertificate(current + 1); }
    });

    let lightX = 0;
    lightbox.addEventListener("touchstart", e => { lightX = e.changedTouches[0].clientX; }, { passive: true });
    lightbox.addEventListener("touchend", e => {
        const diff = e.changedTouches[0].clientX - lightX;
        if (Math.abs(diff) >= 50) showCertificate(diff < 0 ? current + 1 : current - 1);
    }, { passive: true });
}

window.initializeCertifications = initializeCertifications;

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeCertifications);
} else {
    initializeCertifications();
}