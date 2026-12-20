document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // MOBILE NAVIGATION
    // =========================

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-links a");

    // Open and close mobile menu

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            const isOpen = navLinks.classList.contains("active");

            menuBtn.textContent = isOpen ? "✕" : "☰";
            menuBtn.setAttribute("aria-expanded", isOpen);

        });


        // Close menu after clicking a navigation link

        navItems.forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuBtn.textContent = "☰";
                menuBtn.setAttribute("aria-expanded", "false");

            });

        });


        // Close menu when clicking outside

        document.addEventListener("click", function (event) {

            if (
                !menuBtn.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {

                navLinks.classList.remove("active");

                menuBtn.textContent = "☰";
                menuBtn.setAttribute("aria-expanded", "false");

            }

        });

    }


    // =========================
    // ACTIVE NAVIGATION
    // =========================

    const sections = document.querySelectorAll("section[id]");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        const currentId = entry.target.getAttribute("id");

                        navItems.forEach(function (link) {

                            link.classList.remove("active");

                            if (link.getAttribute("href") === "#" + currentId) {

                                link.classList.add("active");

                            }

                        });

                    }

                });

            },

            {
                root: null,
                threshold: 0,
                rootMargin: "-30% 0px -60% 0px"
            }

        );

        sections.forEach(function (section) {

            observer.observe(section);

        });

    }


    // =========================
    // BACK TO TOP BUTTON
    // =========================

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        // Show button after scrolling

        window.addEventListener("scroll", function () {

            if (window.scrollY > 300) {

                backToTop.classList.add("show");

            } else {

                backToTop.classList.remove("show");

            }

        });


        // Scroll to top when clicked

        backToTop.addEventListener("click", function () {

            window.scrollTo({

                top: 0,
                behavior: "smooth"

            });

        });

    }

});