/**
 * Motion & interaction islands, all vanilla.
 * Re-initialized on astro:page-load so ClientRouter navigations work.
 */


type Cleanup = () => void;
let cleanups: Cleanup[] = [];

const prefersReduced = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- scroll reveals ---------------- */

function initReveal(): Cleanup | null {
  const els = document.querySelectorAll<HTMLElement>('.reveal:not(.is-visible)');
  if (!els.length) return null;

  if (prefersReduced()) {
    els.forEach((el) => el.classList.add('is-visible'));
    return null;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        // stagger siblings sharing a [data-stagger] parent
        const parent = el.closest<HTMLElement>('[data-stagger]');
        if (parent) {
          const sibs = Array.from(parent.querySelectorAll<HTMLElement>(':scope > .reveal'));
          const i = sibs.indexOf(el);
          if (i > 0) el.style.transitionDelay = `${Math.min(i, 6) * 60}ms`;
        }
        el.classList.add('is-visible');
        io.unobserve(el);
      });
    },
    { threshold: 0.15 },
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

/* ---------------- cost slider ---------------- */

interface Scenario {
  ratio: string;
  label: string;
  threshold: number;
  precision: number;
  recall: number;
  note: string;
}

function initCostSlider(): Cleanup | null {
  const root = document.getElementById('threshold-widget');
  const dataEl = document.getElementById('cost-data');
  const input = document.getElementById('costRange') as HTMLInputElement | null;
  if (!root || !dataEl || !input) return null;

  const scenarios = JSON.parse(dataEl.textContent || '[]') as Scenario[];
  const outs = {
    threshold: root.querySelector<HTMLElement>('[data-out="threshold"]'),
    precision: root.querySelector<HTMLElement>('[data-out="precision"]'),
    recall: root.querySelector<HTMLElement>('[data-out="recall"]'),
    label: root.querySelector<HTMLElement>('[data-out="label"]'),
    note: root.querySelector<HTMLElement>('[data-out="note"]'),
  };
  const ratioOut = document.getElementById('ratioOut');

  const setText = (el: HTMLElement | null, text: string) => {
    if (!el || el.textContent === text) return;
    el.textContent = text;
  };

  let last = -1;
  const render = () => {
    const i = Number(input.value);
    const s = scenarios[i];
    if (!s) return;
    if (i !== last) {
      if (!prefersReduced()) {
        root.querySelectorAll<HTMLElement>('.big, .note').forEach((el) => {
          el.classList.add('is-changing');
          window.setTimeout(() => el.classList.remove('is-changing'), 150);
        });
      }
      last = i;
    }
    setText(outs.threshold, s.threshold.toFixed(2));
    setText(outs.precision, `${(s.precision * 100).toFixed(1)}%`);
    setText(outs.recall, `${(s.recall * 100).toFixed(1)}%`);
    setText(outs.label, s.label);
    setText(outs.note, s.note);
    if (ratioOut) ratioOut.textContent = s.ratio;
    input.setAttribute('aria-valuetext', `${s.ratio}, threshold ${s.threshold.toFixed(2)}`);
  };

  input.addEventListener('input', render);
  input.addEventListener('change', render);
  render();
  return () => input.removeEventListener('input', render);
}

/* ---------------- scroll-spy (rail + mini-TOC) ---------------- */

function initScrollSpy(): Cleanup | null {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[data-spy]'));
  if (!links.length) return null;

  const byId = new Map<string, HTMLAnchorElement[]>();
  links.forEach((a) => {
    const id = (a.getAttribute('data-spy') || '').slice(1);
    if (!id) return;
    byId.set(id, [...(byId.get(id) ?? []), a]);
  });

  const targets = [...byId.keys()]
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => Boolean(el));
  if (!targets.length) return null;

  const setActive = (id: string | null) => {
    links.forEach((a) => {
      const isActive = id !== null && a.getAttribute('data-spy') === `#${id}`;
      a.classList.toggle('active', isActive);
      if (isActive) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: '-35% 0px -60% 0px' },
  );
  targets.forEach((t) => io.observe(t));
  return () => io.disconnect();
}

/* ---------------- reading progress (case studies) ---------------- */

function initProgress(): Cleanup | null {
  const bar = document.querySelector<HTMLElement>('[data-progress]');
  if (!bar) return null;

  let ticking = false;
  const update = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    bar.style.width = `${pct}%`;
    ticking = false;
  };
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
  return () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  };
}

/* ---------------- proof bar count-up ---------------- */

function initCountUp(): Cleanup | null {
  const cells = document.querySelectorAll<HTMLElement>('[data-count]');
  if (!cells.length || prefersReduced()) return null;

  const animate = (el: HTMLElement) => {
    const raw = el.getAttribute('data-count') || '';
    const target = Number.parseFloat(raw);
    if (!Number.isFinite(target)) return; // "2 + 2" stays as-is
    const decimals = raw.includes('.') ? 2 : 0;
    const start = performance.now();
    const dur = 600;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = raw;
    };
    el.textContent = (0).toFixed(decimals);
    requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animate(entry.target as HTMLElement);
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.6 },
  );
  cells.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

