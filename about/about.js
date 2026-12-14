
// ================= ABOUT TABS AND IMAGE SWITCHING =================

function initializeAboutTabs() {

    const aboutWrapper = document.querySelector(
        "#about .about-wrapper"
    );

    if (!aboutWrapper) {
        console.error("About wrapper not found");
        return;
    }

    const aboutButtons = aboutWrapper.querySelectorAll(
        ".tab-btn"
    );

    const aboutContents = aboutWrapper.querySelectorAll(
        ".tab-content"
    );

    const aboutTabImage = aboutWrapper.querySelector(
        "#aboutTabImage"
    );

    aboutButtons.forEach(button => {

        button.addEventListener("click", function () {

            // Remove active classes
            aboutButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            aboutContents.forEach(content => {
                content.classList.remove("active");
            });

            // Activate clicked button
            button.classList.add("active");

            // Show selected content
            const selectedContent = aboutWrapper.querySelector(
                "#" + button.dataset.tab
            );

            if (selectedContent) {
                selectedContent.classList.add("active");
            }

            // Change left image
            if (aboutTabImage && button.dataset.image) {

                aboutTabImage.src = button.dataset.image;

                // Update alt text
                aboutTabImage.alt = button.textContent.trim();

            }

        });

    });

}

// Make function accessible to index.html
window.initializeAboutTabs = initializeAboutTabs;
