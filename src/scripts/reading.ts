// All variants are readable without scripts. Hide inactive panels only after
// the tablist works, so static readers can also consume every variant.
const selectTab = new Map<HTMLElement, () => void>();

for (const list of document.querySelectorAll<HTMLElement>('[data-handbook-tabs]')) {
  const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('[role=tab]'));
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')!)!);

  function select(index: number, user = false) {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.tabIndex = active ? 0 : -1;
      tab.setAttribute('aria-selected', String(active));
      panels[i].hidden = !active;
    });
    if (user) {
      const tab = tabs[index];
      tab.focus({ preventScroll: true });
      if (list.hasAttribute('data-link-tabs')) {
        history.replaceState(history.state, '', '#' + tab.id);
      }
    }
  }

  tabs.forEach((tab, index) => {
    selectTab.set(tab, () => select(index));
    selectTab.set(panels[index], () => select(index));
    tab.addEventListener('click', () => select(index, true));
    tab.addEventListener('keydown', (event) => {
      const move: Record<string, number> = {
        ArrowRight: (index + 1) % tabs.length,
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      if (!Object.hasOwn(move, event.key)) return;
      event.preventDefault();
      select(move[event.key], true);
    });
  });
  select(
    Math.max(
      0,
      tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true'),
    ),
  );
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
    if (selectTab.has(node)) selectTab.get(node)!();
    if (node.matches('[data-link-tabs]')) anchor = node.parentElement!;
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
revealTarget();
