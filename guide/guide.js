const navToggle = document.querySelector('[data-nav-toggle]');
const sidebar = document.querySelector('[data-sidebar]');

function closeNavigation() {
  navToggle?.setAttribute('aria-expanded', 'false');
  navToggle?.setAttribute('aria-label', 'Open guide navigation');
  sidebar?.classList.remove('open');
  document.body.classList.remove('nav-open');
}

navToggle?.addEventListener('click', () => {
  const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!isOpen));
  navToggle.setAttribute('aria-label', isOpen ? 'Open guide navigation' : 'Close guide navigation');
  sidebar?.classList.toggle('open', !isOpen);
  document.body.classList.toggle('nav-open', !isOpen);
});

sidebar?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNavigation));
window.addEventListener('resize', () => {
  if (window.innerWidth > 760) closeNavigation();
});

const sectionLinks = new Map(
  [...document.querySelectorAll('.guide-sidebar a[href^="#"]')].map((link) => [link.hash.slice(1), link])
);
const sections = document.querySelectorAll('[data-section]');

if ('IntersectionObserver' in window) {
  const visibleSections = new Map();
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visibleSections.set(entry.target.id, entry.intersectionRatio);
      else visibleSections.delete(entry.target.id);
    });

    const activeId = [...visibleSections.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
    if (!activeId) return;
    sectionLinks.forEach((link, id) => link.classList.toggle('active', id === activeId));
  }, { rootMargin: '-80px 0px -55%', threshold: [0.05, 0.2, 0.5] });

  sections.forEach((section) => sectionObserver.observe(section));
}

const baselineInputs = [...document.querySelectorAll('[data-baseline]')];
const baselineCount = document.querySelector('[data-baseline-count]');
const baselineBar = document.querySelector('[data-baseline-bar]');
const storageKey = 'aws-agentic-security-baseline-v1';

function readProgress() {
  try {
    return JSON.parse(localStorage.getItem(storageKey) || '{}');
  } catch {
    return {};
  }
}

function writeProgress(progress) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    // The checklist remains usable when browser storage is unavailable.
  }
}

function renderProgress() {
  const completed = baselineInputs.filter((input) => input.checked).length;
  if (baselineCount) baselineCount.textContent = String(completed);
  if (baselineBar) baselineBar.style.width = `${(completed / baselineInputs.length) * 100}%`;
}

const savedProgress = readProgress();
baselineInputs.forEach((input) => {
  input.checked = Boolean(savedProgress[input.dataset.baseline]);
  input.addEventListener('change', () => {
    const progress = Object.fromEntries(
      baselineInputs.map((candidate) => [candidate.dataset.baseline, candidate.checked])
    );
    writeProgress(progress);
    renderProgress();
  });
});
renderProgress();

document.querySelector('[data-print]')?.addEventListener('click', () => window.print());

const riskButtons = document.querySelectorAll('[data-risk-filter]');
const riskItems = document.querySelectorAll('[data-risk]');

riskButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.riskFilter;
    riskButtons.forEach((candidate) => candidate.classList.toggle('active', candidate === button));
    riskItems.forEach((item) => {
      const categories = item.dataset.risk.split(' ');
      item.hidden = filter !== 'all' && !categories.includes(filter);
    });
  });
});

const year = document.querySelector('[data-year]');
if (year) year.textContent = String(new Date().getFullYear());
