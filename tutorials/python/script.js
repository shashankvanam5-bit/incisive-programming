/* ==========================================
   INCISIVE PROGRAMMING - PYTHON CODE EDITOR
   Python Runtime: Pyodide
   ========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const codeEditor = document.getElementById("codeEditor");
    const runBtn = document.getElementById("runBtn");
    const pythonOutput = document.getElementById("pythonOutput");

    let pyodide = null;
    let isLoading = false;

    // Create editor status message
    const status = document.createElement("p");
    status.id = "pythonStatus";
    status.style.margin = "10px 0";
    status.style.fontSize = "13px";
    status.style.fontWeight = "600";
    status.style.color = "#2563eb";

    if (pythonOutput) {
        pythonOutput.parentNode.insertBefore(status, pythonOutput);
    }

    // Load Python Runtime
    async function loadPython() {

        if (pyodide) {
            return pyodide;
        }

        if (isLoading) {
            throw new Error("Python is already loading. Please wait.");
        }

        isLoading = true;

        try {
            status.textContent = "Loading Python runtime...";

            // Load Pyodide library
            if (!window.loadPyodide) {
                await new Promise((resolve, reject) => {

                    const existingScript = document.querySelector(
                        'script[data-pyodide="true"]'
                    );

                    if (existingScript) {
                        existingScript.addEventListener("load", resolve, { once: true });
                        existingScript.addEventListener("error", reject, { once: true });
                        return;
                    }

                    const script = document.createElement("script");

                    script.src =
                        "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js";

                    script.dataset.pyodide = "true";

                    script.onload = resolve;
                    script.onerror = () => {
                        reject(new Error("Unable to download Python runtime."));
                    };

                    document.head.appendChild(script);
                });
            }

            pyodide = await window.loadPyodide();

            status.textContent = "Python runtime loaded successfully!";
            status.style.color = "#16a34a";

            return pyodide;

        } catch (error) {

            status.textContent = "Python loading failed.";
            status.style.color = "#dc2626";

            throw error;

        } finally {
            isLoading = false;
        }
    }

    // Execute Python Code
    async function runPython() {

        if (!codeEditor || !pythonOutput) {
            return;
        }

        const code = codeEditor.value;

        if (!code.trim()) {
            pythonOutput.textContent = "Please enter Python code.";
            return;
        }

        runBtn.disabled = true;
        runBtn.textContent = "Running...";

        pythonOutput.textContent = "";

        let output = "";
        let errors = "";

        try {

            const runtime = await loadPython();

            // Capture Python print() output
            runtime.setStdout({
                batched: (text) => {
                    output += text + "\n";
                }
            });

            // Capture Python error output
            runtime.setStderr({
                batched: (text) => {
                    errors += text + "\n";
                }
            });

            // Execute Python program
            await runtime.runPythonAsync(code);

            pythonOutput.textContent =
                output || "Program executed successfully. No output.";

            if (errors) {
                pythonOutput.textContent += "\nErrors:\n" + errors;
            }

            status.textContent = "Execution completed.";
            status.style.color = "#16a34a";

        } catch (error) {

            pythonOutput.textContent =
                errors + (errors ? "\n" : "") + error.message;

            status.textContent = "Execution failed.";
            status.style.color = "#dc2626";

        } finally {

            runBtn.disabled = false;
            runBtn.textContent = "Run Code";
        }
    }

    // Run Button
    if (runBtn) {
        runBtn.addEventListener("click", runPython);
    }

    // Keyboard Shortcuts
    if (codeEditor) {

        codeEditor.addEventListener("keydown", function (event) {

            // Tab inserts four spaces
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

            // Ctrl + Enter runs Python code
            if (event.ctrlKey && event.key === "Enter") {

                event.preventDefault();
                runPython();
            }
        });
    }

    // Active Sidebar Link
    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll(".sidebar a").forEach(function (link) {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

});