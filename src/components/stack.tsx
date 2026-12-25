import { useEffect, useRef, useState } from "react";

export type Section = { id: string; label: string };

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** Id of the last section whose start has passed the upper part of the viewport. */
export function useActiveSection(sections: Section[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      let current: string | null = null;
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  return active;
}

/**
 * Full-screen sections that stack like cards: each one sticks while the next slides over it.
 * Panels taller than the screen scroll to their end before they stick, so nothing is cut off.
 */
export function Stack({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const panels = [...root.querySelectorAll<HTMLElement>("[data-panel]")];
    const reduced = window.matchMedia(REDUCED_MOTION);
    let frame = 0;

    const draw = () => {
      frame = 0;
      const bar = root.offsetTop;
      const height = window.innerHeight;
      const tops = panels.map((p) => p.getBoundingClientRect().top);
      panels.forEach((panel, i) => {
        const next = tops[i + 1] ?? height;
        const cover = Math.min(1, Math.max(0, (height - next) / (height - bar)));
        panel.style.setProperty("--cover", cover.toFixed(4));
        panel.toggleAttribute("data-covering", cover > 0 && cover < 1);
        panel.toggleAttribute("data-covered", cover === 1);
      });
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(draw);
    };

    const measure = () => {
      root.style.setProperty("--bar", `${root.offsetTop}px`);
      for (const panel of panels) panel.style.setProperty("--panel-h", `${panel.offsetHeight}px`);
      schedule();
    };

    // Sticky panels report their stuck position, so the browser can leave a focused link hidden under the next card.
    const revealFocus = (event: FocusEvent) => {
      if (reduced.matches) return;
      const target = event.target as HTMLElement;
      const index = panels.findIndex((p) => p.contains(target));
      if (index < 0) return;
      const panel = panels[index];
      const rect = target.getBoundingClientRect();
      const limit = Math.min(window.innerHeight, panels[index + 1]?.getBoundingClientRect().top ?? Infinity);
      if (rect.top >= root.offsetTop && rect.bottom <= limit) return;

      // The zero-height anchor before each panel is never sticky, so it gives the panel's real position.
      const start = window.scrollY + panel.previousElementSibling!.getBoundingClientRect().top;
      const first = start - root.offsetTop;
      const last = Math.max(first, start + panel.offsetHeight - window.innerHeight);
      const centered = start + rect.top - panel.getBoundingClientRect().top - window.innerHeight / 2;
      window.scrollTo({ top: Math.min(last, Math.max(first, centered)), behavior: "instant" });
    };

    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-seen", "");
          seen.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    const sizes = new ResizeObserver(measure);

    root.setAttribute("data-motion", "");
    for (const panel of panels) {
      seen.observe(panel);
      sizes.observe(panel);
    }
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    root.addEventListener("focusin", revealFocus);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      sizes.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      root.removeEventListener("focusin", revealFocus);
    };
  }, []);

  return (
    <main id="content" ref={ref} className="stack">
      {children}
    </main>
  );
}

export function Panel({
  id,
  label,
  footer,
  children,
}: {
  id: string;
  label: string;
  footer?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <div id={id} className="panel-anchor" />
      <section aria-label={label} data-panel className="panel">
        <div className="panel-sheet">
          <div className="panel-content mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-5 py-16 md:px-8 md:py-20">
            {children}
          </div>
          {footer && <div className="mx-auto w-full max-w-4xl px-5 md:px-8">{footer}</div>}
        </div>
      </section>
    </>
  );
}

/** Position markers on the right edge, for screens wide enough to have a margin there. */
export function DotNav({ sections }: { sections: Section[] }) {
  const active = useActiveSection(sections);

  return (
    <nav aria-label="Page position" className="fixed right-4 top-1/2 z-20 hidden -translate-y-1/2 lg:block">
      <ul>
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-label={label}
              aria-current={active === id ? "true" : undefined}
              className="group relative flex h-8 w-8 items-center justify-center"
            >
              <span
                aria-hidden
                className={`h-2 w-2 transition duration-200 group-hover:bg-accent ${active === id ? "scale-150 bg-accent" : "bg-muted"}`}
              />
              <span
                aria-hidden
                className="pointer-events-none absolute right-full whitespace-nowrap border border-border bg-surface px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-heading opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                {label}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
