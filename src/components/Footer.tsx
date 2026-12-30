import { useEffect, useRef, useState } from 'react';
import { ASSET_MANIFEST } from '../data/assetManifest';
import { STUDIO_INFO } from '../data/siteContent';
import './Footer.css';

interface FooterProps {
  onOpenCommission: () => void;
}

const STUDIO_MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  STUDIO_INFO.address
)}`;

const ICON_FILL = 'url(#mcm-footer-icon-fade)';

export function Footer({ onOpenCommission }: FooterProps) {
  const logo = ASSET_MANIFEST.brandLogo;
  const footerMainRef = useRef<HTMLDivElement>(null);
  const [footerVisible, setFooterVisible] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    if (footerVisible) return;
    const el = footerMainRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setFooterVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFooterVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [footerVisible]);

  const scrollToTop = () => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="site-footer">
      {/* Shared SVG gradient definition for filled burgundy icons (100% top -> 55% bottom) */}
      <svg
        width="0"
        height="0"
        className="footer-svg-defs"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient
            id="mcm-footer-icon-fade"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor="#651C40" stopOpacity="1" />
            <stop offset="100%" stopColor="#651C40" stopOpacity="0.55" />
          </linearGradient>
        </defs>
      </svg>

      <section
        className="section section--berry cta-band reveal-section"
        aria-labelledby="final-cta-heading"
      >
        {/* Subtle oversized organic curves at ~5-7% opacity */}
        <svg
          className="cta-band__curves"
          viewBox="0 0 1440 420"
          preserveAspectRatio="xMaxYMid slice"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M1120 -60 C980 120, 1020 310, 1260 480 L1500 480 L1500 -60 Z"
            fill="#FFFFFF"
            fillOpacity="0.055"
          />
          <path
            d="M1285 -60 C1150 110, 1185 280, 1410 480 L1500 480 L1500 -60 Z"
            fill="#FFFFFF"
            fillOpacity="0.07"
          />
        </svg>

        <div className="container cta-band__inner">
          <div className="cta-band__copy">
            <h2 id="final-cta-heading" className="cta-band__heading">
              Make a memory
              <span className="cta-band__spark" aria-hidden="true">
                <svg viewBox="0 0 28 24" fill="none">
                  <path
                    d="M4 11L7 3M13 13L20 6M16 19L25 16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <br />
              they can hold.
            </h2>
            <p>
              A favourite photo. A special person. A little keepsake made just
              for them.
            </p>
          </div>

          <div className="cta-band__actions">
            <button
              type="button"
              className="btn btn--on-dark"
              onClick={onOpenCommission}
            >
              Create your mini
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
            <a
              href={STUDIO_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost-on-dark"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2C6.477 2 2 6.145 2 11.259c0 2.91 1.454 5.505 3.727 7.196-.162.825-.594 2.416-.75 2.952a.49.49 0 0 0 .684.572c.996-.444 2.633-1.202 3.314-1.564.96.266 1.978.41 3.025.41 5.523 0 10-4.145 10-9.259C22 6.145 17.523 2 12 2Z" />
              </svg>
              Chat with the studio
              <span className="sr-only">(opens in new tab)</span>
            </a>
          </div>
        </div>
      </section>

      <div
        ref={footerMainRef}
        className={`footer-main${footerVisible ? ' is-visible' : ''}`}
      >
        <div className="container footer-grid">
          <div className="footer-brand">
            {logo.status === 'approved' && logo.localPath ? (
              <img
                src={logo.localPath}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="footer-logo"
                loading="eager"
              />
            ) : (
              <p className="footer-wordmark">MyCuteMini®</p>
            )}
            <p className="footer-tagline">{STUDIO_INFO.tagline}</p>
            <a
              href={STUDIO_MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-link footer-address-link"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill={ICON_FILL}
                className="footer-icon"
                aria-hidden="true"
              >
                <path d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
              </svg>
              <span>{STUDIO_INFO.address}</span>
              <span className="sr-only">(opens in new tab)</span>
            </a>
          </div>

          <nav className="footer-col" aria-label="Footer navigation">
            <h3 className="footer-col__title">Explore</h3>
            <ul className="footer-links">
              <li>
                <a href="#collection">Collection</a>
              </li>
              <li>
                <a href="#process">How it works</a>
              </li>
              <li>
                <a href="#social">Gallery</a>
              </li>
              <li>
                <a href="#story">Our story</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </nav>

          <div className="footer-col">
            <h3 className="footer-col__title">Studio &amp; policies</h3>
            <ul className="footer-links">
              <li>
                <a
                  href={STUDIO_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-icon-link"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill={ICON_FILL}
                    className="footer-icon"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.477 2 2 6.145 2 11.259c0 2.91 1.454 5.505 3.727 7.196-.162.825-.594 2.416-.75 2.952a.49.49 0 0 0 .684.572c.996-.444 2.633-1.202 3.314-1.564.96.266 1.978.41 3.025.41 5.523 0 10-4.145 10-9.259C22 6.145 17.523 2 12 2Z" />
                  </svg>
                  <span>WhatsApp · {STUDIO_INFO.whatsappDisplay}</span>
                  <span className="sr-only">(opens in new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${STUDIO_INFO.secondaryPhone.replace(/\s+/g, '')}`}
                  className="footer-icon-link"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill={ICON_FILL}
                    className="footer-icon"
                    aria-hidden="true"
                  >
                    <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
                  </svg>
                  <span>Phone · {STUDIO_INFO.secondaryPhone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${STUDIO_INFO.tollFree.replace(/\s+/g, '')}`}
                  className="footer-icon-link"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill={ICON_FILL}
                    className="footer-icon"
                    aria-hidden="true"
                  >
                    <path d="M12 3a9 9 0 0 0-9 9v5a3 3 0 0 0 3 3h1a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2H5.07A7.002 7.002 0 0 1 18.93 12H17a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1a3 3 0 0 0 3-3v-5a9 9 0 0 0-9-9Z" />
                  </svg>
                  <span>Toll-free · {STUDIO_INFO.tollFree}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="footer-icon-link"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill={ICON_FILL}
                    className="footer-icon"
                    aria-hidden="true"
                  >
                    <path d="M4 4h16a2 2 0 0 1 2 2v.4l-10 6.25L2 6.4V6a2 2 0 0 1 2-2Zm-2 4.75V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8.75l-9.47 5.92a1 1 0 0 1-1.06 0L2 8.75Z" />
                  </svg>
                  <span>{STUDIO_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_INFO.shippingPolicyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-icon-link"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill={ICON_FILL}
                    className="footer-icon"
                    aria-hidden="true"
                  >
                    <path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6H6Zm7 1.5L18.5 9H13V3.5ZM8 12h8v1.6H8V12Zm0 4h8v1.6H8V16Z" />
                  </svg>
                  <span>Shipping policy</span>
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                  <span className="sr-only">(opens in new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_INFO.collectionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-icon-link"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill={ICON_FILL}
                    className="footer-icon"
                    aria-hidden="true"
                  >
                    <path d="M7 7V6a5 5 0 0 1 10 0v1h3a1 1 0 0 1 1 1v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a1 1 0 0 1 1-1h3Zm2 0h6V6a3 3 0 0 0-6 0v1Z" />
                  </svg>
                  <span>Official shop</span>
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                  <span className="sr-only">(opens in new tab)</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col__title">Stay connected</h3>
            <div className="footer-social-badges">
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-badge"
                aria-label="MyCuteMini on Instagram (opens in new tab)"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
                </svg>
              </a>
              <a
                href={STUDIO_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-badge"
                aria-label="MyCuteMini on WhatsApp (opens in new tab)"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2C6.477 2 2 6.145 2 11.259c0 2.91 1.454 5.505 3.727 7.196-.162.825-.594 2.416-.75 2.952a.49.49 0 0 0 .684.572c.996-.444 2.633-1.202 3.314-1.564.96.266 1.978.41 3.025.41 5.523 0 10-4.145 10-9.259C22 6.145 17.523 2 12 2Z" />
                </svg>
              </a>
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="footer-social-badge"
                aria-label="Email MyCuteMini"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M4 4h16a2 2 0 0 1 2 2v.4l-10 6.25L2 6.4V6a2 2 0 0 1 2-2Zm-2 4.75V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8.75l-9.47 5.92a1 1 0 0 1-1.06 0L2 8.75Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          <p className="footer-pitch-note">
            Unofficial redesign concept for client preview. No live orders or
            payments are processed here.
          </p>
          <button
            type="button"
            className="footer-top-btn"
            onClick={scrollToTop}
          >
            Back to top
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 19V5" />
              <path d="m5 12 7-7 7 7" />
            </svg>
          </button>
        </div>

        <div className="footer-oversized" aria-hidden="true">
          <span className="footer-oversized__text">myCuteMini</span>
        </div>
      </div>
    </footer>
  );
}
