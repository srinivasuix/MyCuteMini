import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Play } from 'lucide-react';
import { ASSET_MANIFEST } from '../data/assetManifest';
import { SOCIAL_GALLERY, STUDIO_INFO } from '../data/siteContent';
import { AssetFrame } from './AssetFrame';
import './SocialGallery.css';

export function SocialGallery() {
  const trackRef = useRef<HTMLDivElement>(null);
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

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft < maxScroll - 8);
    if (maxScroll <= 0) {
      setScrollProgress(1);
    } else {
      const ratio = el.scrollLeft / maxScroll;
      setScrollProgress(Math.min(1, Math.max(0, ratio)));
    }
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const step = Math.max(280, Math.round(el.clientWidth * 0.65));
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

  const handleCardClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (dragStateRef.current.moved) {
      e.preventDefault();
      dragStateRef.current.moved = false;
    }
  };

  // Show progress bar starting at ~35% width and filling to 100% as user scrolls
  const progressPercent = Math.round(35 + scrollProgress * 65);

  return (
    <section
      id="social"
      className="section reveal-section room-snap"
      aria-labelledby="social-heading"
    >
      <div className="container">
        <div className="social-header">
          <div className="section-intro">
            <h2 id="social-heading">Little stories, big feelings.</h2>
            <p className="section-intro__copy">
              Personal moments, made miniature.
            </p>
          </div>

          <div className="social-controls" aria-label="Gallery navigation">
            <button
              type="button"
              className="social-arrow"
              aria-label="Previous gallery items"
              disabled={!canScrollPrev}
              onClick={() => scrollByStep(-1)}
            >
              <ChevronLeft size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="social-arrow"
              aria-label="Next gallery items"
              disabled={!canScrollNext}
              onClick={() => scrollByStep(1)}
            >
              <ChevronRight size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className={`social-track-wrap${canScrollNext ? ' has-trailing-fade' : ''}`}
        >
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
              const isReel = item.postUrl.includes('/reel/');
              return (
                <article key={item.id} className="social-card">
                  <a
                    href={item.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    draggable={false}
                    className="social-card__anchor"
                    onClick={handleCardClick}
                    aria-label={`${item.caption} — ${
                      isReel ? 'Watch reel on Instagram' : 'View post on Instagram'
                    } (opens in new tab)`}
                  >
                    <div className="social-card__media">
                      <AssetFrame asset={ASSET_MANIFEST[item.assetId]} />
                      {isReel && (
                        <span className="social-card__reel-badge" aria-hidden="true">
                          <Play size={13} strokeWidth={1.75} fill="currentColor" />
                        </span>
                      )}
                    </div>
                    <p className="social-card__caption">{item.caption}</p>
                  </a>
                </article>
              );
            })}
          </div>
        </div>

        <div className="social-progress" aria-hidden="true">
          <span
            className="social-progress__fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="social-footer">
          <a
            href={STUDIO_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--secondary"
          >
            Explore more on Instagram.
            <ExternalLink size={16} strokeWidth={1.5} aria-hidden="true" />
            <span className="sr-only">(opens in new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
