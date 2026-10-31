import { track } from './analytics';

// Monthly / yearly toggle. Without JavaScript the monthly prices stay on the page.
const buttons = document.querySelectorAll<HTMLButtonElement>('[data-bill]');

function setPeriod(period: string): void {
  buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset['bill'] === period)));
  document.querySelectorAll<HTMLElement>('[data-price]').forEach((el) => {
    el.textContent = (period === 'yearly' ? el.dataset['yearly'] : el.dataset['monthly']) ?? '';
  });
  document.querySelectorAll<HTMLElement>('[data-per]').forEach((el) => {
    if (el.dataset['free'] !== 'true') el.textContent = period === 'yearly' ? '/year' : '/month';
  });
}

buttons.forEach((b) => b.addEventListener('click', () => {
  setPeriod(b.dataset['bill'] ?? 'monthly');
  track('Pricing Toggle', { period: b.dataset['bill'] ?? '' });
}));
