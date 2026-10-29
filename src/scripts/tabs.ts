// Accessible tabs (WAI-ARIA tabs pattern) for the visit walkthrough and the role switcher.
// Without JavaScript every panel stays visible, so no content is lost.

function initTabs(root: HTMLElement): void {
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls') ?? ''));
  const vertical = root.querySelector('[role="tablist"]')?.getAttribute('aria-orientation') === 'vertical';
  let current = Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'));

  function select(index: number, focus: boolean, announce = true): void {
    const changed = ((index + tabs.length) % tabs.length) !== current;
    current = (index + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      const on = i === current;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      const panel = panels[i];
      if (panel) panel.hidden = !on;
    });
    if (focus) tabs[current]?.focus();
    const panel = panels[current];
    if (announce && changed && panel) {
      document.dispatchEvent(new CustomEvent<HTMLElement>('oc:tabchange', { detail: panel }));
    }
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i, false));
    tab.addEventListener('keydown', (e: KeyboardEvent) => {
      const prevKey = vertical ? 'ArrowUp' : 'ArrowLeft';
      const nextKey = vertical ? 'ArrowDown' : 'ArrowRight';
      const moves: Record<string, number> = { [prevKey]: i - 1, [nextKey]: i + 1, Home: 0, End: tabs.length - 1 };
      const target = moves[e.key];
      if (target === undefined) return;
      e.preventDefault();
      select(target, true);
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-tab-step]').forEach((btn) => {
    btn.addEventListener('click', () => select(current + Number(btn.dataset['tabStep']), false));
  });

  select(current, false, false);
}

document.querySelectorAll<HTMLElement>('[data-tabs]').forEach(initTabs);
