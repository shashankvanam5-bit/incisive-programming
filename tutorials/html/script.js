
const codeEditor = document.getElementById("codeEditor");
const outputFrame = document.getElementById("outputFrame");
const runBtn = document.getElementById("runBtn");

// Run HTML code inside the preview
function runCode() {
    const code = codeEditor.value;

    outputFrame.srcdoc = code;
}

// Run button
runBtn.addEventListener("click", runCode);

// Show initial output
runCode();

// Highlight active sidebar topic
const sections = document.querySelectorAll(".content section");
const sidebarLinks = document.querySelectorAll(".sidebar a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 150) {
            currentSection = section.id;
        }
    });

    sidebarLinks.forEach((link) => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentSection}`
        );
    });
});
