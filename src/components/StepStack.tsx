import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import './StepStack.css';

export type Step = {
  content: ReactNode;
  label: string;
};

type Props = {
  id?: string;
  steps: Step[];
  marquee?: string;
  length?: number;
  aspect?: number;
  radius?: number;
  tint?: string;
  tintInk?: string;
  curl?: number;
  bounce?: number;
  children?: ReactNode;
  marqueeClassName?: string;
  className?: string;
  ariaLabelledBy?: string;
};

const SEG = 16;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

function Face({ step }: { step: Step }) {
  const mask =
    'radial-gradient(circle at 50% 0%, #000 calc(var(--fill) * 130% - 22%), transparent calc(var(--fill) * 130% - 4%))';

  return (
    <>
      <div className="step-stack__face-layer">{step.content}</div>
      <div
        className="step-stack__face-layer"
        style={
          {
            '--step-bg': 'var(--tint)',
            '--step-ink': 'var(--tint-ink)',
            '--step-mute':
              'color-mix(in srgb, var(--tint-ink) 78%, transparent)',
            '--step-accent': 'var(--tint-ink)',
            '--step-track':
              'color-mix(in srgb, var(--tint-ink) 28%, transparent)',
            maskImage: mask,
            WebkitMaskImage: mask,
          } as CSSProperties
        }
      >
        {step.content}
      </div>
      <span className="step-stack__shade" />
      <span className="step-stack__dim" />
    </>
  );
}

function Strip({ step, k }: { step: Step; k: number }) {
  const top = 1 - (k + 1) / SEG;
  const bottom = k / SEG;
  const pct = (v: number) => `calc(${(v * 100).toFixed(3)}% - 1px)`;

  return (
    <div
      className="step-stack__strip"
      style={{
        bottom: k === 0 ? 0 : '100%',
        height: k === 0 ? `${100 / SEG}%` : '100%',
        transformOrigin: '50% 100%',
        transform: k === 0 ? undefined : 'rotateX(calc(var(--c) * 1deg))',
      }}
    >
      <div
        className="step-stack__strip-slice"
        style={{
          top: `${-(SEG - 1 - k) * 100}%`,
          height: `${SEG * 100}%`,
          borderRadius: 'var(--radius)',
          clipPath: `inset(${pct(top)} 0 ${pct(bottom)} 0)`,
        }}
      >
        <Face step={step} />
      </div>
      {k + 1 < SEG && <Strip step={step} k={k + 1} />}
    </div>
  );
}

