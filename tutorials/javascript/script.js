document.addEventListener("DOMContentLoaded", function () {

    // 1. Get editor elements
    const codeEditor = document.getElementById("codeEditor");
    const runBtn = document.getElementById("runBtn");
    const outputFrame = document.getElementById("outputFrame");

    // 2. Run JavaScript code
    function runJavaScript() {

        if (!codeEditor || !outputFrame) {
            return;
        }

        const userCode = codeEditor.value;

        const previewHTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">

<style>
    body {
        font-family: Arial, sans-serif;
        padding: 15px;
        color: #1e293b;
    }

    #result {
        background: #eff6ff;
        padding: 12px;
        border-radius: 8px;
        min-height: 30px;
    }

    #consoleOutput {
        background: #0f172a;
        color: #4ade80;
        padding: 12px;
        border-radius: 8px;
        margin-top: 15px;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
    }

    .error {
        color: #f87171;
    }
</style>
</head>

<body>

<h3>JavaScript Output</h3>

<div id="result">
    Your output will appear here.
</div>

<h3>Console Output</h3>

<div id="consoleOutput"></div>

<script>
    const output = document.getElementById("consoleOutput");

    function displayMessage(type, args) {
        const message = args.map(function(item) {
            if (typeof item === "object" && item !== null) {
                try {
                    return JSON.stringify(item);
                } catch (error) {
                    return "[Object]";
                }
            }

            return String(item);
        }).join(" ");

        const line = document.createElement("div");

        if (type === "ERROR") {
            line.className = "error";
        }

        line.textContent = type + ": " + message;
        output.appendChild(line);
    }

    console.log = (...args) => displayMessage("LOG", args);
    console.warn = (...args) => displayMessage("WARNING", args);
    console.error = (...args) => displayMessage("ERROR", args);

    window.onerror = function(message, source, line) {
        displayMessage("ERROR", [
            message + " (Line " + line + ")"
        ]);
    };

    try {
        const executeCode = new Function(${JSON.stringify(userCode)});
        executeCode();
    } catch (error) {
        displayMessage("ERROR", [error.message]);
    }
<\/script>

</body>
</html>`;

        outputFrame.srcdoc = previewHTML;
    }

    // 3. Run button click
    if (runBtn) {
        runBtn.addEventListener("click", runJavaScript);
    }

    // 4. Ctrl + Enter shortcut
    if (codeEditor) {
        codeEditor.addEventListener("keydown", function(event) {

            if (event.key === "Tab") {
                event.preventDefault();

                const start = this.selectionStart;
                const end = this.selectionEnd;

                this.value =
                    this.value.substring(0, start) +
                    "    " +
                    this.value.substring(end);

                this.selectionStart = this.selectionEnd = start + 4;
            }

            if (event.ctrlKey && event.key === "Enter") {
                event.preventDefault();
                runJavaScript();
            }
        });
    }

    // 5. Active sidebar link
    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll(".sidebar a").forEach(function(link) {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }

    });

    // 6. Mobile sidebar toggle
    const sidebar = document.querySelector(".sidebar");

    if (sidebar && !document.querySelector(".sidebar-toggle")) {

        const toggleButton = document.createElement("button");

        toggleButton.textContent = "☰ JavaScript Lessons";
        toggleButton.className = "sidebar-toggle";
        toggleButton.type = "button";

        sidebar.parentNode.insertBefore(toggleButton, sidebar);

        toggleButton.addEventListener("click", function() {
            sidebar.classList.toggle("sidebar-open");
        });
    }

});