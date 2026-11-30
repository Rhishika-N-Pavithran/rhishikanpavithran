/* ==========================================================================
   1. THEME TOGGLE (Circular View Transition + localStorage + OS preference)
   ========================================================================== */
const themeToggle = document.getElementById("themeToggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", theme);

    if (themeToggle) {
        themeToggle.setAttribute("aria-pressed", String(isDark));
        const nextLabel = isDark ? "Switch to light theme" : "Switch to dark theme";
        themeToggle.setAttribute("aria-label", nextLabel);
        themeToggle.setAttribute("title", nextLabel);
    }

    if (themeMeta) {
        themeMeta.setAttribute("content", isDark ? "#0c0f17" : "#f8f7f4");
    }

    try {
        localStorage.setItem("portfolio-theme", theme);
    } catch (e) {
        // Ignore storage errors in restricted browsing modes
    }
}

if (themeToggle) {
    const currentInitial = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    applyTheme(currentInitial);

    themeToggle.addEventListener("click", () => {
        const nextTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        // Animate theme change with a circular reveal from the button when supported
        if (document.startViewTransition && !prefersReduced) {
            const rect = themeToggle.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            const endRadius = Math.hypot(
                Math.max(x, window.innerWidth - x),
                Math.max(y, window.innerHeight - y)
            );

            const transition = document.startViewTransition(() => applyTheme(nextTheme));
            transition.ready.then(() => {
                document.documentElement.animate(
                    {
                        clipPath: [
                            `circle(0px at ${x}px ${y}px)`,
                            `circle(${endRadius}px at ${x}px ${y}px)`
                        ]
                    },
                    {
                        duration: 460,
                        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                        pseudoElement: "::view-transition-new(root)"
                    }
                );
            }).catch(() => {});
        } else {
            applyTheme(nextTheme);
        }
    });
}

/* ==========================================================================
   2. MOBILE NAVIGATION + ACTIVE HASH LINK SYNC + SCROLL PROGRESS
   ========================================================================== */
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
const scrollProgress = document.querySelector(".scroll-progress");

function closeMobileMenu() {
    if (!menuBtn || !navMenu) return;
    navMenu.classList.remove("active");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open navigation menu");
}

if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("active");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
        menuBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 820) closeMobileMenu();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMobileMenu();
    });
}

const navLinks = Array.from(document.querySelectorAll('#navMenu a[href^="#"]'));
const sections = Array.from(document.querySelectorAll("main section[id]"));

function setActiveNavLink(id) {
    navLinks.forEach((link) => {
        link.classList.toggle("active-link", link.getAttribute("href") === `#${id}`);
    });
}

if (window.location.hash) {
    setActiveNavLink(window.location.hash.slice(1));
} else {
    setActiveNavLink("home");
}

window.addEventListener("hashchange", () => {
    if (window.location.hash) {
        setActiveNavLink(window.location.hash.slice(1));
    }
});

if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveNavLink(entry.target.getAttribute("id"));
                }
            });
        },
        { rootMargin: "-38% 0px -52% 0px" }
    );
    sections.forEach((section) => sectionObserver.observe(section));
}

window.addEventListener(
    "scroll",
    () => {
        if (!scrollProgress) return;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const percent = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
        scrollProgress.style.width = `${percent}%`;
    },
    { passive: true }
);

/* ==========================================================================
   3. ONE-CLICK COPY EMAIL & SUBTLE CURSOR AURA
   ========================================================================== */
document.querySelectorAll(".copy-email-btn").forEach((button) => {
    const labelEl = button.querySelector(".copy-label");
    const defaultLabel = labelEl ? labelEl.textContent : "Copy Email";
    let resetTimer;

    button.addEventListener("click", async () => {
        const email = button.getAttribute("data-email") || "rhishikanpavithran@gmail.com";
        let copied = false;

        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(email);
                copied = true;
            }
        } catch (e) {
            copied = false;
        }

        if (!copied) {
            const tempInput = document.createElement("input");
            tempInput.value = email;
            tempInput.setAttribute("readonly", "");
            tempInput.style.position = "absolute";
            tempInput.style.left = "-9999px";
            document.body.appendChild(tempInput);
            tempInput.select();
            try {
                copied = document.execCommand("copy");
            } catch (e) {
                copied = false;
            }
            document.body.removeChild(tempInput);
        }

        if (labelEl) labelEl.textContent = copied ? "Copied!" : email;
        button.classList.add("copied");

        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
            if (labelEl) labelEl.textContent = defaultLabel;
            button.classList.remove("copied");
        }, 2200);
    });
});

