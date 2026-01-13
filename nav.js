document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.querySelector(".menu-toggle");
    const navList = document.querySelector(".nav-list") || document.querySelector("nav ul");
    const dropdowns = document.querySelectorAll(".dropdown");

    // Toggle Hamburger Menu
    if (menuToggle && navList) {
        menuToggle.addEventListener("click", function (e) {
            e.stopPropagation();
            menuToggle.classList.toggle("active");
            navList.classList.toggle("active");
        });
    }

    // Handle Dropdowns (Click/Touch)
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector("a");

        link.addEventListener("click", function (e) {
            // Prevent default only if it's a dropdown toggle
            e.preventDefault();
            e.stopPropagation();

            // Close OTHER active dropdowns
            dropdowns.forEach(d => {
                if (d !== dropdown) {
                    d.classList.remove("active");
                }
            });

            // Toggle current
            dropdown.classList.toggle("active");
        });
    });

    // Close everything when clicking outside
    document.addEventListener("click", function (e) {
        // If click is outside nav, close menu
        if (navList && navList.classList.contains("active") && !e.target.closest("nav")) {
            menuToggle.classList.remove("active");
            navList.classList.remove("active");
        }

        // Close dropdowns
        dropdowns.forEach(d => d.classList.remove("active"));
    });
});
