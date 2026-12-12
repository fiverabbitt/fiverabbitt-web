
document.addEventListener("DOMContentLoaded", () => {
  const config = window.SITE_CONFIG || {};

  document.querySelectorAll("[data-link]").forEach(el => {
    const key = el.dataset.link;

    if (config[key]) {
      el.href = config[key];
    } else {
      el.remove();
    }
  });

  document.querySelectorAll("[data-text='email']").forEach(el => {
    el.remove();
  });

  document.querySelectorAll("a[href='#']").forEach(a => {
    if (!a.dataset.link) {
      a.addEventListener("click", e => e.preventDefault());
    }
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });

    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    }));
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal, .section, .community-card, .service-card").forEach(el => {
    el.classList.add("will-reveal");
    observer.observe(el);
  });
});
