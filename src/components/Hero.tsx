import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { HERO_EXHIBITS } from '../data/heroExhibition';
import { formatInr, type ProductCategoryId } from '../data/products';
import { PRESS_ARTICLES } from '../data/siteContent';
import './Hero.css';

interface HeroProps {
  onCustomizeCategory: (categoryId: ProductCategoryId) => void;
  onViewProductDetails: (
    categoryId: ProductCategoryId,
    triggerElement: HTMLElement
  ) => void;
}

// Continuous depth-of-field stops:
// k=0 (d=-1 exiting right): fades to 0, scales down, slight blur
// k=1 (d=0  active):        100% opacity, full scale, sharp
// k=2 (d=1  adjacent):      ~35% opacity, ~82% scale, 2px blur
// k=3..5 (d=2..4 receding): progressively dimmer, smaller, softer
const KX = [0.88, 0.54, 0.28, 0.16, 0.09, 0.04];
const KF = [0.91, 0.94, 0.88, 0.82, 0.77, 0.73];
const KH = [0.76, 0.94, 0.77, 0.63, 0.51, 0.42];
const KB = [2.6, 0, 2.0, 3.5, 5.0, 6.5];
const KO = [0, 1, 0.36, 0.16, 0.05, 0];

const N = HERO_EXHIBITS.length;

function wrap(x: number, n: number): number {
  return ((x % n) + n) % n;
}

function clamp(x: number, a: number, b: number): number {
  return Math.min(b, Math.max(a, x));
}

