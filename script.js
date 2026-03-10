const revealElements = document.querySelectorAll(
  ".metric-card, .hero-panel, .story-card, .strength-card, .spotlight-shell, .spotlight-card, .evidence-table, .timeline-item, .project-card, .skill-card, .contact-panel"
);

revealElements.forEach((element, index) => {
  element.setAttribute("data-reveal", "");
  element.style.setProperty("--reveal-delay", `${Math.min(index * 45, 260)}ms`);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
  }
);

revealElements.forEach((element) => observer.observe(element));
