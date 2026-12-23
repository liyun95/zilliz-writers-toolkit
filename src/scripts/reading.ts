import { connectTabs, revealControl } from './tabs';

// All variants remain readable until their controls work.
for (const list of document.querySelectorAll<HTMLElement>('[data-handbook-tabs]')) {
  connectTabs(list);
}

function revealTarget() {
  if (!location.hash) return;
  let id;
  try {
    id = decodeURIComponent(location.hash.slice(1));
  } catch {
    return;
  }
  const target = document.getElementById(id);
  if (!target || target.closest('[data-legacy-links]')) return;

  let anchor = target;
  for (let node: HTMLElement | null = target; node; node = node.parentElement) {
    if (node instanceof HTMLDetailsElement) node.open = true;
    revealControl.get(node)?.();
    if (node.matches('.templatepicker, [data-preview-tabs], [data-ref-control]')) anchor = node;
  }
  // Wait for the active panel and disclosure heights to settle before positioning.
  requestAnimationFrame(() => anchor.scrollIntoView({ block: 'start', behavior: 'instant' }));
}

window.addEventListener('hashchange', revealTarget);
window.addEventListener('pageshow', revealTarget);
// Reopen a disclosure even if the reader clicks the current fragment again.
document.addEventListener('click', (event) => {
  const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href]');
  if (link && location.hash && link.href === location.href) revealTarget();
});
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', revealTarget);
else revealTarget();
