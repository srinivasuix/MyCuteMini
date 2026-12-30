import { useState } from 'react';
import { ExternalLink, MessageCircle, Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS, STUDIO_INFO } from '../data/siteContent';
import './FAQ.css';

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="section section--blush reveal-section"
      aria-labelledby="faq-heading"
    >
      <div className="container">
        <div className="faq-layout">
          <div className="faq-intro">
            <h2 id="faq-heading">A few little questions.</h2>
            <p className="faq-intro__copy">
              Questions on timelines, photos, sizing, and shipping.
            </p>
            <div className="faq-contact">
              <p className="faq-contact__label">Still have a question?</p>
              <a
                href={STUDIO_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link faq-contact__link"
              >
                <MessageCircle
                  size={16}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>Ask the studio on WhatsApp</span>
                <span className="sr-only">(opens in new tab)</span>
              </a>
            </div>
          </div>

          <div className="faq-list">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const btnId = `faq-btn-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`faq-item${isOpen ? ' is-open' : ''}`}
                >
                  <h3 className="faq-item__heading">
                    <button
                      id={btnId}
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                    >
                      <span className="faq-trigger__question">
                        {item.question}
                      </span>
                      <span className="faq-trigger__icon" aria-hidden="true">
                        {isOpen ? (
                          <Minus size={18} strokeWidth={1.75} />
                        ) : (
                          <Plus size={18} strokeWidth={1.75} />
                        )}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    aria-hidden={!isOpen}
                    className={`faq-panel${isOpen ? ' faq-panel--open' : ''}`}
                  >
                    <div className="faq-panel__inner">
                      <p className="faq-panel__answer">{item.answer}</p>
                      {item.linkUrl && item.linkLabel && (
                        <a
                          href={item.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isOpen ? undefined : -1}
                          className="text-link faq-panel__link"
                        >
                          {item.linkLabel}
                          <ExternalLink
                            size={14}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span className="sr-only">(opens in new tab)</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