const cursorAura = document.querySelector(".cursor-aura");
if (cursorAura && window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener(
        "mousemove",
        (event) => {
            cursorAura.style.opacity = "1";
            cursorAura.style.left = `${event.clientX}px`;
            cursorAura.style.top = `${event.clientY}px`;
        },
        { passive: true }
    );
    document.addEventListener("mouseleave", () => {
        cursorAura.style.opacity = "0";
    });
}

/* ==========================================================================
   4. SKILLS DUAL VIEW: LIST <-> INTERACTIVE CONSTELLATION MAP
   Add or edit skills in SKILLS_MAP_DATA below; both desktop graph edges
   and the mobile constellation cluster view render directly from this array.
   ========================================================================== */
const SKILLS_MAP_DATA = [
    {
        id: "languages",
        label: "Languages",
        hub: { x: 24, y: 24 },
        note: "Core programming and query languages used across backend services and UI layers.",
        skills: [
            { name: "Java", x: 10, y: 12, note: "Primary backend language powering Jewellery ERP business logic and Core Java modules." },
            { name: "SQL", x: 32, y: 10, note: "Relational querying, reporting, and transactional integrity across MySQL databases." },
            { name: "JavaScript", x: 11, y: 31, note: "Client-side interactivity for full-stack applications and web UIs." },
            { name: "HTML", x: 20, y: 40, note: "Semantic document structure for responsive web interfaces." },
            { name: "CSS", x: 35, y: 36, note: "Responsive layout architecture, theming, and UI styling." }
        ]
    },
    {
        id: "frameworks",
        label: "Frameworks",
        hub: { x: 75, y: 23 },
        note: "Enterprise Java frameworks for RESTful APIs, persistence, and modular backend services.",
        skills: [
            { name: "Spring Boot", x: 66, y: 10, note: "Production Jewellery ERP modules covering stock, purchases, sales, and investment schemes." },
            { name: "Spring MVC", x: 86, y: 12, note: "Structured controller routing and layered MVC web architecture." },
            { name: "JPA", x: 88, y: 30, note: "Entity modeling and repository abstractions for transactional data workflows." },
            { name: "Hibernate", x: 68, y: 37, note: "ORM mapping and relational persistence across billing, inventory, and finance." }
        ]
    },
    {
        id: "databases",
        label: "Databases",
        hub: { x: 18, y: 63 },
        note: "Relational schema architecture and live operational data retrieval.",
        skills: [
            { name: "MySQL", x: 8, y: 54, note: "Production relational database for Jewellery ERP and Resort Booking System." },
            { name: "Relational Database Design", x: 14, y: 76, note: "Normalized tables, foreign keys, and transactional schema design." }
        ]
    },
    {
        id: "tools",
        label: "Dev Tools",
        hub: { x: 81, y: 63 },
        note: "Daily engineering workflow for builds, API testing, version control, and IDEs.",
        skills: [
            { name: "Git", x: 91, y: 49, note: "Branching, commits, and collaborative source version control." },
            { name: "GitHub", x: 91, y: 61, note: "Repository hosting and code collaboration." },
            { name: "Postman", x: 90, y: 74, note: "Testing REST endpoints, payloads, and backend API responses." },
            { name: "Maven", x: 73, y: 75, note: "Java dependency management and project builds." },
            { name: "Spring Tools Suite", x: 65, y: 54, note: "Primary IDE for Spring Boot & Java backend development." },
            { name: "VS Code", x: 77, y: 86, note: "Lightweight editor for frontend, scripts, and documentation." }
        ]
    },
    {
        id: "concepts",
        label: "Concepts",
        hub: { x: 37, y: 82 },
        note: "Architectural principles guiding maintainable, scalable backend software.",
        skills: [
            { name: "OOP", x: 25, y: 89, note: "Object-oriented design for clean, reusable domain modules." },
            { name: "REST API Design", x: 38, y: 92, note: "Structured endpoints connecting Java services with client interfaces." },
            { name: "MVC Architecture", x: 50, y: 86, note: "Clear separation of controllers, business services, and persistence." },
            { name: "Full Stack Development", x: 48, y: 71, note: "End-to-end delivery from relational database to responsive UI." }
        ]
    },
    {
        id: "professional",
        label: "Professional",
        hub: { x: 61, y: 78 },
        note: "Team collaboration and delivery habits demonstrated on live core engineering teams.",
        skills: [
            { name: "Collaboration", x: 57, y: 63, note: "Working closely with lead developers on architecture and code quality." },
            { name: "Problem Solving", x: 64, y: 90, note: "Diagnosing production bugs and translating business rules into code." },
            { name: "Adaptability", x: 52, y: 42, note: "Contributing across ERP, fintech, and Android internship stacks." },
            { name: "Time Management", x: 42, y: 60, note: "Balancing production engineering with ongoing MCA studies." }
        ]
    }
];

