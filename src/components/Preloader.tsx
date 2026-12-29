import { useEffect, useState } from 'react';
import './Preloader.css';

interface PreloaderProps {
  onComplete: () => void;
}

type Phase = 'loading' | 'dissolving' | 'done';

const FILL_DURATION_MS = 2200;
const DISSOLVE_DURATION_MS = 450;
const MAX_FAILSAFE_MS = 3000;

function shouldSkipPreloader(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [phase, setPhase] = useState<Phase>(() =>
    shouldSkipPreloader() ? 'done' : 'loading'
  );
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (phase === 'done') {
      onComplete();
      return;
    }

    if (phase !== 'loading') return;

    let rafId = 0;

    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / FILL_DURATION_MS);
      // Smooth ease-out curve for natural 0% -> 100% progression
      const eased = 1 - Math.pow(1 - t, 2.4);
      setPercent(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setPercent(100);
        setPhase('dissolving');
      }
    };

    rafId = window.requestAnimationFrame(tick);

    // Failsafe guarantee so the preloader never exceeds ~3s
    const failsafeTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, MAX_FAILSAFE_MS);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(failsafeTimer);
    };
  }, [phase, onComplete]);

  useEffect(() => {
    if (phase !== 'dissolving') return;
    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, DISSOLVE_DURATION_MS);

    return () => window.clearTimeout(doneTimer);
  }, [phase, onComplete]);

  if (phase === 'done') return null;

  return (
    <div
      className={`preloader${phase === 'dissolving' ? ' preloader--dissolving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading MyCuteMini"
    >
      <div className="preloader__backdrop" aria-hidden="true" />

      <div className="preloader__stage">
        <div className="preloader__clay-splash" aria-hidden="true">
          <svg viewBox="0 0 420 280" fill="none">
            <path
              d="M66.4 92.8C91.2 41.6 156.8 18.4 222.5 23.8C291.7 29.5 362.4 61.2 384.2 117.5C405.8 173.4 366.7 236.2 298.4 253.8C231.1 271.1 153.2 252.9 96.4 222.1C43.1 193.2 41.8 143.6 66.4 92.8Z"
              fill="currentColor"
            />
          </svg>
        </div>

        <div className="preloader__lockup">
          <img
            src="/assets/logo-hires.png"
            alt="MyCuteMini — Custom-made replica dolls, 100% handmade"
            width={1408}
            height={704}
            className="preloader__logo"
            decoding="sync"
            onError={() => {
              setPhase('done');
              onComplete();
            }}
          />

          <div className="preloader__loader">
            <div className="preloader__progress" aria-hidden="true">
              <span
                className="preloader__progress-fill"
                style={{ transform: `scaleX(${percent / 100})` }}
              />
            </div>
            <span className="preloader__percent tabular-nums">{percent}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
