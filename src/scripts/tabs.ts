// Panel IDs are public link destinations. Register both the tab and the
// content so that a link to an element inside an inactive panel works too.
export const revealControl = new WeakMap<HTMLElement, () => void>();

interface TabOptions {
  slide?: (index: number) => void;
  stopPlayback?: () => void;
}

export function connectTabs(list: HTMLElement, { slide, stopPlayback }: TabOptions = {}) {
  const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('[role=tab]'));
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')!)!);
  let current = 0;

  function select(index: number) {
    current = (index + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      const active = i === current;
      const panel = panels[i];
      tab.tabIndex = active ? 0 : -1;
      tab.setAttribute('aria-selected', String(active));
      panel.setAttribute('aria-hidden', String(!active));
      // Slides stay on a moving track. Only the active zoom button can receive focus.
      if (slide) panel.inert = !active;
      else panel.hidden = !active;
    });
    slide?.(current);
  }

  function navigate(index: number) {
    stopPlayback?.();
    select(index);
  }

  tabs.forEach((tab, index) => {
    const panel = panels[index];
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    if (!slide) panel.tabIndex = 0;
    revealControl.set(tab, () => navigate(index));
    revealControl.set(panel, () => navigate(index));

    const activate = (target: number) => {
      navigate(target);
      tabs[current].focus({ preventScroll: true });
      if (list.hasAttribute('data-link-tabs')) {
        history.replaceState(history.state, '', '#' + panels[current].id);
      }
    };
    tab.addEventListener('click', () => activate(index));
    tab.addEventListener('keydown', (event) => {
      const keys: Record<string, number> = {
        ArrowRight: index + 1,
        ArrowLeft: index - 1,
        Home: 0,
        End: tabs.length - 1,
      };
      if (!Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      activate(keys[event.key]);
    });
  });
  select(Math.max(0, tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true')));
  return {
    advance: () => select(current + 1),
    swipe: (delta: number) => navigate(current + delta),
  };
}
