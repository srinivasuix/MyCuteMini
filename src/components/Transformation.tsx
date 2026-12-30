import { useCallback, useRef, useState } from 'react';
import { ArrowRight, ChevronsLeftRight } from 'lucide-react';
import './Transformation.css';

interface TransformationProps {
  onCreateMini: (triggerElement: HTMLElement) => void;
}

export function Transformation({ onCreateMini }: TransformationProps) {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, Math.round(next * 10) / 10)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const el = sliderRef.current;
    if (!el) return;
    setIsDragging(true);
    el.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - step));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + step));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(100);
    }
  };

  return (
    <section
      id="transformation"
      className="section section--blush reveal-section"
      aria-labelledby="transformation-heading"
    >
      <div className="container transformation-wrap">
        <div className="transformation-header">
          <h2 id="transformation-heading">From your photo to your forever.</h2>
          <p className="transformation-header__desc">
            See how a meaningful moment becomes a handcrafted keepsake.
          </p>
        </div>

        <div
          ref={sliderRef}
          className={`compare-slider${isDragging ? ' is-dragging' : ''}`}
          role="slider"
          tabIndex={0}
          aria-label="Compare original customer photograph with finished handcrafted miniature"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${Math.round(position)}% original photo visible`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
        >
          <img
            src="/assets/compare-after.jpg"
            alt="Five finished handcrafted MyCuteMini figurines matching the customer photographs"
            width={1774}
            height={887}
            loading="eager"
            draggable={false}
            className="compare-slider__img compare-slider__img--after"
          />

          <div
            className="compare-slider__before-clip"
            style={{
              clipPath: `inset(0 ${(100 - position).toFixed(2)}% 0 0)`,
            }}
          >
            <img
              src="/assets/compare-before.jpg"
              alt="Five original customer reference photographs side by side"
              width={1774}
              height={887}
              loading="eager"
              draggable={false}
              className="compare-slider__img compare-slider__img--before"
            />
          </div>

          <span className="compare-slider__label compare-slider__label--left">
            Original photo
          </span>
          <span className="compare-slider__label compare-slider__label--right">
            Handcrafted miniature
          </span>

          <div
            className="compare-slider__divider"
            style={{ left: `${position}%` }}
            aria-hidden="true"
          >
            <span className="compare-slider__handle">
              <ChevronsLeftRight size={18} strokeWidth={1.75} />
            </span>
          </div>
        </div>

        <div className="transformation-cta-wrap">
          <button
            type="button"
            className="btn btn--primary"
            onClick={(e) => onCreateMini(e.currentTarget)}
          >
            Create your mini
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
