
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

   // ================= PROJECT 1 =================
{
    name: "One Avenue",
    category: "RESIDENTIAL PROJECT",
    tagline: "Contemporary Living with Thoughtful Design",
    structure: "G + 7 Floors",
    type: "Residential Project",
    location: "Chembur, Mumbai",

    features: [
        {
            icon: "fa-building",
            title: "G + 7 Storey Structure",
            description: "Multi-storey residential building construction."
        },
        {
            icon: "fa-cubes",
            title: "RCC Framework",
            description: "Reinforced concrete structural framework."
        },
        {
            icon: "fa-compass-drafting",
            title: "Architectural Execution",
            description: "Construction aligned with architectural planning."
        },
        {
            icon: "fa-paint-roller",
            title: "Building Finishing",
            description: "Attention to residential finishing and detailing."
        }
    ],

    images: [
        "images/one-Avenue/chembur-1.png",
        "images/one-Avenue/chembur-2.png",
        "images/one-Avenue/chembur-3.png",
        "images/one-Avenue/chembur-4.png",
        "images/one-Avenue/chembur-5.png"
    ]
},

// ================= PROJECT 2 =================
{
    name: "MEPF Infra – Empire Centrum",
    category: "INDUSTRIAL PROJECT",
    tagline: "Designed for Modern Businesses",
    structure: "Industrial Building",
    type: "Industrial Project",
    location: "Ambernath (W), Maharashtra",

    features: [
        {
            icon: "fa-bolt",
            title: "Electrical Infrastructure",
            description: "Electrical systems for industrial requirements."
        },
        {
            icon: "fa-faucet-drip",
            title: "Plumbing Systems",
            description: "Water supply and drainage infrastructure."
        },
        {
            icon: "fa-fire-extinguisher",
            title: "Fire Protection Systems",
            description: "Fire protection infrastructure for industrial spaces."
        },
        {
            icon: "fa-gears",
            title: "Mechanical Services",
            description: "Mechanical engineering and service integration."
        }
    ],

    images: [
        "images/empire-centrum/ambernath-1.png",
        "images/empire-centrum/ambernath-2.png",
        "images/empire-centrum/ambernath-3.png",
        "images/empire-centrum/ambernath-4.png",
        "images/empire-centrum/ambernath-5.png"
    ]
},

// ================= PROJECT 3 =================
{
    name: "Empire Centrum – Chola",
    category: "INDUSTRIAL PROJECT",
    tagline: "Built for Modern Infrastructure",
    structure: "Industrial Building",
    type: "Industrial Project",
    location: "Ambernath, Maharashtra",

    features: [
        {
            icon: "fa-industry",
            title: "Industrial Construction",
            description: "Building development for industrial operations."
        },
        {
            icon: "fa-layer-group",
            title: "Structural Engineering",
            description: "Structural planning for industrial requirements."
        },
        {
            icon: "fa-building",
            title: "Facade Development",
            description: "Contemporary industrial building exterior."
        },
        {
            icon: "fa-helmet-safety",
            title: "Civil Infrastructure",
            description: "Coordinated civil construction and site development."
        }
    ],

    images: [
        "images/empire-centrum-chola/ambernath-1.png",
        "images/empire-centrum-chola/ambernath-2.png",
        "images/empire-centrum-chola/ambernath-3.png",
        "images/empire-centrum-chola/ambernath-4.png",
        "images/empire-centrum-chola/ambernath-5.png"
    ]
},

// ================= PROJECT 4 =================
{
    name: "Empire Homes",
    category: "RESIDENTIAL PROJECT",
    tagline: "Designed for Modern Living",
    structure: "Residential Building",
    type: "Residential Project",
    location: "Ujjain, Madhya Pradesh",

    features: [
        {
            icon: "fa-city",
            title: "High-Rise Development",
            description: "Multi-storey residential tower construction."
        },
        {
            icon: "fa-trowel-bricks",
            title: "Masonry & Civil Works",
            description: "Residential masonry and civil construction works."
        },
        {
            icon: "fa-stairs",
            title: "Vertical Infrastructure",
            description: "Structural planning for vertical building circulation."
        },
        {
            icon: "fa-border-all",
            title: "Exterior Finishing",
            description: "Residential elevation and exterior detailing."
        }
    ],

    images: [
        "images/empire-homes/ujjain-1.png",
        "images/empire-homes/ujjain-2.png",
        "images/empire-homes/ujjain-3.png",
        "images/empire-homes/ujjain-4.png",
        "images/empire-homes/ujjain-5.png"
    ]
},

