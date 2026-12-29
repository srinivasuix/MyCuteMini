import { useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { ASSET_MANIFEST } from '../data/assetManifest';
import { formatInr, type ProductCategory } from '../data/products';
import { AssetFrame } from './AssetFrame';
import './ProductDialog.css';

interface ProductDialogProps {
  product: ProductCategory | null;
  onClose: () => void;
  onSelectCategory: (product: ProductCategory) => void;
}

export function ProductDialog({
  product,
  onClose,
  onSelectCategory,
}: ProductDialogProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!product) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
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
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const asset = ASSET_MANIFEST[product.assetId];

  return (
    <div
      className="product-dialog-backdrop"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="product-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-dialog-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="product-dialog__close"
          aria-label="Close product details"
          onClick={onClose}
        >
          <X size={20} strokeWidth={1.5} aria-hidden="true" />
        </button>

        <div className="product-dialog__grid">
          <div className="product-dialog__media">
            <AssetFrame asset={asset} />
          </div>

          <div className="product-dialog__content">
            <h3 id="product-dialog-title" className="product-dialog__title">
              {product.name}
            </h3>
            <p className="product-dialog__price tabular-nums">
              From {formatInr(product.startingPriceInr)}
            </p>
            <p className="product-dialog__description">{product.details}</p>

            <div className="product-dialog__options">
              <p className="product-dialog__options-label">Available options</p>
              <ul className="product-dialog__options-list">
                {product.options.map((opt) => (
                  <li key={opt}>{opt}</li>
                ))}
              </ul>
            </div>

            <p className="product-dialog__note">
              Starting price; final quote depends on the configuration and
              requirements.
            </p>

            <div className="product-dialog__actions">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => onSelectCategory(product)}
              >
                Select this mini
              </button>

              <a
                href={product.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                View on official store
                <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
                <span className="sr-only">(opens in new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
