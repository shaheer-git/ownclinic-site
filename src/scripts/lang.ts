import { kn } from '../i18n/kn';

// English / Kannada switch for the hero, pricing headings and call-to-action buttons.
// English stays in the HTML; the visitor's choice is remembered in this browser only.
const KEY = 'oc-lang';

function apply(lang: string): void {
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    el.dataset['en'] ??= el.textContent ?? '';
    const text = kn[el.dataset['i18n'] ?? ''];
    if (lang === 'kn' && text) {
      el.textContent = text;
      el.lang = 'kn';
    } else {
      el.textContent = el.dataset['en'] ?? '';
      el.removeAttribute('lang');
    }
  });
  document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset['lang'] === lang));
  });
}

function saved(): string {
  try { return localStorage.getItem(KEY) ?? 'en'; } catch { return 'en'; }
}

document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((b) => {
  b.addEventListener('click', () => {
    const lang = b.dataset['lang'] ?? 'en';
    apply(lang);
    try { localStorage.setItem(KEY, lang); } catch { /* private window: the choice just isn't kept */ }
  });
});

if (saved() === 'kn') apply('kn');
