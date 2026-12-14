// Theme toggle (dark by default, remembered in localStorage).
const root = document.documentElement;
const toggle = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');

function syncThemeUi() {
  const dark = root.dataset.theme !== 'light';
  if (toggle) {
    toggle.setAttribute('aria-label', (dark ? toggle.dataset.labelLight : toggle.dataset.labelDark) ?? '');
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#111110' : '#fdfdfc');
}

toggle?.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    /* private mode: ignore */
  }
  syncThemeUi();
});
syncThemeUi();

// Rows: on hover/focus the text takes a random colour from the palette (--c0…--c6),
// a different one each time you enter the row.
const PALETTE_SIZE = 7;
document.querySelectorAll<HTMLElement>('.row').forEach((row) => {
  let last = -1;
  const pick = () => {
    let n = Math.floor(Math.random() * PALETTE_SIZE);
    if (n === last) n = (n + 1 + Math.floor(Math.random() * (PALETTE_SIZE - 1))) % PALETTE_SIZE;
    last = n;
    row.style.setProperty('--hc', `var(--c${n})`);
  };
  row.addEventListener('pointerenter', pick);
  row.addEventListener('pointerdown', pick);
  row.addEventListener('focusin', pick);
});

// Touch devices have no hover, so:
// - iOS Safari only applies :active (the tap colour) when a touch listener exists.
// - Drawings behind words draw themselves once, when the word comes into view.
if (window.matchMedia('(hover: none)').matches) {
  document.addEventListener('touchstart', () => {}, { passive: true });

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        // Let the page entrance finish first.
        setTimeout(() => entry.target.classList.add('is-drawn'), 700);
      }
    },
    { threshold: 1, rootMargin: '0px 0px -15% 0px' },
  );
  document.querySelectorAll('.peek').forEach((el) => observer.observe(el));
}
