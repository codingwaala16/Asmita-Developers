
// ================= PROCESS SCROLL ANIMATION =================

function initializeProcessAnimation() {

    const processSection = document.querySelector(".process-section");

    if (!processSection) return;

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                // Reset animation
                processSection.classList.remove("process-visible");

                // Restart animation
                void processSection.offsetWidth;

                processSection.classList.add("process-visible");

            } else {

                // Remove animation when section leaves viewport
                processSection.classList.remove("process-visible");

            }

        });

    }, {
        threshold: 0.3
    });

    observer.observe(processSection);

}

// Make function accessible to index.html
window.initializeProcessAnimation = initializeProcessAnimation;
