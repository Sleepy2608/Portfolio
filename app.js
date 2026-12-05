(function () {
    "use strict";

    var THEME_KEY = "huytam-portfolio-theme";
    var LANG_KEY = "huytam-portfolio-lang";
    var root = document.documentElement;
    var currentLang = "en";
    var themeToggle = document.getElementById("theme-toggle");
    var langButtons = document.querySelectorAll(".lang-btn");

    var TRANSLATIONS = {
        en: {
            "nav.work": "Work",
            "nav.stack": "Stack",
            "nav.credentials": "Credentials",
            "nav.contact": "Contact",
            "header.downloadCv": "Download CV",
            "header.printCv": "Print CV",
            "hero.eyebrow": "Software Engineer Intern & Game Developer Intern",
            "hero.summary": "Third-year IT student at UTH building fullstack web platforms, AI/RAG tools, networked desktop apps, and strategy games with C++, JavaScript, Java, and Python.",
            "hero.ctaWork": "View Work",
            "hero.metaEduLabel": "Education",
            "hero.metaEduValue": "UTH - B.IT (2024 - Present)",
            "hero.metaLangLabel": "Languages",
            "hero.metaCompLabel": "Competitive",
            "work.title": "Selected Engineering Work",
            "work.filterAll": "All",
            "work.filterFullstack": "Fullstack & AI",
            "work.filterSystems": "Desktop & Mobile",
            "work.filterAlgorithms": "Games & Algorithms",
            "common.roleLabel": "Role:",
            "common.sourceRepo": "Source Repository",
            "common.liveDemo": "Live Demo",
            "common.playDemo": "Play Demo",
            "p1.desc": "Full-stack POS and accounting platform aligned with Circular 88/2021/TT-BTC, featuring VietQR cashless checkout and a FastAPI AI assistant microservice.",
            "p1.role": "Spring Boot 3.3 REST APIs, Next.js frontend workflows, and VietQR / AI integration.",
            "p2.desc": "Document processing pipeline for digital and scanned PDFs with OCR extraction, multilingual Vietnamese translation, summarization, and a RAG Q&A chatbot.",
            "p3.desc": "Browser-based turn-based strategy game inspired by Splendor, built with modular OOP game loops, resource-token validation, and engine-building mechanics.",
            "p4.desc": "Collaborative software system for managing book catalogs, member records, borrowing workflows, and return tracking.",
            "p5.desc": "Offline-capable Android task manager featuring Streak & Rewards gamification, SQLite persistence, and 50 black-box test scenarios.",
            "p5.role": "Task Detail screen, Recurring Tasks, JSON Import & Validation, Streak & 21 Badges, 208 unit tests.",
            "p6.desc": "Client-Server desktop messaging system using multi-threaded Java TCP Sockets and non-blocking toast alerts (up to 3 concurrent).",
            "p6.role": "JavaFX client UI (LoginView, ChatView, Main), dark theme, avatar upload, and unread badges.",
            "stack.title": "Skills & Tooling",
            "stack.leetcode": "LeetCode Profile (SleepyTam)",
            "stack.g1": "Languages",
            "stack.g2": "Web, App & AI",
            "stack.g3": "Game & Databases",
            "stack.g4": "Tools & Platforms",
            "cred.title": "Languages & Core Qualities",
            "cred.jpTitle": "Japanese Proficiency",
            "cred.jpDesc": "Foundational reading, listening, and technical vocabulary.",
            "cred.radarTitle": "Capability Profile",
            "contact.title": "Direct Channels",
            "contact.copy": "Open to software engineering internships, collaborative student projects, and technical discussions.",
            "contact.copyBtn": "Copy Email Address",
            "contact.copied": "Copied: ",
            "contact.phoneLabel": "Phone"
        },
        vi: {
            "nav.work": "Dự án",
            "nav.stack": "Kỹ năng",
            "nav.credentials": "Chứng chỉ",
            "nav.contact": "Liên hệ",
            "header.downloadCv": "Tải CV",
            "header.printCv": "In CV",
            "hero.eyebrow": "Thực tập sinh Software Engineer & Game Developer",
            "hero.summary": "Sinh viên năm 3 ngành CNTT tại UTH, xây dựng nền tảng web fullstack, công cụ AI/RAG, ứng dụng desktop kết nối mạng và game chiến thuật với C++, JavaScript, Java và Python.",
            "hero.ctaWork": "Xem dự án",
            "hero.metaEduLabel": "Học vấn",
            "hero.metaEduValue": "ĐH GTVT TP.HCM - CNTT (2024 - Hiện tại)",
            "hero.metaLangLabel": "Ngoại ngữ",
            "hero.metaCompLabel": "Thuật toán",
            "work.title": "Dự án tiêu biểu",
            "work.filterAll": "Tất cả",
            "work.filterFullstack": "Fullstack & AI",
            "work.filterSystems": "Desktop & Mobile",
            "work.filterAlgorithms": "Game & Thuật toán",
            "common.roleLabel": "Vai trò:",
            "common.sourceRepo": "Mã nguồn",
            "common.liveDemo": "Dùng thử",
            "common.playDemo": "Chơi thử",
            "p1.desc": "Nền tảng POS và kế toán chuẩn Thông tư 88/2021/TT-BTC cho hộ kinh doanh, tích hợp thanh toán VietQR và trợ lý AI chạy trên FastAPI.",
            "p1.role": "Phát triển REST API Spring Boot 3.3, luồng giao diện Next.js và tích hợp VietQR / AI.",
            "p2.desc": "Hệ thống xử lý PDF số và scan với OCR, dịch đa ngôn ngữ sang tiếng Việt, tóm tắt tài liệu và chatbot hỏi đáp RAG.",
            "p3.desc": "Game chiến thuật theo lượt trên trình duyệt lấy cảm hứng từ Splendor, thiết kế theo OOP với cơ chế kiểm tra tài nguyên và tích lũy điểm.",
            "p4.desc": "Hệ thống quản lý thư viện làm việc nhóm hỗ trợ danh mục sách, hồ sơ thành viên, quy trình mượn trả và theo dõi trạng thái.",
            "p5.desc": "Ứng dụng Android quản lý công việc offline với cơ chế Streak & Rewards, lưu trữ SQLite và 50 kịch bản kiểm thử hộp đen.",
            "p5.role": "Màn hình Task Detail, tác vụ lặp lại, Import & Validate JSON, Streak & 21 huy hiệu, 208 unit test.",
            "p6.desc": "Ứng dụng nhắn tin Client-Server đa luồng qua Java TCP Socket kèm thông báo toast bất đồng bộ (tối đa 3 thông báo cùng lúc).",
            "p6.role": "Giao diện JavaFX (LoginView, ChatView, Main), Dark Theme, đổi avatar và badge tin chưa đọc.",
            "stack.title": "Kỹ năng & Công cụ",
            "stack.leetcode": "Hồ sơ LeetCode (SleepyTam)",
            "stack.g1": "Ngôn ngữ",
            "stack.g2": "Web, App & AI",
            "stack.g3": "Game & Cơ sở dữ liệu",
            "stack.g4": "Công cụ & Nền tảng",
            "cred.title": "Ngoại ngữ & Năng lực",
            "cred.jpTitle": "Năng lực tiếng Nhật",
            "cred.jpDesc": "Đọc hiểu, nghe và từ vựng kỹ thuật cơ bản.",
            "cred.radarTitle": "Hồ sơ năng lực",
            "contact.title": "Kênh liên hệ",
            "contact.copy": "Sẵn sàng cho cơ hội thực tập Software Engineer, dự án hợp tác và trao đổi kỹ thuật.",
            "contact.copyBtn": "Sao chép Email",
            "contact.copied": "Đã sao chép: ",
            "contact.phoneLabel": "Điện thoại"
        }
    };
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
                var prefix = (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang]["contact.copied"]) || "Copied: ";
                navigator.clipboard.writeText(email).then(
                    function () {
                        copyStatus.textContent = prefix + email;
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

    function updateNavIndicator() {
        var indicator = document.getElementById("nav-indicator");
        var activeLink = document.querySelector(".site-nav a.is-active");
        if (!indicator) {
            return;
        }
        if (!activeLink) {
            indicator.style.opacity = "0";
            return;
        }
        indicator.style.width = activeLink.offsetWidth + "px";
        indicator.style.transform = "translate3d(" + activeLink.offsetLeft + "px, 0, 0)";
        indicator.style.opacity = "1";
    }

    function initScrollSpy() {
        var sections = document.querySelectorAll("main section[id]");
        var hero = document.querySelector(".hero-section");
        var footer = document.querySelector(".site-footer");
        var navLinks = document.querySelectorAll('.site-nav a[href^="#"], .mobile-nav a[href^="#"]');
        if (!sections.length || !navLinks.length) {
            return;
        }

        function setActive(id) {
            navLinks.forEach(function (link) {
                var match = Boolean(id) && link.getAttribute("href") === "#" + id;
                link.classList.toggle("is-active", match);
            });
            updateNavIndicator();
        }

        navLinks.forEach(function (link) {
            link.addEventListener("click", function () {
                var href = link.getAttribute("href") || "";
                if (href.charAt(0) === "#") {
                    setActive(href.slice(1));
                }
            });
        });

        if (!("IntersectionObserver" in window)) {
            return;
        }

        var footerVisible = false;
        var observer = new IntersectionObserver(
            function (entries) {
                if (footerVisible) {
                    return;
                }
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        setActive(entry.target.id);
                    }
                });
            },
            { rootMargin: "-25% 0px -55% 0px", threshold: 0 }
        );

        sections.forEach(function (section) {
            observer.observe(section);
        });

        if (footer) {
            var footerObserver = new IntersectionObserver(
                function (entries) {
                    entries.forEach(function (entry) {
                        footerVisible = entry.isIntersecting;
                        if (footerVisible) {
                            setActive("contact");
                        }
                    });
                },
                { threshold: 0.1 }
            );
            footerObserver.observe(footer);
        }

        if (hero) {
            var heroObserver = new IntersectionObserver(
                function (entries) {
                    entries.forEach(function (entry) {
                        if (entry.isIntersecting) {
                            setActive(null);
                        }
                    });
                },
                { threshold: 0.65 }
            );
            heroObserver.observe(hero);
        }

        if ("ResizeObserver" in window) {
            var nav = document.querySelector(".site-nav");
            if (nav) {
                new ResizeObserver(updateNavIndicator).observe(nav);
            }
        }
    }

    function applyLang(lang) {
        currentLang = lang === "vi" ? "vi" : "en";
        var dict = TRANSLATIONS[currentLang];
        root.setAttribute("lang", currentLang);

        document.querySelectorAll("[data-i18n]").forEach(function (el) {
            var key = el.getAttribute("data-i18n");
            if (dict[key]) {
                el.textContent = dict[key];
            }
        });

        document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
            var key = el.getAttribute("data-i18n-title");
            if (dict[key]) {
                el.setAttribute("title", dict[key]);
                el.setAttribute("aria-label", dict[key]);
            }
        });

        langButtons.forEach(function (btn) {
            var active = btn.getAttribute("data-lang") === currentLang;
            btn.classList.toggle("is-active", active);
            btn.setAttribute("aria-pressed", String(active));
        });

        try {
            localStorage.setItem(LANG_KEY, currentLang);
        } catch (err) {
            // Ignore storage errors in restricted contexts
        }

        updateNavIndicator();
    }

    function initLang() {
        var saved = "en";
        try {
            var stored = localStorage.getItem(LANG_KEY);
            if (stored === "vi" || stored === "en") {
                saved = stored;
            }
        } catch (err) {
            saved = "en";
        }
        applyLang(saved);

        langButtons.forEach(function (btn) {
            btn.addEventListener("click", function () {
                applyLang(btn.getAttribute("data-lang") || "en");
            });
        });
    }

    initTheme();
    initLang();
    initScrollReveal();
    initRadarTooltip();
    initBackToTop();
    initScrollSpy();
})();
