import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Play,
  X,
} from 'lucide-react';
import { ASSET_MANIFEST } from '../data/assetManifest';
import {
  SOCIAL_GALLERY,
  STUDIO_INFO,
  type SocialGalleryItem,
} from '../data/siteContent';
import './SocialGallery.css';

const STORY_META: Record<string, { title: string; category: string }> = {
  'ig-1': {
    title: 'A keepsake for two',
    category: 'Couple miniature',
  },
  'ig-2': {
    title: 'A wedding to remember',
    category: 'Wedding miniature',
  },
  'ig-3': {
    title: 'A proud achievement',
    category: 'Milestone miniature',
  },
  'ig-4': {
    title: 'Bridal elegance in clay',
    category: 'Bridal miniature',
  },
  'ig-5': {
    title: 'Anniversary on a heart base',
    category: 'Anniversary miniature',
  },
  'ig-6': {
    title: 'Traditional silk in detail',
    category: 'Traditional miniature',
  },
  'ig-7': {
    title: 'A playful best friend',
    category: 'Pet miniature',
  },
};

export function SocialGallery() {
  const trackRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [activeReel, setActiveReel] = useState<SocialGalleryItem | null>(null);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft < maxScroll - 8);
    if (maxScroll <= 0) {
      setScrollProgress(1);
    } else {
      setScrollProgress(Math.min(1, Math.max(0, el.scrollLeft / maxScroll)));
    }
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  useEffect(() => {
    if (!activeReel) return;

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveReel(null);
        window.setTimeout(() => lastTriggerRef.current?.focus(), 20);
      }
    };

    window.addEventListener('keydown', handleEsc);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [activeReel]);

  const closeLightbox = () => {
    setActiveReel(null);
    window.setTimeout(() => lastTriggerRef.current?.focus(), 20);
  };

  const scrollByStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const step = Math.max(280, Math.round(el.clientWidth * 0.68));
    el.scrollBy({
      left: direction * step,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollByStep(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollByStep(-1);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);

    const onMove = (moveEvent: PointerEvent) => {
      const state = dragStateRef.current;
      if (!state.active) return;
      const dx = moveEvent.clientX - state.startX;
      if (Math.abs(dx) > 5) {
        state.moved = true;
      }
      el.scrollLeft = state.startScrollLeft - dx;
    };

    const onUp = () => {
      dragStateRef.current.active = false;
      setIsDragging(false);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onUp, { passive: true });
  };

  const handleCardInteract = (e: React.MouseEvent<HTMLElement>) => {
    if (dragStateRef.current.moved) {
      e.preventDefault();
      dragStateRef.current.moved = false;
      return true;
    }
    return false;
  };

  const progressPercent = Math.round(30 + scrollProgress * 70);
  const activeMeta = activeReel
    ? (STORY_META[activeReel.id] ?? {
        title: activeReel.caption,
        category: 'Instagram reel',
      })
    : null;
  const activeAsset = activeReel ? ASSET_MANIFEST[activeReel.assetId] : null;

  return (
    <section
      id="social"
      className="section reveal-section"
      aria-labelledby="social-heading"
    >
      <div className="container">
        <div className="social-header">
          <div className="section-intro">
            <h2 id="social-heading">Little stories, big feelings.</h2>
            <p className="section-intro__copy">
              Real people. Real memories. Handcrafted minis.
            </p>
          </div>

          <a
            href={STUDIO_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link social-ig-link"
          >
            <span>Instagram</span>
            <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
            <span className="sr-only">(opens in new tab)</span>
          </a>
        </div>

        <div
          ref={trackRef}
          className={`social-track${isDragging ? ' is-dragging' : ''}`}
          data-cursor="drag"
          tabIndex={0}
          role="region"
          aria-label="Instagram studio gallery. Drag or use left and right arrow keys to scroll."
          onScroll={updateScrollState}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
        >
          {SOCIAL_GALLERY.map((item) => {
            const asset = ASSET_MANIFEST[item.assetId];
            const isReel = item.postUrl.includes('/reel/');
            const meta = STORY_META[item.id] ?? {
              title: item.caption,
              category: isReel ? 'Instagram reel' : 'Handcrafted mini',
            };

            const cardContent = (
              <>
                <div className="social-card__media">
                  <img
                    src={asset?.localPath ?? ''}
                    alt={asset?.alt ?? item.caption}
                    width={asset?.width ?? 1024}
                    height={asset?.height ?? 1536}
                    loading="eager"
                    decoding="async"
                    className="social-card__img"
                  />
                  {isReel && (
                    <span className="social-card__play" aria-hidden="true">
                      <Play
                        size={14}
                        strokeWidth={1.75}
                        fill="currentColor"
                      />
                    </span>
                  )}
                </div>

                <div className="social-card__meta">
                  <h3 className="social-card__title">{meta.title}</h3>
                  <p className="social-card__category">{meta.category}</p>
                </div>
              </>
            );

            return (
              <article key={item.id} className="social-card">
                {isReel ? (
                  <button
                    type="button"
                    className="social-card__trigger"
                    onClick={(e) => {
                      if (handleCardInteract(e)) return;
                      lastTriggerRef.current = e.currentTarget;
                      setActiveReel(item);
                    }}
                    aria-label={`${meta.title} — Open reel preview`}
                  >
                    {cardContent}
                  </button>
                ) : (
                  <a
                    href={item.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    draggable={false}
                    className="social-card__trigger"
                    onClick={handleCardInteract}
                    aria-label={`${meta.title} — View on Instagram (opens in new tab)`}
                  >
                    {cardContent}
                  </a>
                )}
              </article>
            );
          })}
        </div>

        <div className="social-controls-bar">
          <div className="social-progress" aria-hidden="true">
            <span
              className="social-progress__fill"
              style={{ transform: `scaleX(${progressPercent / 100})` }}
            />
          </div>

          <div className="social-controls" aria-label="Gallery navigation">
            <button
              type="button"
              className="social-arrow"
              aria-label="Previous gallery items"
              disabled={!canScrollPrev}
              onClick={() => scrollByStep(-1)}
            >
              <ArrowLeft size={16} strokeWidth={1.6} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="social-arrow"
              aria-label="Next gallery items"
              disabled={!canScrollNext}
              onClick={() => scrollByStep(1)}
            >
              <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {activeReel && activeMeta && (
        <div
          className="social-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="social-lightbox-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <div className="social-lightbox__panel">
            <div className="social-lightbox__head">
              <div>
                <p className="social-lightbox__eyebrow">
                  {activeMeta.category}
                </p>
                <h3
                  id="social-lightbox-title"
                  className="social-lightbox__title"
                >
                  {activeMeta.title}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="social-lightbox__close"
                aria-label="Close reel preview"
                onClick={closeLightbox}
              >
                <X size={20} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            {activeAsset?.localPath && (
              <div className="social-lightbox__media">
                <img
                  src={activeAsset.localPath}
                  alt={activeAsset.alt}
                  width={activeAsset.width}
                  height={activeAsset.height}
                />
              </div>
            )}

            <div className="social-lightbox__foot">
              <p className="social-lightbox__note">
                Watch the full video reel on MyCuteMini’s official Instagram.
              </p>
              <a
                href={activeReel.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <span>View original Instagram post</span>
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                <span className="sr-only">(opens in new tab)</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
