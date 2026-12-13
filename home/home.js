
// ================= NAVBAR AND MOBILE MENU =================

function initializeNavbar() {

    const navbar = document.getElementById("navbar");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const sidebarClose = document.getElementById("sidebarClose");

    // Navbar scroll effect
    if (navbar) {
        function updateNavbar() {
            navbar.classList.toggle("scrolled", window.scrollY > 50);
        }

        window.addEventListener("scroll", updateNavbar);
        updateNavbar();
    }

    // Open mobile menu
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.add("open");
            menuToggle.classList.add("active");
            menuToggle.setAttribute("aria-expanded", "true");
        });
    }

    // Close button
    if (sidebarClose && navLinks) {
        sidebarClose.addEventListener("click", function () {
            navLinks.classList.remove("open");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    }

    // Close menu after clicking navigation links
    if (navLinks) {
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", function () {
                navLinks.classList.remove("open");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

}

// Make function accessible to index.html
window.initializeNavbar = initializeNavbar;
