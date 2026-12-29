import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSET_MANIFEST } from '../data/assetManifest';
import './Header.css';

const NAV_LINKS = [
  { label: 'Collection', href: '#collection' },
  { label: 'How it works', href: '#process' },
  { label: 'Gallery', href: '#social' },
  { label: 'Our story', href: '#story' },
];

interface HeaderProps {
  hideLogo?: boolean;
  onOpenCommission: () => void;
}

export function Header({ hideLogo = false, onOpenCommission }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!drawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen]);

  const handleNavClick = () => {
    setDrawerOpen(false);
  };

  const logo = ASSET_MANIFEST.brandLogo;

  return (
    <header className="site-header" id="top">
      <div className="container site-header__inner">
        <a
          href="#top"
          className={`site-header__brand ${hideLogo ? 'site-header__brand--hidden' : ''}`}
          aria-label="MyCuteMini home"
        >
          {logo.status === 'approved' && logo.localPath ? (
            <img
              id="header-brand-logo"
              src={logo.localPath}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              className="site-header__logo"
              decoding="sync"
            />
          ) : (
            <span id="header-brand-logo" className="site-header__wordmark">
              MyCuteMini<span className="site-header__reg" aria-hidden="true">®</span>
            </span>
          )}
        </a>

        <nav className="site-header__nav" aria-label="Primary navigation">
          <ul className="site-header__list">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="site-header__link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <button
            type="button"
            className="btn btn--primary btn--sm site-header__cta"
            onClick={onOpenCommission}
          >
            Create your mini
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            className="site-header__menu-btn"
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <Menu size={22} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={() => {
            setDrawerOpen(false);
            menuButtonRef.current?.focus();
          }}
        >
          <div
            ref={drawerRef}
            id="mobile-nav-drawer"
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mobile-drawer__top">
              {logo.status === 'approved' && logo.localPath ? (
                <img
                  src={logo.localPath}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  className="site-header__logo"
                />
              ) : (
                <span className="site-header__wordmark">MyCuteMini®</span>
              )}
              <button
                ref={closeButtonRef}
                type="button"
                className="mobile-drawer__close"
                aria-label="Close navigation menu"
                onClick={() => {
                  setDrawerOpen(false);
                  menuButtonRef.current?.focus();
                }}
              >
                <X size={22} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation links">
              <ul className="mobile-drawer__list">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="mobile-drawer__link"
                      onClick={handleNavClick}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mobile-drawer__footer">
              <button
                type="button"
                className="btn btn--primary mobile-drawer__cta"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenCommission();
                }}
              >
                Create your mini
              </button>
              <p className="mobile-drawer__note">
                Hand-sculpted in Chennai · Since 2014
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