// ================= PROJECT 5 =================
{
    name: "Empire Homes – Patliputra",
    category: "RESIDENTIAL PROJECT",
    tagline: "Designed for Modern Living",
    structure: "Residential Building",
    type: "Residential Project",
    location: "Ambernath, Maharashtra",

    features: [
        {
            icon: "fa-building-columns",
            title: "Residential Engineering",
            description: "Engineering solutions for residential development."
        },
        {
            icon: "fa-ruler-combined",
            title: "Precision Construction",
            description: "Construction focused on dimensional accuracy."
        },
        {
            icon: "fa-house-chimney",
            title: "Elevation Development",
            description: "Architectural execution of residential elevations."
        },
        {
            icon: "fa-diagram-project",
            title: "Project Coordination",
            description: "Coordinated planning of construction activities."
        }
    ],

    images: [
        "images/empire-homes-patliputra/ambernath-1.png",
        "images/empire-homes-patliputra/ambernath-2.png",
        "images/empire-homes-patliputra/ambernath-3.png",
        "images/empire-homes-patliputra/ambernath-4.png",
        "images/empire-homes-patliputra/ambernath-5.png"
    ]
},

// ================= PROJECT 6 =================
{
    name: "XRBIA – Phase 2",
    category: "RESIDENTIAL PROJECT",
    tagline: "Designed for Contemporary Living",
    structure: "Residential Building",
    type: "Residential Project",
    location: "Hinjewadi, Pune",

    features: [
        {
            icon: "fa-house",
            title: "Urban Housing Development",
            description: "Construction of contemporary residential spaces."
        },
        {
            icon: "fa-cubes-stacked",
            title: "Concrete Construction",
            description: "Concrete works for residential building development."
        },
        {
            icon: "fa-list-check",
            title: "Construction Planning",
            description: "Systematic planning of building execution."
        },
        {
            icon: "fa-screwdriver-wrench",
            title: "Building Services",
            description: "Integration of essential residential building services."
        }
    ],

    images: [
        "images/xrbia-phase-2/pune-1.png",
        "images/xrbia-phase-2/pune-2.png",
        "images/xrbia-phase-2/pune-3.png",
        "images/xrbia-phase-2/pune-4.png",
        "images/xrbia-phase-2/pune-5.png"
    ]
},

// ================= PROJECT 7 =================
{
    name: "Empire Industrial Centrum – Sales Office",
    category: "COMMERCIAL PROJECT",
    tagline: "Premium Construction with Refined Interior Execution",
    structure: "Sales Office",
    type: "Commercial Project",
    location: "Ambernath, Maharashtra",

    features: [
        {
            icon: "fa-ruler-combined",
            title: "4,000 Sq. Ft. Construction",
            description: "Sales office development covering 4,000 square feet."
        },
        {
            icon: "fa-indian-rupee-sign",
            title: "₹50 Lakh Project Value",
            description: "Sales office construction and interior project."
        },
        {
            icon: "fa-couch",
            title: "Interior Execution",
            description: "Complete interior development and finishing works."
        },
        {
            icon: "fa-calendar-check",
            title: "Completed in 2020",
            description: "Project executed for Empire Industrial Centrum."
        }
    ],

    images: [
        "images/empire-centrum-sales-office/ambernath-1.png",
        "images/empire-centrum-sales-office/ambernath-2.png",
        "images/empire-centrum-sales-office/ambernath-3.png",
        "images/empire-centrum-sales-office/ambernath-4.png",
        "images/empire-centrum-sales-office/ambernath-5.png"
    ]
},

// ================= PROJECT 8 =================
{
    name: "Divya Darshan Villa",
    category: "RESIDENTIAL PROJECT",
    tagline: "Elegant Villa Construction with Refined Architectural Detailing",
    structure: "Villa",
    type: "Residential Project",
    location: "Bhorwadi, Narayangaon, Pune, Maharashtra",

    features: [

        {
            icon: "fa-house",
            title: "Residential Villa",
            description: "Independent villa designed for comfortable living."
        },
        {
            icon: "fa-building",
            title: "Architectural Execution",
            description: "Precise construction with refined architectural detailing."
        },
        {
            icon: "fa-paint-roller",
            title: "Interior & Finishing",
            description: "Elegant interior execution with quality finishes."
        },
        {
            icon: "fa-location-dot",
            title: "Pune Residential Location",
            description: "Located in Bhorwadi near Narayangaon, Pune."
        }

    ],

    images: [
        "images/villa/villa1.png",
        "images/villa/villa2.png",
        "images/villa/villa3.png",
        "images/villa/villa4.png",
        "images/villa/villa5.png"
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
    // ================= DYNAMIC PROJECT FEATURES =================

function renderProjectFeatures(project) {

    const highlights = document.getElementById("modalHighlights");

    if (!highlights) return;

    highlights.innerHTML = "";

    if (!project.features) return;

    project.features.forEach((feature) => {

        highlights.innerHTML += `
            <div class="modal-feature">

                <div class="modal-feature-icon">
                    <i class="fa-solid ${feature.icon}"></i>
                </div>

                <div class="modal-feature-content">
                    <h4>${feature.title}</h4>
                    <p>${feature.description}</p>
                </div>

            </div>
        `;

    });

}

    function openModal(index) {

        activeProject = projects[index];

        if (!activeProject) return;
document.getElementById("modalProjectName").textContent = activeProject.name;

document.getElementById("modalTagline").textContent = activeProject.tagline;

document.getElementById("modalLocation").textContent = activeProject.location;

// Load individual project features
renderProjectFeatures(activeProject);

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
