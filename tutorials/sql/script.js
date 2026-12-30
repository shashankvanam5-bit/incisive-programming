
// =====================================================
// INCISIVE PROGRAMMING - SQL COURSE
// Main JavaScript
// =====================================================

document.addEventListener("DOMContentLoaded", function () {

    // =================================================
    // MOBILE NAVIGATION
    // =================================================

    const menuBtn = document.getElementById("siteMenuBtn");
    const siteNav = document.getElementById("siteNav");

    if (menuBtn && siteNav) {

        menuBtn.addEventListener("click", function () {

            const isOpen = siteNav.classList.toggle("open");

            menuBtn.textContent = isOpen ? "✕" : "☰";

            menuBtn.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuBtn.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

        });

        // Close menu after clicking navigation link

        siteNav.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                siteNav.classList.remove("open");

                menuBtn.textContent = "☰";

                menuBtn.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuBtn.setAttribute(
                    "aria-label",
                    "Open navigation"
                );

            });

        });

        // Close menu when resizing to desktop

        window.addEventListener("resize", function () {

            if (window.innerWidth > 650) {

                siteNav.classList.remove("open");

                menuBtn.textContent = "☰";

                menuBtn.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        });

    }


    // =================================================
    // CURRENT YEAR
    // =================================================

    const yearElement = document.getElementById("year");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    // =================================================
    // SQL LESSON SEARCH
    // =================================================

    const searchInput = document.getElementById("lessonSearch");

    const lessonItems = document.querySelectorAll(".lesson-item");

    const noResults = document.getElementById("noResults");

    if (searchInput && lessonItems.length > 0) {

        searchInput.addEventListener("input", function () {

            const query = searchInput.value
                .trim()
                .toLowerCase();

            let visibleCount = 0;

            lessonItems.forEach(function (item) {

                const title = (
                    item.dataset.title ||
                    item.textContent
                ).toLowerCase();

                const visible = title.includes(query);

                item.style.display = visible ? "flex" : "none";

                if (visible) {

                    visibleCount++;

                }

            });

            // Display message when no lessons match

            if (noResults) {

                noResults.style.display =
                    visibleCount === 0 ? "block" : "none";

            }

        });

    }


    // =================================================
    // SMOOTH SCROLL
    // =================================================

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {

                event.preventDefault();

                return;

            }

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // =================================================
    // CONSOLE MESSAGE
    // =================================================

    console.log(
        "%c INCISIVE PROGRAMMING ",
        "background:#4f7cff;color:white;padding:8px 14px;font-weight:bold;border-radius:5px;"
    );

    console.log(
        "%c SQL Course Loaded Successfully!",
        "color:#36d9f5;font-size:13px;font-weight:bold;"
    );

});
