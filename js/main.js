document.documentElement.classList.add("js");

const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");

if (toggle && nav) {
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    toggle.querySelector(".sr-only").textContent = open ? "Sluit menu" : "Menu";
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

const revealables = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (revealables.length && !reduceMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );

  revealables.forEach((element) => observer.observe(element));
} else {
  revealables.forEach((element) => element.classList.add("is-visible"));
}

const filterList = document.querySelector(".filters");
const filters = document.querySelectorAll("[data-filter]");
const projects = document.querySelectorAll("[data-category]");

if (filterList && filters.length && projects.length) {
  const applyFilter = (name) => {
    filters.forEach((button) => {
      button.setAttribute("aria-selected", String(button.dataset.filter === name));
    });

    projects.forEach((project) => {
      project.hidden = name !== "alles" && project.dataset.category !== name;
    });
  };

  filters.forEach((button) => {
    button.addEventListener("click", () => applyFilter(button.dataset.filter));
  });

  filterList.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const tabs = [...filters];
    const index = tabs.indexOf(document.activeElement);
    if (index < 0) return;
    event.preventDefault();
    const next =
      event.key === "ArrowRight"
        ? (index + 1) % tabs.length
        : (index - 1 + tabs.length) % tabs.length;
    tabs[next].focus();
    applyFilter(tabs[next].dataset.filter);
  });
}

const form = document.querySelector(".contact-form");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const naam = String(data.get("naam") || "").trim();
    const lines = [
      `Naam: ${naam}`,
      `E-mail: ${String(data.get("email") || "").trim()}`,
      `Telefoon: ${String(data.get("telefoon") || "").trim() || "—"}`,
      `Ik ben: ${String(data.get("rol") || "").trim()}`,
      `Gemeente of site: ${String(data.get("plaats") || "").trim() || "—"}`,
      "",
      String(data.get("bericht") || "").trim(),
    ];

    const status = form.querySelector(".form-status");
    if (status) status.textContent = "Uw e-mailprogramma wordt geopend.";

    const subject = encodeURIComponent(`Kennismaking via floartis.be — ${naam}`);
    const body = encodeURIComponent(lines.join("\n"));
    window.location.href = `mailto:info@floartis.be?subject=${subject}&body=${body}`;
  });
}
