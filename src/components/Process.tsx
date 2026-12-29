import type { CSSProperties } from 'react';
import { Camera, ClipboardCheck, Clock, ExternalLink, Package, Palette } from 'lucide-react';
import { PROCESS_STEPS, STUDIO_INFO } from '../data/siteContent';
import './Process.css';

interface ProcessProps {
  onCreateMini: (triggerElement: HTMLElement) => void;
}

const STEP_ICONS = [Palette, Camera, ClipboardCheck, Package];

export function Process({ onCreateMini }: ProcessProps) {
  return (
    <section
      id="process"
      className="section reveal-section room-snap"
      aria-labelledby="process-heading"
    >
      <div className="container">
        <div className="section-intro process-intro">
          <h2 id="process-heading">From photo to keepsake.</h2>
          <p className="process-subtitle">
            Four simple steps to something truly personal.
          </p>
        </div>

        <div className="process-timeline-wrap">
          <span className="process-timeline__line" aria-hidden="true" />
          <ol className="process-timeline">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = STEP_ICONS[idx] ?? Palette;
              const style = {
                '--step-delay': `${idx * 90 + 120}ms`,
              } as CSSProperties;

              return (
                <li
                  key={step.stepNumber}
                  className="process-step"
                  style={style}
                >
                  <div className="process-step__rail">
                    <span className="process-step__icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.5} />
                    </span>
                  </div>
                  <div className="process-step__body">
                    <span className="process-step__num tabular-nums">
                      Step {step.stepNumber}
                    </span>
                    <h3 className="process-step__title">{step.title}</h3>
                    <p className="process-step__desc">{step.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="process-info-row">
          <Clock
            size={18}
            strokeWidth={1.5}
            className="process-info-row__icon"
            aria-hidden="true"
          />
          <div className="process-info-row__content">
            <p className="process-info-row__text">
              Made to order. Estimated delivery is{' '}
              <strong>6–10 weeks</strong> depending on the production queue —
              please confirm your required date before ordering. Head-sculpt
              approvals are available for applicable premium orders only.
            </p>
            <a
              href={STUDIO_INFO.shippingPolicyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link process-info-row__link"
            >
              Read official shipping policy
              <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
              <span className="sr-only">(opens in new tab)</span>
            </a>
          </div>
        </div>

        <div className="process-cta-wrap">
          <button
            type="button"
            className="btn btn--primary"
            onClick={(e) => onCreateMini(e.currentTarget)}
          >
            Create your mini
          </button>
        </div>
      </div>
    </section>
  );
}
