const header = document.querySelector('[data-header]');
const progressBar = document.querySelector('.scroll-progress span');
const menuButton = document.querySelector('[data-menu-button]');
const mobileNav = document.querySelector('[data-mobile-nav]');

function updateScrollState() {
  const scrollTop = window.scrollY;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (scrollTop / scrollable) * 100 : 0;

  header?.classList.toggle('scrolled', scrollTop > 24);
  if (progressBar) progressBar.style.width = `${progress}%`;
}

function closeMenu() {
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Open navigation');
  mobileNav?.classList.remove('open');
  document.body.classList.remove('menu-open');
}

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  mobileNav?.classList.toggle('open', !isOpen);
  document.body.classList.toggle('menu-open', !isOpen);
});

mobileNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
window.addEventListener('resize', () => {
  if (window.innerWidth > 1050) closeMenu();
});
window.addEventListener('scroll', updateScrollState, { passive: true });
updateScrollState();

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px' });

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 3, 2) * 70}ms`;
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

document.querySelectorAll('.camp-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const card = button.closest('.camp-card');
    const isOpen = card?.classList.toggle('open') ?? false;
    button.setAttribute('aria-expanded', String(isOpen));
  });
});

const filterButtons = document.querySelectorAll('[data-filter]');
const riskRows = document.querySelectorAll('.risk-row');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((candidate) => candidate.classList.toggle('active', candidate === button));
    riskRows.forEach((row) => {
      row.hidden = filter !== 'all' && row.dataset.category !== filter;
    });
  });
});

const copyButton = document.querySelector('[data-copy-code]');
copyButton?.addEventListener('click', async () => {
  const code = document.querySelector('[data-code]')?.textContent?.trim();
  if (!code) return;

  try {
    await navigator.clipboard.writeText(code);
    copyButton.textContent = 'Copied';
  } catch {
    const textArea = document.createElement('textarea');
    textArea.value = code;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    textArea.remove();
    copyButton.textContent = 'Copied';
  }

  window.setTimeout(() => { copyButton.textContent = 'Copy'; }, 1800);
});

const year = document.querySelector('[data-year]');
if (year) year.textContent = String(new Date().getFullYear());
