
// ================= INFINITE PROJECTS CAROUSEL =================

function initializeProjectsCarousel() {

    const carousel = document.querySelector(".projects-carousel");

    if (!carousel) return;

    const track = carousel.querySelector(".projects-track");
    const viewport = carousel.querySelector(".projects-viewport");
    const nextBtn = carousel.querySelector(".project-next");
    const prevBtn = carousel.querySelector(".project-prev");

    if (!track || !viewport || !nextBtn || !prevBtn) return;

    // Prevent duplicate initialization
    if (track.dataset.autoInitialized === "true") return;
    track.dataset.autoInitialized = "true";

    const originalCards = Array.from(track.children);

    if (originalCards.length < 2) return;

    // Duplicate cards for seamless infinite scrolling
    originalCards.forEach(card => {
        track.appendChild(card.cloneNode(true));
    });

    let position = 0;
    let loopWidth = 0;
    let step = 0;
    let lastTime = 0;
    let isPaused = false;

    const speed = 35; // Normal scrolling speed (pixels per second)

    function calculateDimensions() {

        const styles = getComputedStyle(track);
        const gap = parseFloat(styles.columnGap) || 0;

        const cardWidth = originalCards[0].getBoundingClientRect().width;

        step = cardWidth + gap;

        loopWidth = originalCards.reduce((total, card) => {
            return total + card.getBoundingClientRect().width;
        }, 0) + (gap * originalCards.length);

        position = position % loopWidth;

        track.style.transform = `translate3d(-${position}px, 0, 0)`;
    }

    function animate(timestamp) {

        if (!lastTime) lastTime = timestamp;

        const delta = Math.min((timestamp - lastTime) / 1000, 0.05);
        lastTime = timestamp;

        if (!isPaused && loopWidth > 0) {

            position += speed * delta;

            if (position >= loopWidth) {
                position -= loopWidth;
            }

            track.style.transform = `translate3d(-${position}px, 0, 0)`;
        }

        requestAnimationFrame(animate);
    }

    // Pause on mouse hover
    viewport.addEventListener("mouseenter", () => {
        isPaused = true;
    });

    viewport.addEventListener("mouseleave", () => {
        isPaused = false;
    });

    // Next arrow
    nextBtn.addEventListener("click", () => {

        position += step;

        if (position >= loopWidth) {
            position -= loopWidth;
        }

        track.style.transform = `translate3d(-${position}px, 0, 0)`;
    });

    // Previous arrow
    prevBtn.addEventListener("click", () => {

        position -= step;

        if (position < 0) {
            position += loopWidth;
        }

        track.style.transform = `translate3d(-${position}px, 0, 0)`;
    });

    // Recalculate on resize
    window.addEventListener("resize", calculateDimensions);

    calculateDimensions();

    requestAnimationFrame(animate);
}


// ================= PROJECT POPUP =================

