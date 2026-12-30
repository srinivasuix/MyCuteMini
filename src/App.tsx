import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Collection } from './components/Collection';
import { Transformation } from './components/Transformation';
import { Process } from './components/Process';
import { SocialGallery } from './components/SocialGallery';
import { StudioStory } from './components/StudioStory';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { PRODUCTS, type ProductCategory, type ProductCategoryId } from './data/products';

const ProductDialog = lazy(() =>
  import('./components/ProductDialog').then((m) => ({ default: m.ProductDialog }))
);
const CommissionModal = lazy(() =>
  import('./components/CommissionModal').then((m) => ({ default: m.CommissionModal }))
);

export default function App() {
  const [preloaderActive, setPreloaderActive] = useState(true);
  const [activeProduct, setActiveProduct] = useState<ProductCategory | null>(null);
  const [commissionOpen, setCommissionOpen] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState<ProductCategoryId | ''>('');
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderActive(false);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('.reveal-section');
    if (sections.length === 0) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      sections.forEach((sec) => sec.classList.add('is-visible'));
      return;
    }

    const revealVisibleSections = () => {
      const vh = window.innerHeight || 900;
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= vh * 0.92) {
          sec.classList.add('is-visible');
        }
      });
    };

    revealVisibleSections();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -16px 0px' }
    );

    sections.forEach((sec) => {
      if (!sec.classList.contains('is-visible')) {
        observer.observe(sec);
      }
    });

    window.addEventListener('scroll', revealVisibleSections, { passive: true });
    // Failsafe so no content remains hidden if scroll/observer is delayed
    const failsafeTimer = window.setTimeout(() => {
      sections.forEach((sec) => sec.classList.add('is-visible'));
    }, 1400);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealVisibleSections);
      window.clearTimeout(failsafeTimer);
    };
  }, []);

  const handleOpenProduct = useCallback(
    (product: ProductCategory, triggerElement: HTMLElement) => {
      lastTriggerRef.current = triggerElement;
      setActiveProduct(product);
    },
    []
  );

  const handleCloseDialog = useCallback(() => {
    setActiveProduct(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 20);
  }, []);

  const handleOpenCommission = useCallback(
    (categoryId?: ProductCategoryId, triggerElement?: HTMLElement) => {
      if (triggerElement) {
        lastTriggerRef.current = triggerElement;
      }
      if (categoryId) {
        setSelectedCategoryId(categoryId);
      }
      setActiveProduct(null);
      setCommissionOpen(true);
    },
    []
  );

  const handleCloseCommission = useCallback(() => {
    setCommissionOpen(false);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 20);
  }, []);

  const handleViewProductDetails = useCallback(
    (categoryId: ProductCategoryId, triggerElement: HTMLElement) => {
      const product = PRODUCTS.find((p) => p.id === categoryId);
      if (product) {
        lastTriggerRef.current = triggerElement;
        setActiveProduct(product);
      }
    },
    []
  );

  return (
    <div
      className={
        preloaderActive ? 'site-shell--preloading' : 'site-shell--entered'
      }
    >
      <Preloader onComplete={handlePreloaderComplete} />
      <CustomCursor />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header
        hideLogo={preloaderActive}
        onOpenCommission={() => handleOpenCommission()}
      />

      <main id="main-content" tabIndex={-1}>
        <Hero
          onCustomizeCategory={(id) => handleOpenCommission(id)}
          onViewProductDetails={handleViewProductDetails}
        />
        <Collection onOpenProduct={handleOpenProduct} />
        <Transformation
          onCreateMini={(trigger) => handleOpenCommission(undefined, trigger)}
        />
        <Process
          onCreateMini={(trigger) => handleOpenCommission(undefined, trigger)}
        />
        <SocialGallery />
        <StudioStory />
        <FAQ />
      </main>

      <Footer onOpenCommission={() => handleOpenCommission()} />

      <Suspense fallback={null}>
        {activeProduct && (
          <ProductDialog
            product={activeProduct}
            onClose={handleCloseDialog}
            onSelectCategory={(product) => handleOpenCommission(product.id)}
          />
        )}

        {commissionOpen && (
          <CommissionModal
            isOpen={commissionOpen}
            selectedCategoryId={selectedCategoryId}
            onCategoryChange={setSelectedCategoryId}
            onClose={handleCloseCommission}
          />
        )}
      </Suspense>
    </div>
  );
}
