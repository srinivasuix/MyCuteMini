import {
  ArrowRight,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShoppingBag,
} from 'lucide-react';
import { ASSET_MANIFEST } from '../data/assetManifest';
import { STUDIO_INFO } from '../data/siteContent';
import './Footer.css';

interface FooterProps {
  onOpenCommission: () => void;
}

const STUDIO_MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  STUDIO_INFO.address
)}`;

export function Footer({ onOpenCommission }: FooterProps) {
  const logo = ASSET_MANIFEST.brandLogo;

  return (
    <footer className="site-footer">
      <section
        className="section section--berry cta-band reveal-section"
        aria-labelledby="final-cta-heading"
      >
        <div className="container cta-band__inner">
          <div className="cta-band__copy">
            <h2 id="final-cta-heading">Make a memory they can hold.</h2>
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
              <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <a
              href={STUDIO_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost-on-dark"
            >
              <MessageCircle size={17} strokeWidth={1.5} aria-hidden="true" />
              Chat with the studio
              <span className="sr-only">(opens in new tab)</span>
            </a>
          </div>
        </div>
      </section>

      <div className="footer-main">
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
              <MapPin
                size={15}
                strokeWidth={1.5}
                className="footer-icon"
                aria-hidden="true"
              />
              <span>{STUDIO_INFO.address}</span>
              <span className="sr-only">(opens in new tab)</span>
            </a>
            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-link footer-social-link"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="footer-icon"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>@mycutemini</span>
              <span className="sr-only"> on Instagram (opens in new tab)</span>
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
                  <MessageCircle
                    size={15}
                    strokeWidth={1.5}
                    className="footer-icon"
                    aria-hidden="true"
                  />
                  <span>WhatsApp · {STUDIO_INFO.whatsappDisplay}</span>
                  <span className="sr-only">(opens in new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${STUDIO_INFO.secondaryPhone.replace(/\s+/g, '')}`}
                  className="footer-icon-link"
                >
                  <Phone
                    size={15}
                    strokeWidth={1.5}
                    className="footer-icon"
                    aria-hidden="true"
                  />
                  <span>Phone · {STUDIO_INFO.secondaryPhone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${STUDIO_INFO.tollFree.replace(/\s+/g, '')}`}
                  className="footer-icon-link"
                >
                  <Phone
                    size={15}
                    strokeWidth={1.5}
                    className="footer-icon"
                    aria-hidden="true"
                  />
                  <span>Toll-free · {STUDIO_INFO.tollFree}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="footer-icon-link"
                >
                  <Mail
                    size={15}
                    strokeWidth={1.5}
                    className="footer-icon"
                    aria-hidden="true"
                  />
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
                  <FileText
                    size={15}
                    strokeWidth={1.5}
                    className="footer-icon"
                    aria-hidden="true"
                  />
                  <span>Shipping policy</span>
                  <ExternalLink
                    size={12}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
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
                  <ShoppingBag
                    size={15}
                    strokeWidth={1.5}
                    className="footer-icon"
                    aria-hidden="true"
                  />
                  <span>Official shop</span>
                  <ExternalLink
                    size={12}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="sr-only">(opens in new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="container footer-bottom">
          <p className="footer-pitch-note">
            Unofficial homepage redesign concept prepared for client
            demonstration. No live orders, uploads, or payments are processed on
            this preview.
          </p>
        </div>
      </div>
    </footer>
  );
}