function initializeProjectPopup() {

    const modal = document.getElementById("projectModal");

    if (!modal) {
        console.error("Project popup HTML not found!");
        return;
    }

    if (modal.dataset.initialized === "true") return;
    modal.dataset.initialized = "true";

    const mainImage = document.getElementById("modalMainImage");
    const thumbnails = document.getElementById("modalThumbnails");

    const projects = [
        {
            name: "One Avenue",
            category: "RESIDENTIAL PROJECT",
            tagline: "Contemporary Living with Thoughtful Design",
            structure: "G + 7 Floors",
            type: "Residential Project",
            location: "Chembur, Mumbai",
            images: [
                "images/One-Avenue/chembur-1.png",
                "images/One-Avenue/chembur-2.png",
                "images/One-Avenue/chembur-3.png",
                "images/One-Avenue/chembur-4.png",
                "images/One-Avenue/chembur-5.png"
            ]
        },
        {
            name: "Asmita Business Park",
            category: "COMMERCIAL PROJECT",
            tagline: "Designed for Modern Businesses",
            structure: "Commercial Building",
            type: "Commercial Project",
            location: "Goregaon (E), Mumbai",
            images: [
                "images/One-Avenue/chembur-1.png",
                "images/One-Avenue/chembur-2.png",
                "images/One-Avenue/chembur-3.png",
                "images/One-Avenue/chembur-4.png",
                "images/One-Avenue/chembur-5.png"
            ]
        },
        {
            name: "Asmita Greens",
            category: "RESIDENTIAL PROJECT",
            tagline: "A Better Way to Experience Living",
            structure: "Residential Development",
            type: "Residential Project",
            location: "Kandivali (E), Mumbai",
            images: [
                "images/One-Avenue/chembur-1.png",
                "images/One-Avenue/chembur-2.png",
                "images/One-Avenue/chembur-3.png",
                "images/One-Avenue/chembur-4.png",
                "images/One-Avenue/chembur-5.png"
            ]
        },
        {
            name: "Asmita Trade Centre",
            category: "COMMERCIAL PROJECT",
            tagline: "A Space for Business Growth",
            structure: "Commercial Development",
            type: "Commercial Project",
            location: "Andheri (E), Mumbai",
            images: [
                "images/One-Avenue/chembur-1.png",
                "images/One-Avenue/chembur-2.png",
                "images/One-Avenue/chembur-3.png",
                "images/One-Avenue/chembur-4.png",
                "images/One-Avenue/chembur-5.png"
            ]
        },
        {
            name: "Asmita Residency",
            category: "RESIDENTIAL PROJECT",
            tagline: "Comfortable Spaces, Thoughtful Living",
            structure: "Residential Development",
            type: "Residential Project",
            location: "Borivali (W), Mumbai",
            images: [
                "images/One-Avenue/chembur-1.png",
                "images/One-Avenue/chembur-2.png",
                "images/One-Avenue/chembur-3.png",
                "images/One-Avenue/chembur-4.png",
                "images/One-Avenue/chembur-5.png"
            ]
        },
        {
            name: "Asmita Industrial Hub",
            category: "INDUSTRIAL PROJECT",
            tagline: "Infrastructure Built for Progress",
            structure: "Industrial Development",
            type: "Industrial Project",
            location: "Bhiwandi, Thane",
            images: [
                "images/One-Avenue/chembur-1.png",
                "images/One-Avenue/chembur-2.png",
                "images/One-Avenue/chembur-3.png",
                "images/One-Avenue/chembur-4.png",
                "images/One-Avenue/chembur-5.png"
            ]
        }
    ];

    let activeProject = null;
    let activeImage = 0;

    function showImage(index) {

        if (!activeProject) return;

        activeImage = (index + activeProject.images.length) % activeProject.images.length;

        mainImage.src = activeProject.images[activeImage];

        mainImage.onerror = function () {
            this.onerror = null;
            this.src = activeProject.images[0];
        };

        thumbnails.querySelectorAll(".modal-thumbnail").forEach((btn, i) => {
            btn.classList.toggle("active", i === activeImage);
        });

    }

    function openModal(index) {

        activeProject = projects[index];

        if (!activeProject) return;

        document.getElementById("modalProjectName").textContent = activeProject.name;

        document.getElementById("modalTagline").textContent = activeProject.tagline;

        document.getElementById("modalLocation").textContent = activeProject.location;

        thumbnails.innerHTML = "";

        activeProject.images.forEach((src, i) => {

            const button = document.createElement("button");
            button.type = "button";
            button.className = "modal-thumbnail";

            const img = document.createElement("img");
            img.src = src;
            img.alt = activeProject.name + " image " + (i + 1);

            img.onerror = function () {
                this.onerror = null;
                this.src = activeProject.images[0];
            };

            button.appendChild(img);

            button.addEventListener("click", () => showImage(i));

            thumbnails.appendChild(button);

        });

        showImage(0);

        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");

        document.body.classList.add("modal-open");

    }


    // ================= POPUP PROJECT NAVIGATION =================

    function closeModal() {

        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("modal-open");

    }


    document.addEventListener("click", function (event) {

        const card = event.target.closest(".project-card");

        if (!card) return;

        const index = Number(card.dataset.project);

        if (Number.isInteger(index) && projects[index]) {
            openModal(index);
        }

    });


    document.getElementById("modalClose").addEventListener("click", closeModal);

    modal.querySelector(".project-modal-overlay").addEventListener("click", closeModal);


    // BLACK LEFT ARROW - PREVIOUS PROJECT
    document.getElementById("galleryPrev").addEventListener("click", () => {

        const currentIndex = projects.indexOf(activeProject);

        const previousIndex =
            (currentIndex - 1 + projects.length) % projects.length;

        openModal(previousIndex);

    });


    // BLACK RIGHT ARROW - NEXT PROJECT
    document.getElementById("galleryNext").addEventListener("click", () => {

        const currentIndex = projects.indexOf(activeProject);

        const nextIndex =
            (currentIndex + 1) % projects.length;

        openModal(nextIndex);

    });


    document.addEventListener("keydown", function (event) {

        if (!modal.classList.contains("active")) return;

        if (event.key === "Escape") {
            closeModal();
        }

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            const currentIndex = projects.indexOf(activeProject);

            const previousIndex =
                (currentIndex - 1 + projects.length) % projects.length;

            openModal(previousIndex);

        }

        if (event.key === "ArrowRight") {

            event.preventDefault();

            const currentIndex = projects.indexOf(activeProject);

            const nextIndex =
                (currentIndex + 1) % projects.length;

            openModal(nextIndex);

        }

    });

    console.log("Project popup initialized successfully!");

}


// Make functions accessible to index.html
window.initializeProjectsCarousel = initializeProjectsCarousel;
window.initializeProjectPopup = initializeProjectPopup;