/* ---------------- Lenis smooth scroll ---------------- */

type LenisInstance = InstanceType<typeof import('lenis').default>;
let lenis: LenisInstance | null = null;

async function initLenis(): Promise<void> {
  if (prefersReduced() || lenis) return;
  // Dynamic import: keeps Lenis out of the critical CSS/JS path so it cannot
  // add a render-blocking preload for the global stylesheet.
  const { default: LenisCtor } = await import('lenis');
  lenis = new LenisCtor({ lerp: 0.1, autoRaf: true });
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const onChange = () => {
    if (mq.matches && lenis) {
      lenis.destroy();
      lenis = null;
    }
  };
  mq.addEventListener('change', onChange);
}

/* ---------------- sidebar: collapse/expand + mobile drawer ---------------- */

function initSidebar(): Cleanup | null {
  const sidebar = document.getElementById('site-sidebar');
  if (!sidebar) return null;

  const root = document.documentElement;
  const closeBtn = sidebar.querySelector<HTMLButtonElement>('.sb-close');
  const openBtn = document.querySelector<HTMLButtonElement>('[data-sb-open]');
  const backdrop = document.querySelector<HTMLElement>('[data-sb-backdrop]');
  const mqDesktop = window.matchMedia('(min-width: 1024px)');

  const isCollapsed = () => root.classList.contains('sb-collapsed');

  const syncCloseBtn = () => {
    if (!closeBtn) return;
    const collapsed = isCollapsed();
    closeBtn.setAttribute('aria-expanded', String(!collapsed));
    const label = collapsed ? 'Show sidebar' : 'Hide sidebar';
    closeBtn.setAttribute('aria-label', label);
    closeBtn.setAttribute('title', label);
  };

  const setCollapsed = (collapsed: boolean, persist = true) => {
    root.classList.toggle('sb-collapsed', collapsed);
    if (persist) {
      try {
        localStorage.setItem('sb', collapsed ? 'collapsed' : 'expanded');
      } catch {
        /* storage blocked — state still applies for this page */
      }
    }
    syncCloseBtn();
  };

  const isDrawerOpen = () => root.classList.contains('sb-open');

  const setDrawer = (open: boolean) => {
    root.classList.toggle('sb-open', open);
    openBtn?.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      // move focus into the drawer for keyboard users
      window.setTimeout(() => {
        sidebar.querySelector<HTMLElement>('.sb-link, .brand, .sb-close')?.focus();
      }, 60);
    } else if (openBtn && document.activeElement && sidebar.contains(document.activeElement)) {
      openBtn.focus();
    }
  };

  const onClose = () => {
    if (mqDesktop.matches) setCollapsed(!isCollapsed());
    else setDrawer(false);
  };

  const onOpen = () => setDrawer(true);

  const onBackdrop = () => setDrawer(false);

  const onKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && isDrawerOpen()) setDrawer(false);
  };

  // Close the drawer after navigating to an in-page anchor or another page.
  const onSidebarClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    if (!target.closest('a')) return;
    if (!mqDesktop.matches) setDrawer(false);
  };

  // Keep the collapsed state desktop-only; if a small viewport loads with the
  // class set, the drawer rules already win, but clear it so a resize is clean.
  const onMqChange = () => {
    if (mqDesktop.matches) {
      setDrawer(false);
      document.body.style.overflow = '';
    }
    syncCloseBtn();
  };

  closeBtn?.addEventListener('click', onClose);
  openBtn?.addEventListener('click', onOpen);
  backdrop?.addEventListener('click', onBackdrop);
  document.addEventListener('keydown', onKeydown);
  sidebar.addEventListener('click', onSidebarClick);
  mqDesktop.addEventListener('change', onMqChange);

  syncCloseBtn();

  return () => {
    closeBtn?.removeEventListener('click', onClose);
    openBtn?.removeEventListener('click', onOpen);
    backdrop?.removeEventListener('click', onBackdrop);
    document.removeEventListener('keydown', onKeydown);
    sidebar.removeEventListener('click', onSidebarClick);
    mqDesktop.removeEventListener('change', onMqChange);
    document.body.style.overflow = '';
  };
}

/* ---------------- boot ---------------- */

function boot() {
  // ClientRouter replaces <html>'s class attribute during navigation; re-assert
  // the JS + saved-sidebar state so reveal gating and the sidebar stay correct.
  const root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');
  try {
    if (localStorage.getItem('sb') === 'collapsed') root.classList.add('sb-collapsed');
  } catch {
    /* storage blocked */
  }

  cleanups.forEach((fn) => fn());
  cleanups = [];
  [initSidebar, initReveal, initCostSlider, initScrollSpy, initProgress, initCountUp].forEach((init) => {
    const cleanup = init();
    if (cleanup) cleanups.push(cleanup);
  });
  initLenis();
}

boot();
document.addEventListener('astro:page-load', boot);