const tabList = document.getElementById("tabList");
const tabMap = document.getElementById("tabMap");
const skillsListView = document.getElementById("skillsListView");
const skillsMapView = document.getElementById("skillsMapView");
const mapSvg = document.getElementById("skillsMapSvg");
const mapNodesContainer = document.getElementById("skillsMapNodes");
const inspectorBadge = document.querySelector(".inspector-badge");
const inspectorTitle = document.querySelector(".inspector-title");
const inspectorDesc = document.querySelector(".inspector-desc");
const mapFilterButtons = Array.from(document.querySelectorAll(".map-filter"));

let activeCategoryFilter = "all";
let activeNodeId = null;

function setSkillsView(mode) {
    const showMap = mode === "map";
    if (tabList && tabMap && skillsListView && skillsMapView) {
        tabList.classList.toggle("active", !showMap);
        tabList.setAttribute("aria-selected", String(!showMap));
        tabMap.classList.toggle("active", showMap);
        tabMap.setAttribute("aria-selected", String(showMap));

        skillsListView.hidden = showMap;
        skillsMapView.hidden = !showMap;
        skillsListView.classList.toggle("active", !showMap);
        skillsMapView.classList.toggle("active", showMap);

        if (showMap) {
            renderSkillsMap();
        }
    }
}

if (tabList && tabMap) {
    tabList.addEventListener("click", () => setSkillsView("list"));
    tabMap.addEventListener("click", () => setSkillsView("map"));

    // Keyboard Left/Right arrow support for ARIA tablist
    [tabList, tabMap].forEach((tab) => {
        tab.addEventListener("keydown", (event) => {
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                const next = tab === tabList ? tabMap : tabList;
                next.focus();
                setSkillsView(next === tabMap ? "map" : "list");
            }
        });
    });
}

function updateInspector(badge, title, desc) {
    if (inspectorBadge) inspectorBadge.textContent = badge;
    if (inspectorTitle) inspectorTitle.textContent = title;
    if (inspectorDesc) inspectorDesc.textContent = desc;
}

