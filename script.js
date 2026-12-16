document.addEventListener('DOMContentLoaded', () => {
  initCatalogDrawers();
  initScrollReveal();
  initGalleryClock();
  initThemeToggle();
});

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

function initThemeToggle() {
  const toggle = document.querySelector('[aria-label="Home"]');
  if (!toggle) return;

  const root = document.documentElement;

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    toggle.textContent = theme === 'dark' ? '☾' : '☀︎';
    try { localStorage.setItem('theme', theme); } catch (e) {}
  };

  toggle.textContent = root.dataset.theme === 'dark' ? '☾' : '☀︎';

  toggle.addEventListener('click', (e) => {
    e.preventDefault();
    applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  });
}