export function Hero({
  onCustomizeCategory,
  onViewProductDetails,
}: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const pRef = useRef(0);
  const velRef = useRef(0);
  const targetRef = useRef(0);
  const dirtyRef = useRef(true);
  const activeIndexRef = useRef(0);
  const wakeLoopRef = useRef<() => void>(() => {});

  const dragRef = useRef({
    down: false,
    startX: 0,
    startTarget: 0,
    moved: 0,
    wheelTimer: 0,
  });

  const syncActiveIndex = useCallback((nextTarget: number) => {
    const rounded = wrap(Math.round(nextTarget), N);
    if (rounded !== activeIndexRef.current) {
      activeIndexRef.current = rounded;
      setActiveIndex(rounded);
    }
    wakeLoopRef.current();
  }, []);

  const stepTo = useCallback(
    (delta: number) => {
      const next = Math.round(targetRef.current) + delta;
      targetRef.current = next;
      syncActiveIndex(next);
    },
    [syncActiveIndex]
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let lastTime = performance.now();
    let inView = true;

    const paint = () => {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      if (W === 0 || H === 0) return;

      const baseH = H * 0.94;
      const p = pRef.current;

      itemRefs.current.forEach((el, i) => {
        if (!el) return;

        const exhibit = HERO_EXHIBITS[i];
        const baseW = baseH * exhibit.aspectRatio;

        let d = wrap(i - p, N);
        if (d > N - 1) d -= N;

        const k = clamp(d + 1, 0, 5);
        const a = Math.floor(k);
        const b = Math.min(5, a + 1);
        const t = k - a;
        const mix = (arr: number[]) => arr[a] + (arr[b] - arr[a]) * t;

        const h = mix(KH) * H;
        const s = h / baseH;
        const w = h * exhibit.aspectRatio;
        const x = mix(KX) * W - w / 2;
        const y = mix(KF) * H - h;

        el.style.width = `${baseW.toFixed(1)}px`;
        el.style.height = `${baseH.toFixed(1)}px`;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${s.toFixed(4)})`;

        const blurPx = mix(KB);
        el.style.filter = blurPx < 0.15 ? 'none' : `blur(${blurPx.toFixed(2)}px)`;
        el.style.opacity = mix(KO).toFixed(3);
        el.style.zIndex = String(100 - Math.round(d * 10));
      });
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      stage.dataset.animationActive = 'false';
    };

    // Critically damped / minimal-bounce studio spring
    const STIFFNESS = 150;
    const DAMPING = 23;

    const tick = (now: number) => {
      rafId = 0;
      if (!inView) {
        stage.dataset.animationActive = 'false';
        return;
      }

      const dt = Math.min(32, now - lastTime) / 1000 || 0.016;
      lastTime = now;
      const prev = pRef.current;

      if (calm) {
        pRef.current = targetRef.current;
        velRef.current = 0;
      } else {
        const displacement = pRef.current - targetRef.current;
        const accel = -STIFFNESS * displacement - DAMPING * velRef.current;
        velRef.current += accel * dt;
        pRef.current += velRef.current * dt;

        if (
          Math.abs(targetRef.current - pRef.current) < 0.0004 &&
          Math.abs(velRef.current) < 0.002
        ) {
          pRef.current = targetRef.current;
          velRef.current = 0;
        }
      }

      if (pRef.current !== prev || dirtyRef.current) {
        dirtyRef.current = false;
        paint();
      }

      const needsMoreFrames =
        pRef.current !== targetRef.current ||
        Math.abs(velRef.current) >= 0.002 ||
        dirtyRef.current;

      if (needsMoreFrames && inView) {
        stage.dataset.animationActive = 'true';
        rafId = window.requestAnimationFrame(tick);
      } else {
        stage.dataset.animationActive = 'false';
      }
    };

    const startLoop = () => {
      if (!inView || rafId !== 0) return;
      lastTime = performance.now();
      stage.dataset.animationActive = 'true';
      rafId = window.requestAnimationFrame(tick);
    };

    wakeLoopRef.current = startLoop;

    const handleResize = () => {
      dirtyRef.current = true;
      startLoop();
    };
    window.addEventListener('resize', handleResize);

    const observer =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) return;
              inView = entry.isIntersecting;
              if (inView) {
                if (
                  pRef.current !== targetRef.current ||
                  Math.abs(velRef.current) >= 0.002 ||
                  dirtyRef.current
                ) {
                  startLoop();
                }
              } else {
                stopLoop();
              }
            },
            { threshold: 0.01 }
          )
        : null;
    observer?.observe(stage);

    paint();
    stage.dataset.animationActive = 'false';

    return () => {
      wakeLoopRef.current = () => {};
      stopLoop();
      observer?.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Horizontal-only wheel support (never hijacks vertical page scrolling)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const drag = dragRef.current;

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      targetRef.current += clamp(e.deltaX, -120, 120) / 360;
      syncActiveIndex(targetRef.current);

      window.clearTimeout(drag.wheelTimer);
      drag.wheelTimer = window.setTimeout(() => {
        targetRef.current = Math.round(targetRef.current);
        syncActiveIndex(targetRef.current);
      }, 150);
    };

    stage.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      stage.removeEventListener('wheel', handleWheel);
      window.clearTimeout(drag.wheelTimer);
    };
  }, [syncActiveIndex]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    const stage = stageRef.current;
    if (!stage) return;

    dragRef.current.down = true;
    dragRef.current.startX = e.clientX;
    dragRef.current.startTarget = targetRef.current;
    dragRef.current.moved = 0;
    stage.setPointerCapture(e.pointerId);
    stage.classList.add('is-dragging');
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.down || !stageRef.current) return;
    const pull = Math.max(140, stageRef.current.clientWidth * 0.24);
    const dx = e.clientX - dragRef.current.startX;
    dragRef.current.moved = Math.max(dragRef.current.moved, Math.abs(dx));
    targetRef.current = dragRef.current.startTarget + dx / pull;
    syncActiveIndex(targetRef.current);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.down || !stageRef.current) return;
    dragRef.current.down = false;
    stageRef.current.classList.remove('is-dragging');

    if (dragRef.current.moved < 6) {
      const hit = document
        .elementsFromPoint(e.clientX, e.clientY)
        .find((el) => el.classList?.contains('hero-exhibit__item')) as
        | HTMLElement
        | undefined;

      if (hit?.dataset.index !== undefined) {
        const clickedIdx = Number(hit.dataset.index);
        const d = Math.round(wrap(clickedIdx - targetRef.current, N));
        if (d > 0 && d < N) {
          targetRef.current = Math.round(targetRef.current) + d;
          syncActiveIndex(targetRef.current);
        }
      }
    } else {
      targetRef.current = Math.round(targetRef.current);
      syncActiveIndex(targetRef.current);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepTo(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepTo(-1);
    }
  };

  const activeItem = HERO_EXHIBITS[activeIndex];

  return (
    <section className="hero-exhibition room-snap" aria-labelledby="hero-heading">
      <div className="hero-exhibition__inner">
        {/* Left panel — Stationary Brand Messaging */}
        <div className="hero-story hero-animate">
          <p className="hero-story__eyebrow">Handcrafted for you</p>
          <h1 id="hero-heading" className="hero-story__title">
            Your moments.
            <br />
            Made miniature.
          </h1>
          <p className="hero-story__desc">
            Turn your favourite photos into handcrafted, personalised miniatures.
          </p>

          <a href="#collection" className="text-link hero-story__explore">
            Explore the collection
            <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>

        {/* Middle panel — Perspective Miniature Exhibition */}
        <div className="hero-showcase hero-animate--delayed">
          <div
            ref={stageRef}
            className="hero-stage"
            role="region"
            aria-roledescription="carousel"
            aria-label="Miniature figurine exhibition. Drag, swipe, or use left and right arrow keys to browse."
            tabIndex={0}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
          >
            {HERO_EXHIBITS.map((item, i) => (
              <div
                key={item.id}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                data-index={i}
                className={`hero-exhibit__item ${i === activeIndex ? 'is-active' : ''}`}
                aria-hidden={i !== activeIndex}
              >
                <img
                  src={item.imagePath}
                  alt={item.imageAlt}
                  width={item.width}
                  height={item.height}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                  draggable={false}
                />
              </div>
            ))}
          </div>

          <div className="hero-controls" aria-label="Exhibition controls">
            <div className="hero-controls__nav">
              <button
                type="button"
                className="hero-controls__btn"
                aria-label="Previous miniature"
                onClick={() => stepTo(-1)}
              >
                <ChevronLeft size={18} strokeWidth={1.5} aria-hidden="true" />
              </button>

              <span className="hero-controls__index tabular-nums" aria-live="polite">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(N).padStart(2, '0')}
              </span>

              <button
                type="button"
                className="hero-controls__btn"
                aria-label="Next miniature"
                onClick={() => stepTo(1)}
              >
                <ChevronRight size={18} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
            <p className="hero-controls__hint">Drag to explore</p>
          </div>
        </div>

        {/* Right panel — Integrated Editorial Product Specifications */}
        <aside
          className="hero-specs hero-animate--delayed"
          aria-label="Selected miniature specifications"
          aria-live="polite"
        >
          <div key={activeItem.id} className="hero-specs__inner">
            <p className="hero-specs__collection">{activeItem.collectionName}</p>
            <h2 className="hero-specs__title">{activeItem.title}</h2>
            <p className="hero-specs__desc">{activeItem.description}</p>

            <div className="hero-specs__price-block">
              <span className="hero-specs__price-label">Starting from</span>
              <span className="hero-specs__price tabular-nums">
                {formatInr(activeItem.startingPriceInr)}
              </span>
            </div>

            <dl className="hero-specs__list">
              <div className="hero-specs__row">
                <dt>Size</dt>
                <dd>{activeItem.sizes}</dd>
              </div>
              <div className="hero-specs__row">
                <dt>Characters</dt>
                <dd>{activeItem.characters}</dd>
              </div>
              <div className="hero-specs__row">
                <dt>Craft</dt>
                <dd>{activeItem.craftsmanship}</dd>
              </div>
              <div className="hero-specs__row">
                <dt>Material</dt>
                <dd>{activeItem.material}</dd>
              </div>
            </dl>

            <div className="hero-specs__actions">
              <button
                type="button"
                className="btn btn--primary hero-specs__cta"
                onClick={() => onCustomizeCategory(activeItem.categoryId)}
              >
                Customise yours
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="text-link hero-specs__details"
                onClick={(e) =>
                  onViewProductDetails(activeItem.categoryId, e.currentTarget)
                }
              >
                View full details
              </button>
            </div>
          </div>
        </aside>
      </div>

      <div className="hero-bottom hero-animate--delayed">
        <div className="hero-press" aria-labelledby="hero-press-heading">
          <p id="hero-press-heading" className="hero-press__eyebrow">
            As featured in
          </p>
          <ul className="hero-press__list">
            {PRESS_ARTICLES.map((article) => (
              <li key={article.url}>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-press__link"
                >
                  <span className="hero-press__masthead">
                    {article.publication}
                  </span>
                  <span className="hero-press__year tabular-nums">
                    {article.year}
                  </span>
                  <ExternalLink
                    size={12}
                    strokeWidth={1.5}
                    className="hero-press__icon"
                    aria-hidden="true"
                  />
                  <span className="sr-only">
                    Read {article.publication} ({article.year}) article (opens in
                    new tab)
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <a
          href="#collection"
          className="hero__scroll-cue"
          aria-label="Scroll down to explore the collection"
        >
          <span>Scroll to explore</span>
          <ArrowDown size={15} strokeWidth={1.5} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
