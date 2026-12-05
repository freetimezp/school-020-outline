/* =========================================
   FOCUS LAB — MAIN.JS
   Lesson 020
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    /* =====================================
       01. ELEMENTS
    ===================================== */

    const playgroundElement = document.querySelector("#playgroundElement");

    const outlineStyle = document.querySelector("#outlineStyle");
    const outlineWidth = document.querySelector("#outlineWidth");
    const outlineOffset = document.querySelector("#outlineOffset");
    const outlineColor = document.querySelector("#outlineColor");
    const outlineRadius = document.querySelector("#outlineRadius");

    const outlineWidthValue = document.querySelector("#outlineWidthValue");
    const outlineOffsetValue = document.querySelector("#outlineOffsetValue");
    const outlineColorValue = document.querySelector("#outlineColorValue");
    const outlineRadiusValue = document.querySelector("#outlineRadiusValue");

    const generatedCSS = document.querySelector("#generatedCSS");

    const resetButton = document.querySelector("#resetPlayground");
    const copyButton = document.querySelector("#copyGeneratedCSS");

    const offsetObject = document.querySelector("#offsetObject");

    /* =====================================
       02. DEFAULT SETTINGS
    ===================================== */

    const defaults = {
        style: "solid",
        width: 3,
        offset: 6,
        color: "#c4f45c",
        radius: 12,
    };

    /* =====================================
       03. CURRENT SETTINGS
    ===================================== */

    let settings = { ...defaults };

    /* =====================================
       04. FORMAT HELPERS
    ===================================== */

    const formatHex = (color) => color.toUpperCase();

    const formatOffset = (value) => {
        return `${value}px`;
    };

    /* =====================================
       05. UPDATE PLAYGROUND
    ===================================== */

    function updatePlayground() {
        if (!playgroundElement) return;

        const { style, width, offset, color, radius } = settings;

        playgroundElement.style.outlineStyle = style;
        playgroundElement.style.outlineWidth = `${width}px`;
        playgroundElement.style.outlineOffset = `${offset}px`;
        playgroundElement.style.outlineColor = color;
        playgroundElement.style.borderRadius = `${radius}px`;

        updateControlLabels();
        updateGeneratedCSS();
    }

    /* =====================================
       06. UPDATE CONTROL LABELS
    ===================================== */

    function updateControlLabels() {
        if (outlineWidthValue) {
            outlineWidthValue.textContent = `${settings.width}px`;
        }

        if (outlineOffsetValue) {
            outlineOffsetValue.textContent = `${settings.offset}px`;
        }

        if (outlineColorValue) {
            outlineColorValue.textContent = formatHex(settings.color);
        }

        if (outlineRadiusValue) {
            outlineRadiusValue.textContent = `${settings.radius}px`;
        }
    }

    /* =====================================
       07. GENERATE CSS
    ===================================== */

    function updateGeneratedCSS() {
        if (!generatedCSS) return;

        const css = [
            ".element {",
            `    outline: ${settings.width}px ${settings.style} ${settings.color};`,
            `    outline-offset: ${settings.offset}px;`,
            `    border-radius: ${settings.radius}px;`,
            "}",
        ].join("\n");

        generatedCSS.textContent = css;
    }

    /* =====================================
       08. READ CONTROL VALUES
    ===================================== */

    function readControls() {
        settings.style = outlineStyle.value;
        settings.width = Number(outlineWidth.value);
        settings.offset = Number(outlineOffset.value);
        settings.color = outlineColor.value;
        settings.radius = Number(outlineRadius.value);

        updatePlayground();
    }

    /* =====================================
       09. CONTROL EVENTS
    ===================================== */

    outlineStyle?.addEventListener("change", readControls);

    outlineWidth?.addEventListener("input", readControls);

    outlineOffset?.addEventListener("input", readControls);

    outlineColor?.addEventListener("input", readControls);

    outlineRadius?.addEventListener("input", readControls);

    /* =====================================
       10. OFFSET DEMONSTRATION
    ===================================== */

    function animateOffsetDemo() {
        if (!offsetObject) return;

        const offsets = [4, 10, 18, 10];
        let currentIndex = 0;

        const showNextOffset = () => {
            offsetObject.style.outlineOffset = `${offsets[currentIndex]}px`;

            currentIndex = (currentIndex + 1) % offsets.length;
        };

        showNextOffset();

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        );

        if (reducedMotion.matches) {
            offsetObject.style.outlineOffset = "12px";
            return;
        }

        let intervalId = window.setInterval(showNextOffset, 1600);

        reducedMotion.addEventListener("change", (event) => {
            if (event.matches) {
                window.clearInterval(intervalId);
                offsetObject.style.outlineOffset = "12px";
            }
        });
    }

    animateOffsetDemo();

    /* =====================================
       11. RESET PLAYGROUND
    ===================================== */

    function resetPlayground() {
        settings = { ...defaults };

        outlineStyle.value = defaults.style;
        outlineWidth.value = defaults.width;
        outlineOffset.value = defaults.offset;
        outlineColor.value = defaults.color;
        outlineRadius.value = defaults.radius;

        updatePlayground();

        if (copyButton) {
            copyButton.textContent = "COPY CSS";
            copyButton.classList.remove("copied");
        }
    }

    resetButton?.addEventListener("click", resetPlayground);

    /* =====================================
       12. COPY GENERATED CSS
    ===================================== */

    async function copyGeneratedCSS() {
        if (!generatedCSS || !copyButton) return;

        const css = generatedCSS.textContent;

        try {
            await navigator.clipboard.writeText(css);

            copyButton.textContent = "COPIED ✓";
            copyButton.classList.add("copied");
        } catch (error) {
            console.warn("Clipboard API unavailable:", error);

            const textArea = document.createElement("textarea");

            textArea.value = css;
            textArea.setAttribute("readonly", "");
            textArea.style.position = "fixed";
            textArea.style.opacity = "0";

            document.body.appendChild(textArea);

            textArea.select();

            let copied = false;

            try {
                copied = document.execCommand("copy");
            } catch (fallbackError) {
                console.error("Copy fallback failed:", fallbackError);
            }

            textArea.remove();

            copyButton.textContent = copied ? "COPIED ✓" : "SELECT — COPY";

            copyButton.classList.toggle("copied", copied);
        }

        window.setTimeout(() => {
            copyButton.textContent = "COPY CSS";
            copyButton.classList.remove("copied");
        }, 2200);
    }

    copyButton?.addEventListener("click", copyGeneratedCSS);

    /* =====================================
       13. INITIALIZE PLAYGROUND
    ===================================== */

    resetPlayground();

    /* =====================================
       14. ACTIVE SECTION NAVIGATION
    ===================================== */

    const sections = document.querySelectorAll(".lesson-section[id]");

    const navLinks = document.querySelectorAll(".lesson-nav-link");

    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;

                    const activeId = entry.target.id;

                    navLinks.forEach((link) => {
                        const isActive =
                            link.getAttribute("href") === `#${activeId}`;

                        link.classList.toggle("active", isActive);
                    });
                });
            },
            {
                rootMargin: "-25% 0px -60% 0px",
                threshold: 0,
            },
        );

        sections.forEach((section) => {
            sectionObserver.observe(section);
        });
    }

    /* =====================================
       15. FOOTER YEAR
    ===================================== */

    const currentYear = document.querySelector("#currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }
});
