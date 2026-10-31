// Plausible events. Does nothing until plausibleDomain is set in src/config/business.ts.
type Props = Record<string, string>;
declare global {
  interface Window { plausible?: (event: string, options?: { props?: Props }) => void }
}

export function track(event: string, props?: Props): void {
  window.plausible?.(event, props ? { props } : undefined);
}

document.addEventListener('click', (e) => {
  const link = (e.target as Element).closest<HTMLAnchorElement>('a');
  if (!link) return;
  if (link.dataset['track'] === 'demo') track('Demo Click');
  if (link.href.includes('wa.me/')) track('WhatsApp Click');
});
