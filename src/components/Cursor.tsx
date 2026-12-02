import { useEffect, useRef } from "react";
import "./Cursor.css";

/** Elements over which the circle grows. */
const HOVER_TARGETS = "a, button, .tile, [data-cursor='hover']";

/**
 * Custom cursor: a white circle blended with `difference`, so it reads
 * as dark on light areas and white on the dark footer.
 * Small by default, larger over links, buttons and project tiles.
 * Only for mouse/trackpad users; touch screens keep the default behavior.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!el || !fine.matches) return;

    const root = document.documentElement;
    let frame = 0;
    let x = 0;
    let y = 0;

    const render = () => {
      frame = 0;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      root.dataset.cursor = "on";
      el.dataset.hover = (e.target as Element | null)?.closest?.(HOVER_TARGETS) ? "true" : "false";
      if (!frame) frame = requestAnimationFrame(render);
    };
    const onLeave = () => {
      delete root.dataset.cursor;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      delete root.dataset.cursor;
    };
  }, []);

  return (
    <div ref={ref} className="cursor" aria-hidden="true">
      <span className="cursor__dot" />
    </div>
  );
}
