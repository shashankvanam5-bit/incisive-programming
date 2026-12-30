/* =========================================
   INCISIVE PROGRAMMING
   CSS COURSE - JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. LIVE CODE EDITOR
    // =====================================

    const codeEditor = document.getElementById("codeEditor");
    const outputFrame = document.getElementById("outputFrame");
    const runBtn = document.getElementById("runBtn");

    function runCode() {

        if (!codeEditor || !outputFrame) {
            return;
        }

        const code = codeEditor.value;

        outputFrame.srcdoc = code;
    }

    if (runBtn) {
        runBtn.addEventListener("click", runCode);
    }

    // Display initial example automatically
    runCode();


    // =====================================
    // 2. MOBILE NAVIGATION
    // =====================================

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", function () {

            navLinks.classList.toggle("open");

            menuBtn.textContent =
                navLinks.classList.contains("open") ? "✕" : "☰";

        });

        // Close mobile menu after clicking a link
        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("open");
                menuBtn.textContent = "☰";

            });

        });

    }


    // =====================================
    // 3. ACTIVE SIDEBAR LESSON
    // =====================================

    const sidebarLinks = document.querySelectorAll(".sidebar-section a");

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    sidebarLinks.forEach(function (link) {

        const linkPage = link.getAttribute("href").split("/").pop();

        if (linkPage === currentPage) {

            sidebarLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            link.classList.add("active");

        }

    });


    // =====================================
    // 4. EDITOR KEYBOARD SHORTCUT
    // =====================================

    if (codeEditor) {

        codeEditor.addEventListener("keydown", function (event) {

            // Tab key inserts spaces instead of moving focus
            if (event.key === "Tab") {

                event.preventDefault();

                const start = codeEditor.selectionStart;
                const end = codeEditor.selectionEnd;

                codeEditor.value =
                    codeEditor.value.substring(0, start) +
                    "    " +
                    codeEditor.value.substring(end);

                codeEditor.selectionStart =
                    codeEditor.selectionEnd = start + 4;

            }

            // Ctrl + Enter runs the code
            if (event.ctrlKey && event.key === "Enter") {

                event.preventDefault();
                runCode();

            }

        });

    }


    // =====================================
    // 5. SMOOTH PAGE NAVIGATION
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (targetId.length > 1) {

                const target = document.querySelector(targetId);

                if (target) {

                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }

            }

        });

    });


    // =====================================
    // 6. CONSOLE MESSAGE
    // =====================================

    console.log(
        "%cIncisive Programming",
        "color: #2563eb; font-size: 22px; font-weight: bold;"
    );

    console.log("CSS Course - Lesson 01 loaded successfully.");

});