document.addEventListener('DOMContentLoaded', () => {
  initCatalogDrawers();
  initScrollReveal();
  initGalleryClock();
});

/**
 * 1. Expandable Exhibition Plates in Selected Works
 * Clicking a project row opens its visual plate and description while
 * smoothly closing other open rows to preserve white space.
 */
function initCatalogDrawers() {
  const triggers = document.querySelectorAll('.catalog-trigger');

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      const drawer = trigger.nextElementSibling;

      // Close all open drawers first
      triggers.forEach((otherTrigger) => {
        otherTrigger.setAttribute('aria-expanded', 'false');
        otherTrigger.nextElementSibling.hidden = true;
      });

      // Toggle the clicked drawer
      if (!isExpanded) {
        trigger.setAttribute('aria-expanded', 'true');
        drawer.hidden = false;
      }
    });
  });
}

/**
 * 2. Subtle Gallery Entrance Reveal
 * Uses IntersectionObserver to gently fade sections in as the visitor scrolls.
 */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.hero-centerpiece, .gallery-section, .site-footer'
  );

  targets.forEach((el) => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  targets.forEach((el) => observer.observe(el));
}

/**
 * 3. Live Archival Timestamp in Hero Header
 */
function initGalleryClock() {
  const clockEl = document.getElementById('local-time');
  if (!clockEl) return;

  const updateTime = () => {
    const now = new Date();
    clockEl.textContent = now.toTimeString().split(' ')[0];
  };

  updateTime();
  setInterval(updateTime, 1000);
}