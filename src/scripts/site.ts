// Theme toggle (dark by default, remembered in localStorage).
const root = document.documentElement;
const toggle = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');

export function syncThemeUi() {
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
document.querySelectorAll<HTMLElement>('.row:has(a.lk)').forEach((row) => {
  let last = -1;
  const pick = () => {
    let n = Math.floor(Math.random() * PALETTE_SIZE);
    if (n === last) n = (n + 1 + Math.floor(Math.random() * (PALETTE_SIZE - 1))) % PALETTE_SIZE;
    last = n;
    row.style.setProperty('--hc', `var(--c${n})`);
  };
  row.addEventListener('pointerenter', pick);
  row.addEventListener('focusin', () => { if (!row.matches(':hover')) pick(); });
});

// Touch devices have no hover: iOS Safari only applies :active (the tap colour)
// when a touch listener exists. Drawings behind words stay desktop-only.
if (window.matchMedia('(hover: none)').matches) {
  document.addEventListener('touchstart', () => {}, { passive: true });
}

// Email: the address is stored reversed and base64-encoded, so it never sits in the HTML
// for scrapers. On click it is decoded and opens the visitor's mail app with a subject.
document.querySelectorAll<HTMLButtonElement>('[data-mail]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const address = [...atob(btn.dataset.mail ?? '')].reverse().join('');
    const subject = encodeURIComponent(btn.dataset.subject ?? '');
    window.location.href = `mailto:${address}?subject=${subject}`;
  });
});
