(function () {
    "use strict";

    var THEME_KEY = "huytam-portfolio-theme";
    var root = document.documentElement;
    var themeToggle = document.getElementById("theme-toggle");
    var printBtn = document.getElementById("print-cv-btn");
    var mobileMenuBtn = document.getElementById("mobile-menu-toggle");
    var mobileNav = document.getElementById("mobile-nav");
    var filterButtons = document.querySelectorAll(".filter-btn");
    var projectCards = document.querySelectorAll(".project-card");
    var copyEmailBtn = document.getElementById("copy-email-btn");
    var copyStatus = document.getElementById("copy-status");

    function applyTheme(theme) {
        root.setAttribute("data-theme", theme);
        try {
            localStorage.setItem(THEME_KEY, theme);
        } catch (err) {
            // Ignore storage errors in restricted contexts
        }
    }

    function initTheme() {
        var saved = null;
        try {
            saved = localStorage.getItem(THEME_KEY);
        } catch (err) {
            saved = null;
        }
        if (saved === "dark" || saved === "light") {
            applyTheme(saved);
            return;
        }
        var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
        applyTheme(prefersDark ? "dark" : "light");
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            var current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
            applyTheme(current === "dark" ? "light" : "dark");
        });
    }

    if (printBtn) {
        printBtn.addEventListener("click", function () {
            window.print();
        });
    }

    if (mobileMenuBtn && mobileNav) {
        mobileMenuBtn.addEventListener("click", function () {
            var isExpanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
            mobileMenuBtn.setAttribute("aria-expanded", String(!isExpanded));
            mobileNav.hidden = isExpanded;
        });

        mobileNav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                mobileMenuBtn.setAttribute("aria-expanded", "false");
                mobileNav.hidden = true;
            });
        });
    }

    function filterProjects(category) {
        var visible = [];
        projectCards.forEach(function (card) {
            card.classList.remove("project-featured", "project-span-full");
            var match = category === "all" || card.getAttribute("data-category") === category;
            card.classList.toggle("is-hidden", !match);
            if (match) {
                card.classList.add("is-visible");
                visible.push(card);
            }
        });

        // Prevent an orphan card on the last row when filtered results have an odd count
        if (visible.length % 2 === 1) {
            var lastCard = visible[visible.length - 1];
            if (lastCard.querySelector(".project-media")) {
                lastCard.classList.add("project-featured");
            } else {
                lastCard.classList.add("project-span-full");
            }
        }
    }

    filterButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            filterButtons.forEach(function (other) {
                other.classList.remove("is-active");
            });
            btn.classList.add("is-active");
            filterProjects(btn.getAttribute("data-filter") || "all");
        });
    });

    if (copyEmailBtn && copyStatus) {
        var statusTimer = null;
        copyEmailBtn.addEventListener("click", function () {
            var email = copyEmailBtn.getAttribute("data-email") || "";
            if (!email) {
                return;
            }

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(email).then(
                    function () {
                        copyStatus.textContent = "Copied: " + email;
                    },
                    function () {
                        copyStatus.textContent = "Email: " + email;
                    }
                );
            } else {
                copyStatus.textContent = "Email: " + email;
            }

            if (statusTimer) {
                clearTimeout(statusTimer);
            }
            statusTimer = setTimeout(function () {
                copyStatus.textContent = "";
            }, 3000);
        });
    }

    document.querySelectorAll('a[href="#top"]').forEach(function (anchor) {
        anchor.addEventListener("click", function (event) {
            event.preventDefault();
            var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        });
    });

    function initScrollReveal() {
        var revealItems = document.querySelectorAll(".reveal-item");
        if (!revealItems.length) {
            return;
        }

        var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced || !("IntersectionObserver" in window)) {
            revealItems.forEach(function (el) {
                el.classList.add("is-visible");
            });
            return;
        }

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
        );

        revealItems.forEach(function (el, idx) {
            el.style.transitionDelay = (idx % 4) * 55 + "ms";
            observer.observe(el);
        });
    }

    function initRadarTooltip() {
        var wrap = document.getElementById("radar-wrap");
        var tooltip = document.getElementById("radar-tooltip");
        if (!wrap || !tooltip) {
            return;
        }

        var points = wrap.querySelectorAll(".radar-point");
        var labels = wrap.querySelectorAll(".radar-label");
        var activeAxis = null;

        function clearActive() {
            activeAxis = null;
            points.forEach(function (el) { el.classList.remove("is-active"); });
            labels.forEach(function (el) { el.classList.remove("is-active"); });
            tooltip.classList.remove("is-visible");
            tooltip.setAttribute("aria-hidden", "true");
        }

        function activateAxis(axisId) {
            var point = wrap.querySelector('.radar-point[data-axis="' + axisId + '"]');
            if (!point) {
                return;
            }
            clearActive();
            activeAxis = axisId;

            point.classList.add("is-active");
            var label = wrap.querySelector('.radar-label[data-axis="' + axisId + '"]');
            if (label) { label.classList.add("is-active"); }

            var score = point.getAttribute("data-score") || "";
            var svgX = parseFloat(point.getAttribute("data-x") || "340");
            var svgY = parseFloat(point.getAttribute("data-y") || "260");

            tooltip.textContent = "";
            var scoreSpan = document.createElement("span");
            scoreSpan.className = "radar-tooltip-score";
            scoreSpan.textContent = score;
            tooltip.appendChild(scoreSpan);

            var svg = wrap.querySelector(".radar-svg");
            if (svg) {
                var wrapRect = wrap.getBoundingClientRect();
                var svgRect = svg.getBoundingClientRect();
                var px = (svgRect.left - wrapRect.left) + (svgX / 680) * svgRect.width;
                var py = (svgRect.top - wrapRect.top) + (svgY / 520) * svgRect.height;
                var clampedX = Math.max(40, Math.min(wrapRect.width - 40, px));
                tooltip.style.left = clampedX + "px";
                tooltip.style.top = py + "px";
            }

            tooltip.setAttribute("aria-hidden", "false");
            tooltip.classList.add("is-visible");
        }

        points.forEach(function (point) {
            var axisId = point.getAttribute("data-axis");
            point.addEventListener("pointerenter", function () { activateAxis(axisId); });
            point.addEventListener("focus", function () { activateAxis(axisId); });
            point.addEventListener("click", function () {
                if (activeAxis === axisId) {
                    clearActive();
                } else {
                    activateAxis(axisId);
                }
            });
            point.addEventListener("pointerleave", clearActive);
            point.addEventListener("blur", clearActive);
        });

        labels.forEach(function (label) {
            var axisId = label.getAttribute("data-axis");
            label.addEventListener("pointerenter", function () { activateAxis(axisId); });
            label.addEventListener("click", function () {
                if (activeAxis === axisId) {
                    clearActive();
                } else {
                    activateAxis(axisId);
                }
            });
            label.addEventListener("pointerleave", clearActive);
        });
    }

    function initBackToTop() {
        var btn = document.getElementById("back-to-top");
        var hero = document.querySelector(".hero-section");
        if (!btn) {
            return;
        }
        if (!hero || !("IntersectionObserver" in window)) {
            btn.classList.add("is-visible");
            return;
        }
        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    btn.classList.toggle("is-visible", !entry.isIntersecting);
                });
            },
            { threshold: 0.1 }
        );
        observer.observe(hero);
    }

    function initScrollSpy() {
        var sections = document.querySelectorAll("main section[id]");
        var navLinks = document.querySelectorAll('.site-nav a[href^="#"], .mobile-nav a[href^="#"]');
        if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) {
            return;
        }

        function setActive(id) {
            navLinks.forEach(function (link) {
                var match = link.getAttribute("href") === "#" + id;
                link.classList.toggle("is-active", match);
            });
        }

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        setActive(entry.target.id);
                    }
                });
            },
            { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
        );

        sections.forEach(function (section) {
            observer.observe(section);
        });
    }

    initTheme();
    initScrollReveal();
    initRadarTooltip();
    initBackToTop();
    initScrollSpy();
})();