function applyMapHighlight(targetId, categoryId) {
    if (!mapNodesContainer) return;
    const allNodes = mapNodesContainer.querySelectorAll(".map-node");
    const allEdges = mapSvg ? mapSvg.querySelectorAll(".map-edge") : [];

    if (!targetId && activeCategoryFilter === "all") {
        allNodes.forEach((node) => node.classList.remove("is-active", "is-highlighted", "is-dimmed"));
        allEdges.forEach((edge) => edge.classList.remove("is-highlighted", "is-dimmed"));
        return;
    }

    const filterCat = targetId ? categoryId : activeCategoryFilter;

    allNodes.forEach((node) => {
        const nodeId = node.dataset.nodeId;
        const nodeCat = node.dataset.category;
        const isCore = nodeId === "core";
        const isExact = nodeId === targetId;
        const inCluster = filterCat !== "all" && nodeCat === filterCat;

        node.classList.toggle("is-active", isExact);
        node.classList.toggle("is-highlighted", !isExact && (inCluster || (isCore && filterCat !== "all")));
        node.classList.toggle("is-dimmed", !isExact && !inCluster && !isCore);
    });

    allEdges.forEach((edge) => {
        const edgeCat = edge.dataset.category;
        const edgeSkill = edge.dataset.skill;
        const matches = targetId
            ? (targetId === "core" && edge.dataset.type === "core-hub") ||
              (targetId === `hub-${categoryId}` && edgeCat === categoryId) ||
              edgeSkill === targetId
            : edgeCat === filterCat;

        edge.classList.toggle("is-highlighted", matches);
        edge.classList.toggle("is-dimmed", !matches);
    });
}

function createMapNodeButton({ id, text, category, badge, title, desc, variant }) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `map-node ${variant ? `map-node-${variant}` : ""}`.trim();
    btn.textContent = text;
    btn.dataset.nodeId = id;
    btn.dataset.category = category;

    const activate = () => {
        activeNodeId = id;
        updateInspector(badge, title, desc);
        applyMapHighlight(id, category);
    };

    const clearHover = () => {
        if (activeNodeId === id) {
            activeNodeId = null;
            applyMapHighlight(null, activeCategoryFilter);
        }
    };

    btn.addEventListener("mouseenter", activate);
    btn.addEventListener("focus", activate);
    btn.addEventListener("mouseleave", clearHover);
    btn.addEventListener("click", activate);

    return btn;
}

