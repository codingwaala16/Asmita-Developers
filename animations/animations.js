// =====================================================
// ASMITA DEVELOPERS - ANIMATIONS (replays on every scroll)
// Place this file in the same folder as index.html
// =====================================================

function initializeAnimations() {

    if (window.__animationsInitialized) return;
    window.__animationsInitialized = true;

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // ---------- 1. SCROLL REVEAL (replays every time) ----------

    const revealMap = [

        // HOME
        [".hero-stats .stat-item",              "up",    true],

        // ABOUT
        ["#about .about-image",                 "left",  false],
        ["#about .about-content",               "right", false],

        // PROJECTS
        ["#projects .projects-intro",           "up",    false],
        ["#projects .projects-showcase",        "up",    false],
        ["#projects .view-all-projects",        "up",    false],

        // TEAM
        ["#team .team-heading",                 "up",    false],
        ["#team .team-carousel",                "up",    false],
        ["#team .team-pagination",              "up",    false],

        // CERTIFICATIONS
        [".cert-section .cert-intro",           "up",    false],
        [".cert-section .cert-carousel",        "up",    false],

        // CONTACT
        ["#contact .contact-intro",             "up",    false],
        ["#contact .contact-info-item",         "left",  true],
        ["#contact .contact-form-area",         "right", false],
        ["#contact .contact-map-area",          "up",    false]
    ];

    const revealTargets = [];

    revealMap.forEach(function (entry) {

        const selector = entry[0];
        const direction = entry[1];
        const stagger = entry[2];

        document.querySelectorAll(selector).forEach(function (el, index) {

            el.classList.add("anim-reveal", "anim-" + direction);

            if (stagger) {
                el.style.setProperty("--anim-delay", (index * 0.3) + "s");
            }

            revealTargets.push(el);
        });
    });

    if (reduceMotion || !("IntersectionObserver" in window)) {
        revealTargets.forEach(function (el) {
            el.classList.add("in-view");
        });
    } else {

        const revealObserver = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
                    entry.target.classList.add("in-view");
                } else if (!entry.isIntersecting) {
                    // fully off screen: reset so it can play again
                    entry.target.classList.remove("in-view");
                }
            });

        }, {
            threshold: [0, 0.15],
            rootMargin: "0px 0px -40px 0px"
        });

        revealTargets.forEach(function (el) {
            revealObserver.observe(el);
        });
    }


    // ---------- 2. HERO ENTRANCE REPLAY ----------

    const hero = document.querySelector(".hero");

    if (hero && !reduceMotion && "IntersectionObserver" in window) {

        const heroObserver = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {
                hero.classList.toggle("hero-reset", !entry.isIntersecting);
            });

        }, { threshold: 0 });

        heroObserver.observe(hero);
    }


    // ---------- 3. COUNT-UP NUMBERS (replays every time) ----------

    document.querySelectorAll(".hero-stats .stat-content h2").forEach(function (h2) {

        const original = h2.textContent.trim();
        const match = original.match(/^(\d+)(.*)$/);

        if (!match || reduceMotion) return;

        const target = parseInt(match[1], 10);
        const suffix = match[2];
        let frameId = null;

        function runCounter() {

            cancelAnimationFrame(frameId);

            const duration = 2500;
            const startTime = performance.now();

            function tick(now) {

                const progress = Math.min((now - startTime) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);

                h2.textContent = Math.round(target * eased) + suffix;

                if (progress < 1) {
                    frameId = requestAnimationFrame(tick);
                } else {
                    h2.textContent = original;
                }
            }

            frameId = requestAnimationFrame(tick);
        }

        h2.textContent = "0" + suffix;

        const counterObserver = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    runCounter();
                } else {
                    cancelAnimationFrame(frameId);
                    h2.textContent = "0" + suffix;
                }
            });

        }, { threshold: 0.6 });

        counterObserver.observe(h2);
    });


    // ---------- 4. SCROLL PROGRESS BAR ----------

    if (!reduceMotion && !document.querySelector(".anim-progress")) {

        const bar = document.createElement("div");
        bar.className = "anim-progress";
        document.body.appendChild(bar);

        function updateProgress() {

            const scrollable =
                document.documentElement.scrollHeight - window.innerHeight;

            const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;

            bar.style.transform = "scaleX(" + ratio + ")";
        }

        window.addEventListener("scroll", updateProgress, { passive: true });
        window.addEventListener("resize", updateProgress);
        updateProgress();
    }
}

window.initializeAnimations = initializeAnimations;