
// ================= TEAM CAROUSEL =================

function initializeTeamCarousel() {

    const carousel = document.querySelector("#team .team-carousel");

    if (!carousel) {
        console.error("Team carousel not found!");
        return;
    }

    if (carousel.dataset.initialized === "true") return;

    const track = carousel.querySelector(".team-track");
    const cards = Array.from(track.querySelectorAll(".team-card"));
    const prevBtn = carousel.querySelector(".team-prev");
    const nextBtn = carousel.querySelector(".team-next");
    const pagination = document.querySelector("#team .team-pagination");

    if (!track || !cards.length || !prevBtn || !nextBtn || !pagination) {
        console.error("Team carousel elements missing!");
        return;
    }

    carousel.dataset.initialized = "true";

    let currentIndex = 0;

    function getVisibleCards() {
        if (window.innerWidth <= 600) return 1;
        if (window.innerWidth <= 1100) return 2;
        return 4;
    }

    function updateCarousel() {

        const visibleCards = getVisibleCards();
        const maxIndex = Math.max(0, cards.length - visibleCards);

        currentIndex = Math.max(0, Math.min(currentIndex, maxIndex));

        const firstCard = cards[0];
        const currentCard = cards[currentIndex];

        const position =
            currentCard.getBoundingClientRect().left -
            firstCard.getBoundingClientRect().left;

        track.style.transform = `translateX(-${position}px)`;

        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === maxIndex;

        pagination.querySelectorAll(".team-dot").forEach((dot, index) => {
            dot.classList.toggle("active", index === currentIndex);
        });

    }

    function createPagination() {

        pagination.innerHTML = "";

        const maxIndex = Math.max(0, cards.length - getVisibleCards());

        for (let i = 0; i <= maxIndex; i++) {

            const dot = document.createElement("span");
            dot.className = "team-dot";

            dot.addEventListener("click", () => {
                currentIndex = i;
                updateCarousel();
            });

            pagination.appendChild(dot);

        }

    }

    nextBtn.addEventListener("click", () => {

        const maxIndex = Math.max(0, cards.length - getVisibleCards());

        if (currentIndex < maxIndex) {
            currentIndex++;
            updateCarousel();
        }

    });

    prevBtn.addEventListener("click", () => {

        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }

    });

    window.addEventListener("resize", () => {
        createPagination();
        updateCarousel();
    });

    createPagination();
    updateCarousel();

    console.log("Team carousel initialized successfully!");

}

// Make function accessible to index.html
window.initializeTeamCarousel = initializeTeamCarousel;
