import { useEffect, useRef } from 'react';
import { CheckCircle2, Globe, Headphones, Package } from 'lucide-react';
import './BrandTrust.css';

const TRUST_PILLARS = [
  {
    id: 'support',
    Icon: Headphones,
    title: 'Studio support',
    description:
      'Reach the Chennai studio via WhatsApp, phone, or info@mycutemini.in.',
  },
  {
    id: 'delivery',
    Icon: Package,
    title: 'Made to order',
    description:
      'Published delivery guidance is 6–10 weeks depending on the production queue.',
  },
  {
    id: 'approval',
    Icon: CheckCircle2,
    title: 'Head-sculpt approval',
    description:
      'Head-sculpt approvals are available for applicable premium orders.',
  },
  {
    id: 'worldwide',
    Icon: Globe,
    title: 'Worldwide shipping',
    description:
      'Handcrafted in Chennai since 2014 with domestic and international delivery.',
  },
] as const;

const RIBBON_ITEMS = [
  'MyCuteMini®',
  '100% Handmade',
  'Custom-Made Replica Dolls',
  'Since 2014',
];

function RibbonTrack({
  items,
  direction,
  variant,
}: {
  items: string[];
  direction: 'left' | 'right';
  variant: 'front' | 'back';
}) {
  return (
    <div
      className={`brand-ribbon brand-ribbon--${variant}`}
      aria-hidden="true"
    >
      <div className={`brand-ribbon__track brand-ribbon__track--${direction}`}>
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} className="brand-ribbon__group">
            {items.map((label, idx) => (
              <span key={`${copy}-${idx}`} className="brand-ribbon__item">
                <span className="brand-ribbon__dot" />
                <span>{label}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function BrandTrust() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        el.classList.toggle('is-offscreen', !entry.isIntersecting);
      },
      { threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="brand-trust"
      className="brand-trust is-offscreen"
      aria-label="Studio assurances"
    >
      <div className="brand-ribbons" aria-hidden="true">
        <RibbonTrack items={RIBBON_ITEMS} direction="right" variant="back" />
        <RibbonTrack items={RIBBON_ITEMS} direction="left" variant="front" />
      </div>

      <div className="container">
        <div className="trust-grid">
          {TRUST_PILLARS.map(({ id, Icon, title, description }) => (
            <div key={id} className="trust-item">
              <div className="trust-item__icon" aria-hidden="true">
                <Icon size={24} strokeWidth={1.6} />
              </div>
              <div className="trust-item__body">
                <h3 className="trust-item__title">{title}</h3>
                <p className="trust-item__desc">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
