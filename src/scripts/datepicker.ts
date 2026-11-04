// A date picker that looks and works like the shadcn one (button + popover calendar),
// without React. Markup: [data-datepicker] wrapping a trigger button, a hidden input
// with the YYYY-MM-DD value, and data-min / data-max (days from today).

const pad = (n: number): string => String(n).padStart(2, '0');
const toValue = (d: Date): string => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const sameDay = (a: Date, b: Date): boolean => toValue(a) === toValue(b);
const dayOnly = (d: Date): Date => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const label = (d: Date): string => d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const long = (d: Date): string => d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

function setup(root: HTMLElement): void {
  const trigger = root.querySelector<HTMLButtonElement>('[data-dp-trigger]');
  const input = root.querySelector<HTMLInputElement>('input[type="hidden"]');
  const text = root.querySelector<HTMLElement>('[data-dp-text]');
  if (!trigger || !input || !text) return;
  build(root, trigger, input, text);
}

function build(root: HTMLElement, trigger: HTMLButtonElement, input: HTMLInputElement, text: HTMLElement): void {

  const today = dayOnly(new Date());
  const min = new Date(today.getFullYear(), today.getMonth(), today.getDate() + Number(root.dataset['min'] ?? 0));
  const max = new Date(today.getFullYear(), today.getMonth(), today.getDate() + Number(root.dataset['max'] ?? 90));
  const placeholder = text.textContent ?? '';

  let month = new Date(min.getFullYear(), min.getMonth(), 1);
  let focused = min;
  let selected: Date | null = null;

  const pop = document.createElement('div');
  pop.className = 'ui-cal';
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-label', 'Choose a date');
  pop.hidden = true;
  root.append(pop);

  const allowed = (d: Date): boolean => d >= min && d <= max;

  function render(): void {
    const first = new Date(month.getFullYear(), month.getMonth(), 1);
    const start = new Date(first);
    start.setDate(1 - ((first.getDay() + 6) % 7)); // weeks start on Monday
    const canBack = new Date(month.getFullYear(), month.getMonth(), 0) >= min;
    const canNext = new Date(month.getFullYear(), month.getMonth() + 1, 1) <= max;

    const weekdays = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start); d.setDate(start.getDate() + i);
      return `<span class="ui-cal-wd" aria-hidden="true">${d.toLocaleDateString('en-IN', { weekday: 'narrow' })}</span>`;
    }).join('');

    let days = '';
    for (let i = 0; i < 42; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      const outside = d.getMonth() !== month.getMonth();
      const classes = ['ui-cal-day', outside && 'out', sameDay(d, today) && 'today', selected && sameDay(d, selected) && 'sel'].filter(Boolean).join(' ');
      days += `<button type="button" class="${classes}" data-day="${toValue(d)}" aria-label="${long(d)}"${selected && sameDay(d, selected) ? ' aria-pressed="true"' : ''}${allowed(d) ? '' : ' disabled'} tabindex="${sameDay(d, focused) ? 0 : -1}">${d.getDate()}</button>`;
    }

    pop.innerHTML = `
      <div class="ui-cal-head">
        <button type="button" class="ui-cal-nav" data-nav="-1" aria-label="Previous month"${canBack ? '' : ' disabled'}><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="m15 18-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <span class="ui-cal-title" aria-live="polite">${month.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</span>
        <button type="button" class="ui-cal-nav" data-nav="1" aria-label="Next month"${canNext ? '' : ' disabled'}><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="m9 18 6-6-6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      </div>
      <div class="ui-cal-grid">${weekdays}${days}</div>`;
  }

  function focusDay(): void {
    pop.querySelector<HTMLButtonElement>(`[data-day="${toValue(focused)}"]`)?.focus();
  }

  function open(): void {
    focused = selected ?? (allowed(today) ? today : min);
    month = new Date(focused.getFullYear(), focused.getMonth(), 1);
    render();
    pop.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    focusDay();
  }

  function close(returnFocus = true): void {
    pop.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    if (returnFocus) trigger.focus();
  }

  function choose(d: Date): void {
    selected = d;
    input.value = toValue(d);
    text.textContent = label(d);
    trigger.classList.remove('empty');
    trigger.removeAttribute('aria-invalid');
    input.dispatchEvent(new Event('change', { bubbles: true }));
    close();
  }

  function move(days: number): void {
    const next = new Date(focused); next.setDate(focused.getDate() + days);
    if (next < min || next > max) return;
    focused = next;
    if (next.getMonth() !== month.getMonth() || next.getFullYear() !== month.getFullYear()) {
      month = new Date(next.getFullYear(), next.getMonth(), 1);
      render();
    } else {
      pop.querySelectorAll<HTMLButtonElement>('.ui-cal-day').forEach((b) => (b.tabIndex = b.dataset['day'] === toValue(focused) ? 0 : -1));
    }
    focusDay();
  }

  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-expanded', 'false');
  trigger.classList.add('empty');
  text.textContent = placeholder;
  trigger.addEventListener('click', () => (pop.hidden ? open() : close()));

  pop.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
    if (!target || target.disabled) return;
    if (target.dataset['nav']) {
      month = new Date(month.getFullYear(), month.getMonth() + Number(target.dataset['nav']), 1);
      render();
      pop.querySelector<HTMLButtonElement>(`[data-nav="${target.dataset['nav']}"]`)?.focus();
      return;
    }
    if (target.dataset['day']) {
      const [y, m, d] = target.dataset['day'].split('-').map(Number);
      choose(new Date(y ?? 0, (m ?? 1) - 1, d ?? 1));
    }
  });

  pop.addEventListener('keydown', (e) => {
    const keys: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key in keys && (e.target as HTMLElement).dataset['day']) { e.preventDefault(); move(keys[e.key] ?? 0); }
  });

  document.addEventListener('pointerdown', (e) => {
    if (!pop.hidden && !root.contains(e.target as Node)) close(false);
  });

  // Lets form.ts mark the field and move focus to it.
  root.addEventListener('dp:invalid', () => trigger.setAttribute('aria-invalid', 'true'));
}

document.querySelectorAll<HTMLElement>('[data-datepicker]').forEach(setup);
