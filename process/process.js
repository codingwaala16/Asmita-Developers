
function initializeProcessAnimation() {
    const processSection = document.querySelector(".process-section");
    if (!processSection) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                processSection.classList.remove("process-visible");
                void processSection.offsetWidth;
                processSection.classList.add("process-visible");
            } else {
                processSection.classList.remove("process-visible");
            }
        });
    }, { threshold: 0.3 });

    observer.observe(processSection);
}

window.initializeProcessAnimation = initializeProcessAnimation;