function renderSkillsMap() {
    if (!mapSvg || !mapNodesContainer) return;

    const isMobileLayout = window.innerWidth <= 820;
    mapSvg.innerHTML = "";
    mapNodesContainer.innerHTML = "";

    const coreX = 50;
    const coreY = 50;

    if (isMobileLayout) {
        // Mobile graceful constellation fallback: vertical spine of category clusters
        const coreBtn = createMapNodeButton({
            id: "core",
            text: "Java Backend Core",
            category: "all",
            badge: "ARCHITECTURE MAP",
            title: "Java Backend Core",
            desc: "Tap any cluster or skill node below to see where it is applied.",
            variant: "core"
        });
        mapNodesContainer.appendChild(coreBtn);

        SKILLS_MAP_DATA.forEach((group) => {
            if (activeCategoryFilter !== "all" && activeCategoryFilter !== group.id) return;

            const cluster = document.createElement("div");
            cluster.className = "map-mobile-cluster";

            const hubBtn = createMapNodeButton({
                id: `hub-${group.id}`,
                text: group.label,
                category: group.id,
                badge: "DOMAIN",
                title: group.label,
                desc: group.note,
                variant: "hub"
            });
            cluster.appendChild(hubBtn);

            const skillRow = document.createElement("div");
            skillRow.className = "map-mobile-cluster-nodes";
            group.skills.forEach((skill, idx) => {
                const skillBtn = createMapNodeButton({
                    id: `${group.id}-${idx}`,
                    text: skill.name,
                    category: group.id,
                    badge: group.label.toUpperCase(),
                    title: skill.name,
                    desc: skill.note,
                    variant: "skill"
                });
                skillRow.appendChild(skillBtn);
            });
            cluster.appendChild(skillRow);
            mapNodesContainer.appendChild(cluster);
        });
        return;
    }

    // Desktop/Tablet spatial constellation graph with SVG curved Bezier edges
    const svgNS = "http://www.w3.org/2000/svg";

    const addCurveEdge = (x1Pct, y1Pct, x2Pct, y2Pct, attrs) => {
        const x1 = x1Pct * 10;
        const y1 = y1Pct * 5.8;
        const x2 = x2Pct * 10;
        const y2 = y2Pct * 5.8;
        const cx = (x1 + x2) / 2;
        const cy = (y1 + y2) / 2 - 18;

        const path = document.createElementNS(svgNS, "path");
        path.setAttribute("d", `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`);
        path.setAttribute("class", "map-edge");
        Object.entries(attrs).forEach(([k, v]) => {
            path.dataset[k] = v;
        });
        mapSvg.appendChild(path);
    };

    const coreBtn = createMapNodeButton({
        id: "core",
        text: "Java Backend Core",
        category: "all",
        badge: "ARCHITECTURE MAP",
        title: "Java Backend Core",
        desc: "Hover or tap any skill node to explore connections across Jewellery ERP, fintech, and full-stack systems.",
        variant: "core"
    });
    coreBtn.style.left = `${coreX}%`;
    coreBtn.style.top = `${coreY}%`;
    mapNodesContainer.appendChild(coreBtn);

    SKILLS_MAP_DATA.forEach((group) => {
        addCurveEdge(coreX, coreY, group.hub.x, group.hub.y, {
            category: group.id,
            type: "core-hub"
        });

        const hubBtn = createMapNodeButton({
            id: `hub-${group.id}`,
            text: group.label,
            category: group.id,
            badge: "DOMAIN",
            title: group.label,
            desc: group.note,
            variant: "hub"
        });
        hubBtn.style.left = `${group.hub.x}%`;
        hubBtn.style.top = `${group.hub.y}%`;
        mapNodesContainer.appendChild(hubBtn);

        group.skills.forEach((skill, idx) => {
            const skillId = `${group.id}-${idx}`;
            addCurveEdge(group.hub.x, group.hub.y, skill.x, skill.y, {
                category: group.id,
                skill: skillId,
                type: "hub-skill"
            });

            const skillBtn = createMapNodeButton({
                id: skillId,
                text: skill.name,
                category: group.id,
                badge: group.label.toUpperCase(),
                title: skill.name,
                desc: skill.note,
                variant: "skill"
            });
            skillBtn.style.left = `${skill.x}%`;
            skillBtn.style.top = `${skill.y}%`;
            mapNodesContainer.appendChild(skillBtn);
        });
    });

    applyMapHighlight(activeNodeId, activeCategoryFilter);
}

mapFilterButtons.forEach((filterBtn) => {
    filterBtn.addEventListener("click", () => {
        activeCategoryFilter = filterBtn.dataset.category || "all";
        activeNodeId = null;

        mapFilterButtons.forEach((btn) => {
            btn.classList.toggle("active", btn === filterBtn);
        });

        if (activeCategoryFilter === "all") {
            updateInspector(
                "ARCHITECTURE MAP",
                "Java Backend Core",
                "Select or hover any skill node to explore how technologies connect across ERP and fintech engineering."
            );
        } else {
            const group = SKILLS_MAP_DATA.find((g) => g.id === activeCategoryFilter);
            if (group) {
                updateInspector("DOMAIN", group.label, group.note);
            }
        }

        if (window.innerWidth <= 820) {
            renderSkillsMap();
        } else {
            applyMapHighlight(null, activeCategoryFilter);
        }
    });
});

let resizeDebounce;
window.addEventListener("resize", () => {
    if (!skillsMapView || skillsMapView.hidden) return;
    clearTimeout(resizeDebounce);
    resizeDebounce = setTimeout(renderSkillsMap, 150);
});

/* ==========================================================================
   5. PROGRESSIVE SCROLL REVEAL & COPYRIGHT YEAR
   ========================================================================== */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReducedMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("reveal-ready");
    const revealTargets = document.querySelectorAll(
        ".project-card, .timeline-item, .about-highlight, .specialization-card, .skill-group, .stepper-card, .certification-card"
    );

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in-view");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
    );

    revealTargets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        el.classList.add("reveal");
        if (rect.top < window.innerHeight + 40) {
            el.classList.add("in-view");
        } else {
            revealObserver.observe(el);
        }
    });
}

const yearElement = document.getElementById("year");
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
