import { useEffect, useRef } from 'react';
import './CustomCursor.css';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, select, textarea, summary';

export function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!root || !dot || !ring || typeof window === 'undefined') return;

    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!finePointer || reducedMotion) return;

    let tx = -100;
    let ty = -100;
    let cx = -100;
    let cy = -100;
    let visible = false;
    let rafId = 0;

    const paintDot = () => {
      dot.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
    };

    const paintRing = () => {
      ring.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = () => {
      rafId = 0;
      if (!visible) return;

      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      paintRing();

      if (Math.abs(tx - cx) > 0.2 || Math.abs(ty - cy) > 0.2) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        cx = tx;
        cy = ty;
        paintRing();
      }
    };

    const wake = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;

      tx = e.clientX;
      ty = e.clientY;
      paintDot();

      if (!visible) {
        visible = true;
        cx = tx;
        cy = ty;
        paintRing();
        root.classList.add('is-visible');
      } else {
        wake();
      }

      const target = e.target instanceof Element ? e.target : null;
      const isDragZone = Boolean(target?.closest('[data-cursor="drag"]'));
      const isInteractive =
        !isDragZone && Boolean(target?.closest(INTERACTIVE_SELECTOR));
      root.classList.toggle('is-drag', isDragZone);
      root.classList.toggle('is-hovering', isInteractive);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      root.classList.add('is-pressed');
    };

    const handlePointerUp = () => {
      root.classList.remove('is-pressed');
    };

    const handlePointerLeave = () => {
      visible = false;
      stopLoop();
      root.classList.remove('is-visible', 'is-hovering', 'is-pressed', 'is-drag');
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.documentElement.addEventListener(
      'pointerleave',
      handlePointerLeave
    );

    return () => {
      stopLoop();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.documentElement.removeEventListener(
        'pointerleave',
        handlePointerLeave
      );
    };
  }, []);

  return (
    <div ref={rootRef} className="custom-cursor" aria-hidden="true">
      <span ref={ringRef} className="custom-cursor__ring">
        <span className="custom-cursor__ring-shape">
          <span className="custom-cursor__drag-label">DRAG</span>
        </span>
      </span>
      <span ref={dotRef} className="custom-cursor__dot">
        <span className="custom-cursor__dot-shape" />
      </span>
    </div>
  );
}
