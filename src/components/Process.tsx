import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react';
import { PROCESS_STEPS, STUDIO_INFO } from '../data/siteContent';
import './Process.css';

interface ProcessProps {
  onCreateMini: (triggerElement: HTMLElement) => void;
}

const STEP_ICONS: ReactNode[] = [
  /* 01 Palette */
  <svg key="palette" width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10c1.38 0 2.5-1.12 2.5-2.5 0-.61-.23-1.2-.64-1.67-.08-.1-.13-.21-.13-.33 0-.28.22-.5.5-.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 8 6.5 8 8 8.67 8 9.5 7.33 11 6.5 11zm3-4C8.67 7 8 6.33 8 5.5S8.67 4 9.5 4s1.5.67 1.5 1.5S10.33 7 9.5 7zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 4 14.5 4s1.5.67 1.5 1.5S15.33 7 14.5 7zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 8 17.5 8s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
  </svg>,
  /* 02 Camera */
  <svg key="camera" width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M9.4 4 7.7 6H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-3.7L14.6 4H9.4zM12 17.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9zm0-2.2a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6z" />
  </svg>,
  /* 03 ClipboardCheck */
  <svg key="clipboard" width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 4h-3.18A3 3 0 0 0 13 2h-2a3 3 0 0 0-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-7-0.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-1.2 13.4L7.4 13.5l1.4-1.4 2 2 4.4-4.4 1.4 1.4-5.8 5.8z" />
  </svg>,
  /* 04 Gift */
  <svg key="gift" width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20 7h-1.42A3.48 3.48 0 0 0 19 5.5 3.5 3.5 0 0 0 15.5 2c-1.57 0-2.76.82-3.5 2.02C11.26 2.82 10.07 2 8.5 2A3.5 3.5 0 0 0 5 5.5c0 .54.13 1.05.42 1.5H4c-1.1 0-2 .9-2 2v2c0 .55.45 1 1 1h1v8c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-8h1c.55 0 1-.45 1-1V9c0-1.1-.9-2-2-2zM8.5 4c.83 0 1.5.67 1.5 1.5V7H8.5C7.67 7 7 6.33 7 5.5S7.67 4 8.5 4zm7 0c.83 0 1.5.67 1.5 1.5S16.33 7 15.5 7H14V5.5c0-.83.67-1.5 1.5-1.5zM11 20H6v-8h5v8zm7 0h-5v-8h5v8z" />
  </svg>,
];

export function Process({ onCreateMini }: ProcessProps) {
  return (
    <section
      id="process"
      className="section reveal-section"
      aria-labelledby="process-heading"
    >
      <div className="container">
        <div className="process-layout">
          <div className="process-intro">
            <h2 id="process-heading">From photo to keepsake.</h2>
            <p className="process-subtitle">
              Four simple steps to something truly personal.
            </p>
            <button
              type="button"
              className="btn btn--primary process-cta"
              onClick={(e) => onCreateMini(e.currentTarget)}
            >
              Create your mini
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <ol className="process-list">
            {PROCESS_STEPS.map((step, idx) => {
              const style = {
                '--step-delay': `${idx * 75 + 80}ms`,
              } as CSSProperties;

              return (
                <li
                  key={step.stepNumber}
                  className="process-step"
                  style={style}
                >
                  <span className="process-step__num tabular-nums">
                    {String(step.stepNumber).padStart(2, '0')}
                  </span>
                  <div className="process-step__body">
                    <h3 className="process-step__title">{step.title}</h3>
                    <p className="process-step__desc">{step.description}</p>
                  </div>
                  <span className="process-step__icon" aria-hidden="true">
                    {STEP_ICONS[idx]}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="process-delivery">
          <Clock
            size={18}
            strokeWidth={1.5}
            className="process-delivery__icon"
            aria-hidden="true"
          />
          <div className="process-delivery__content">
            <p className="process-delivery__headline">
              Made to order · Estimated delivery: 6 to 10 weeks
            </p>
            <p className="process-delivery__copy">
              Subject to the production queue. Confirm your required delivery
              date before ordering. Head-sculpt approvals are available for
              applicable premium orders only.
            </p>
            <a
              href={STUDIO_INFO.shippingPolicyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link process-delivery__link"
            >
              <span>Shipping policy</span>
              <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
              <span className="sr-only">(opens in new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