export function StepStack({
  id,
  steps,
  marquee = 'How It Works',
  length = 4.2,
  aspect = 1.08,
  radius = 20,
  tint = '#B31957',
  tintInk = '#FFFFFF',
  curl = 110,
  bounce = 0.5,
  children,
  marqueeClassName = '',
  className = '',
  ariaLabelledBy,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const settings = useRef({ aspect, curl, bounce });

  useEffect(() => {
    settings.current = { aspect, curl, bounce };
  });

  useEffect(() => {
    const sec = sectionRef.current;
    const pane = panelRef.current;
    if (!sec || !pane) return;

    const els = [...pane.querySelectorAll<HTMLDivElement>('[data-step]')];
    const band = pane.querySelector<HTMLDivElement>('[data-band]');
    const unit = pane.querySelector<HTMLSpanElement>('[data-unit]');
    const deck = pane.querySelector<HTMLDivElement>('[data-deck]');
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const n = els.length;
    const spring = els.map(() => ({ x: reduced ? 1 : 0, v: 0 }));
    const lean = { x: 0, v: 0 };

    let raf = 0;
    let then = performance.now();
    let clock = 0;
    let P = -1;
    let lastP = 0;
    let W = 0;
    let H = 0;
    let size = { w: 0, h: 0 };
    let unitW = 1;

    const layout = () => {
      W = pane.clientWidth;
      H = pane.clientHeight;
      const { aspect: currentAspect } = settings.current;
      const w =
        W < 640
          ? Math.min(W * 0.66, 270)
          : Math.min(W * 0.25, 340, (H * 0.42) / currentAspect);
      size = { w, h: w * currentAspect };
      els.forEach((el) => {
        el.style.width = `${w}px`;
        el.style.height = `${size.h}px`;
        el.style.margin = `${-size.h / 2}px 0 0 ${-w / 2}px`;
      });
      unitW = unit?.offsetWidth || 1;
      if (deck) deck.style.perspective = `${Math.max(800, W * 0.9)}px`;
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      clock += dt;
      const { curl: currentCurl, bounce: currentBounce } = settings.current;

      const rect = sec.getBoundingClientRect();
      const target = reduced
        ? 0.86
        : clamp(-rect.top / Math.max(1, rect.height - H));
      P = P < 0 ? target : P + (target - P) * (1 - Math.exp(-dt * 6));
      pane.style.setProperty('--p', P.toFixed(4));
      const speed = (P - lastP) / Math.max(dt, 1e-3);
      lastP = P;

      const FIRST = 0.06;
      const LAST = 0.88;
      const GAP = n > 1 ? (LAST - FIRST) / n : LAST - FIRST;
      const RISE = Math.min(0.1, GAP * 0.7);

      const k = 110;
      const c = 2 * Math.sqrt(k) * (1 - currentBounce * 0.55);
      const sub = Math.ceil(dt / 0.008);

      els.forEach((_, i) => {
        const goal = reduced ? 1 : clamp((P - FIRST - i * GAP) / RISE);
        const s = spring[i];
        for (let q = 0; q < sub; q++) {
          const h = dt / sub;
          s.v += (k * (goal - s.x) - c * s.v) * h;
          s.x += s.v * h;
        }
      });

      const leanGoal = reduced ? 0 : clamp(speed * 26, -1, 1);
      for (let q = 0; q < sub; q++) {
        const h = dt / sub;
        lean.v +=
          (40 * (leanGoal - lean.x) - 2 * Math.sqrt(40) * 0.7 * lean.v) * h;
        lean.x += lean.v * h;
      }

      els.forEach((el, i) => {
        const x = clamp(spring[i].x, -0.1, 1.15);
        const up = clamp(x);
        if (x <= 0.001 && !reduced) {
          el.style.visibility = 'hidden';
          return;
        }
        el.style.visibility = 'visible';

        let over = 0;
        for (let j = i + 1; j < n; j++) over += clamp(spring[j].x);
        const back = over;
        const rest = up * (1 - Math.min(1, back));

        const sway = Math.sin(clock * 0.8 + i * 1.7);
        const y =
          (1 - x) * (H / 2 + size.h * 0.95) -
          back * size.h * 0.075 +
          sway * 3 * rest;
        const z = Math.sin(Math.PI * up) * 60;
        const rx = 12 * (1 - up) + lean.x * 8 * up;
        const rz =
          (i % 2 ? 1 : -1) * 7 * (1 - up) ** 1.5 +
          Math.sin(clock * 0.6 + i * 1.3) * 0.8 * rest;
        const scale = 1 - back * 0.05;

        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${scale.toFixed(4)})`;

        const bend = reduced ? 0 : currentCurl * (1 - up) ** 1.4;
        el.style.setProperty('--c', (bend / (SEG - 1)).toFixed(3));
        const flat = bend < 0.3;
        (el.children[0] as HTMLElement).style.visibility = flat ? 'hidden' : '';
        (el.children[1] as HTMLElement).style.visibility = flat ? '' : 'hidden';
        el.style.setProperty('--sh', Math.min(0.55, bend / 160).toFixed(3));
        el.style.setProperty('--dim', Math.min(0.42, back * 0.11).toFixed(3));
        el.style.setProperty(
          '--fill',
          (reduced ? 0 : 1 - smooth(clamp((x - 0.45) / 0.5))).toFixed(3)
        );
      });

      if (band) {
        const bx = -(((P * W * 2.4 + clock * 24) % unitW) + unitW);
        band.style.transform = `translate3d(${bx.toFixed(1)}px, 0, 0)`;
      }

      if (visible && !reduced) {
        raf = window.requestAnimationFrame(frame);
      } else {
        running = false;
      }
    };

    let running = false;
    let visible = true;

    const wake = () => {
      if (running || !visible) return;
      running = true;
      then = performance.now();
      raf = window.requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        wake();
      },
      { rootMargin: '100px' }
    );
    io.observe(sec);

    layout();
    const ro = new ResizeObserver(() => {
      layout();
      wake();
    });
    ro.observe(pane);

    let disposed = false;
    document.fonts?.ready.then(() => {
      if (disposed) return;
      layout();
      wake();
    });
    wake();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [steps.length]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`step-stack ${className}`.trim()}
      style={{ height: `calc(${length} * 100svh)` }}
      aria-labelledby={ariaLabelledBy}
    >
      <div
        ref={panelRef}
        className="step-stack__sticky"
        style={
          {
            '--tint': tint,
            '--tint-ink': tintInk,
            '--radius': `${radius}px`,
            '--p': 0,
          } as CSSProperties
        }
      >
        {children}

        <div className="step-stack__marquee-wrap" aria-hidden="true">
          <div
            data-band
            className={`step-stack__marquee-band ${marqueeClassName}`.trim()}
          >
            {[0, 1, 2, 3, 4].map((u) => (
              <span
                key={u}
                data-unit={u === 0 ? '' : undefined}
                className="step-stack__marquee-unit"
              >
                <span>{marquee}</span>
                <span className="step-stack__marquee-dot" />
              </span>
            ))}
          </div>
        </div>

        <div
          data-deck
          className="step-stack__deck"
          style={{ perspectiveOrigin: '0 0' }}
          aria-hidden="true"
        >
          {steps.map((step, i) => (
            <div
              key={i}
              data-step
              className="step-stack__card"
              style={{ visibility: 'hidden', transformOrigin: '50% 0%' }}
            >
              <div className="step-stack__curled">
                <Strip step={step} k={0} />
              </div>
              <div
                className="step-stack__flat"
                style={{ visibility: 'hidden' }}
              >
                <Face step={step} />
              </div>
            </div>
          ))}
        </div>

        <ol className="sr-only">
          {steps.map((s, i) => (
            <li key={i}>{s.label}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default StepStack;
