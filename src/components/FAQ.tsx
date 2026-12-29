import { useEffect, useRef } from 'react';
import { ExternalLink, MessageCircle } from 'lucide-react';
import { FAQ_ITEMS, STUDIO_INFO, type FaqItem } from '../data/siteContent';
import './FAQ.css';

const FAQ_CATEGORIES: Record<string, string> = {
  cost: 'Pricing // Starting Rates',
  timeline: 'Timeline // Handcrafted',
  photos: 'Photos // Reference Guide',
  customise: 'Details // Pose & Attire',
  approval: 'Approvals // Head Sculpt',
  international: 'Shipping // Worldwide',
  returns: 'Policies // Made to Order',
  different: 'Bespoke // Bulk & Custom',
};

function FaqCard({
  item,
  index,
  isDuplicate = false,
}: {
  item: FaqItem;
  index: number;
  isDuplicate?: boolean;
}) {
  const num = String(index + 1).padStart(2, '0');
  const category = FAQ_CATEGORIES[item.id] ?? 'Studio // FAQ';

  return (
    <article
      className="faq-marquee__card"
      aria-hidden={isDuplicate ? 'true' : undefined}
    >
      <div className="faq-marquee__meta">
        <span className="faq-marquee__dot" aria-hidden="true" />
        <span className="faq-marquee__label tabular-nums">
          {num} · {category}
        </span>
      </div>

      <h3 className="faq-marquee__question">{item.question}</h3>
      <p className="faq-marquee__answer">{item.answer}</p>

      {item.linkUrl && item.linkLabel && (
        <a
          href={item.linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isDuplicate ? -1 : undefined}
          className="text-link faq-marquee__link"
        >
          {item.linkLabel}
          <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
          <span className="sr-only">(opens in new tab)</span>
        </a>
      )}
    </article>
  );
}

export function FAQ() {
  const topRow = FAQ_ITEMS.slice(0, 4);
  const bottomRow = FAQ_ITEMS.slice(4);
  const topViewportRef = useRef<HTMLDivElement>(null);
  const bottomViewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewports = [topViewportRef.current, bottomViewportRef.current].filter(
      (el): el is HTMLDivElement => Boolean(el)
    );
    if (viewports.length === 0 || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-offscreen', !entry.isIntersecting);
        });
      },
      { threshold: 0.01 }
    );

    viewports.forEach((vp) => observer.observe(vp));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="faq"
      className="section section--blush reveal-section"
      aria-labelledby="faq-heading"
    >
      <div className="container">
        <div className="faq-header">
          <div className="faq-header__left">
            <p className="faq-header__eyebrow">
              <span className="faq-marquee__dot" aria-hidden="true" />
              <span>Before you order</span>
            </p>
            <h2 id="faq-heading">A few little questions.</h2>
          </div>

          <div className="faq-header__right">
            <p className="faq-header__copy">
              Everything you need to know before creating your mini.
            </p>
            <a
              href={STUDIO_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link faq-header__contact"
            >
              <MessageCircle size={15} strokeWidth={1.5} aria-hidden="true" />
              <span>Ask the studio on WhatsApp</span>
              <span className="sr-only">(opens in new tab)</span>
            </a>
          </div>
        </div>
      </div>

      <div
        className="faq-marquee-stage"
        role="region"
        aria-label="Frequently asked questions"
      >
        {/* Row 1: scrolls left */}
        <div
          ref={topViewportRef}
          className="faq-marquee__viewport is-offscreen"
        >
          <div className="faq-marquee__track faq-marquee__track--left">
            {topRow.map((item, idx) => (
              <FaqCard key={item.id} item={item} index={idx} />
            ))}
            {topRow.map((item, idx) => (
              <FaqCard
                key={`${item.id}-dup`}
                item={item}
                index={idx}
                isDuplicate
              />
            ))}
          </div>
        </div>

        {/* Row 2: scrolls right */}
        <div
          ref={bottomViewportRef}
          className="faq-marquee__viewport is-offscreen"
        >
          <div className="faq-marquee__track faq-marquee__track--right">
            {bottomRow.map((item, idx) => (
              <FaqCard key={item.id} item={item} index={idx + 4} />
            ))}
            {bottomRow.map((item, idx) => (
              <FaqCard
                key={`${item.id}-dup`}
                item={item}
                index={idx + 4}
                isDuplicate
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
