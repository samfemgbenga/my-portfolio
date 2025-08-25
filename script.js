// Include the same JavaScript from script.js here
const projects = [
    {
        title: "QuickEats — Food Delivery Website",
        desc: "A responsive food delivery platform built with HTML, CSS.",
        tags: ["HTML", "CSS", "Netlify"],
        live: "https://quickeat-project.netlify.app/",
        code: "https://github.com/YOUR_GITHUB/quickeat",// replace with your repo link
        thumb: "assets/quickeat-thumb.PNG" // 👈 add a screenshot here
    },
    {
        title: "QuickEats -App Design",
        desc: "A Food App designed in Figma with a clicable prototype design .",
        tags: ["Figma"],
        live: "https://www.figma.com/design/NNKY6QLPXL5FKmMhA7vLOx/Draw-Playground?node-id=2058-89",
        code: "#"
    }
];

// Theme handling
const root = document.documentElement;
const toggleBtn = document.getElementById("theme-toggle");

function setTheme(mode) {
    root.setAttribute("data-theme", mode);
    try {
        localStorage.setItem("theme", mode);
    } catch (e) {
        console.warn('LocalStorage not available');
    }
    toggleBtn.setAttribute("aria-pressed", String(mode === "light"));
    toggleBtn.title = `Theme: ${mode}`;
}

function initTheme() {
    let saved = "auto";
    try {
        saved = localStorage.getItem("theme") || "auto";
    } catch (e) {
        console.warn('LocalStorage not available');
    }
    setTheme(saved);
}

toggleBtn?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") || "auto";
    const next = current === "light" ? "dark" : current === "dark" ? "auto" : "light";
    setTheme(next);
});

// Project rendering
const grid = document.getElementById("project-grid");
const tmpl = document.getElementById("project-card-template");
const filter = document.getElementById("filter");
const search = document.getElementById("search");

function distinctTags(items) {
    return [...new Set(items.flatMap(p => p.tags))].sort();
}

function renderProjects(items) {
    grid.innerHTML = "";
    const frag = document.createDocumentFragment();

    items.forEach((p) => {
        const node = tmpl.content.cloneNode(true);
        const title = node.querySelector(".card__title a");
        const desc = node.querySelector(".card__desc");
        const tags = node.querySelector(".tags");
        const [liveBtn, codeBtn] = node.querySelectorAll(".card__footer a");

        title.textContent = p.title;
        title.href = p.live || "#";
        desc.textContent = p.desc;

        tags.innerHTML = '';
        p.tags.forEach(t => {
            const li = document.createElement("li");
            li.textContent = t;
            tags.appendChild(li);
        });

        liveBtn.href = p.live || "#";
        codeBtn.href = p.code || "#";

        frag.appendChild(node);
    });

    grid.appendChild(frag);
}

function applyFilters() {
    const q = (search.value || "").toLowerCase().trim();
    const tag = filter.value;

    let items = projects.filter(p =>
        (!q || p.title.toLowerCase().includes(q) ||
            p.desc.toLowerCase().includes(q) ||
            p.tags.some(t => t.toLowerCase().includes(q))) &&
        (tag === "all" || p.tags.includes(tag))
    );

    renderProjects(items);
}

function initFilters() {
    const tags = distinctTags(projects);
    tags.forEach(t => {
        const opt = document.createElement("option");
        opt.value = t;
        opt.textContent = t;
        filter.appendChild(opt);
    });

    filter.addEventListener("change", applyFilters);
    search.addEventListener("input", applyFilters);
}

// Contact form handling
const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");

function showError(field, message = "") {
    const error = field.closest(".field").querySelector(".error");
    error.textContent = message;
    field.style.borderColor = message ? "#ff6b6b" : "";
}

function validateField(field) {
    if (field.validity.valueMissing) {
        showError(field, "This field is required.");
        return false;
    }
    if (field.type === "email" && field.validity.typeMismatch) {
        showError(field, "Enter a valid email address.");
        return false;
    }
    if (field.name === "message" && field.value.trim().length < 10) {
        showError(field, "Please write at least 10 characters.");
        return false;
    }
    showError(field, "");
    return true;
}

form?.addEventListener("input", (e) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        validateField(e.target);
    }
});

// Handle form submission
const submitBtn = form?.querySelector('.btn-primary');

if (submitBtn) {
    submitBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        const fields = [...form.querySelectorAll("input, textarea")];
        const ok = fields.every(validateField);

        if (!ok) return;

        const originalText = submitBtn.textContent;
        submitBtn.textContent = "Sending...";
        submitBtn.disabled = true;
        statusEl.textContent = "Sending your message...";

        try {
            await new Promise(r => setTimeout(r, 1500));
            statusEl.textContent = "Thanks! Your message has been sent successfully.";
            statusEl.style.color = "#58a6ff";
            fields.forEach(field => field.value = "");
        } catch (err) {
            statusEl.textContent = "Something went wrong. Please try again.";
            statusEl.style.color = "#ff6b6b";
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            setTimeout(() => {
                statusEl.textContent = "";
                statusEl.style.color = "";
            }, 5000);
        }
    });
}

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initFilters();
    renderProjects(projects);
    document.getElementById("year").textContent = new Date().getFullYear();
});