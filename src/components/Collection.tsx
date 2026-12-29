import { ArrowRight } from 'lucide-react';
import { ASSET_MANIFEST } from '../data/assetManifest';
import {
  PRODUCTS,
  formatInr,
  type ProductCategory,
} from '../data/products';
import { AssetFrame } from './AssetFrame';
import './Collection.css';

interface CollectionProps {
  onOpenProduct: (product: ProductCategory, triggerElement: HTMLElement) => void;
}

export function Collection({ onOpenProduct }: CollectionProps) {
  const visualProducts = PRODUCTS.filter(
    (p) => ASSET_MANIFEST[p.assetId]?.status === 'approved'
  );
  const consultProduct = PRODUCTS.find(
    (p) => ASSET_MANIFEST[p.assetId]?.status !== 'approved'
  );

  return (
    <section
      id="collection"
      className="section reveal-section"
      aria-labelledby="collection-heading"
    >
      <div className="container">
        <div className="section-intro">
          <h2 id="collection-heading">Choose your mini.</h2>
          <p className="section-intro__copy">
            Your favourite people and precious memories, recreated by hand.
          </p>
        </div>

        <div className="collection-grid">
          {visualProducts.map((product) => {
            const asset = ASSET_MANIFEST[product.assetId];
            return (
              <article key={product.id} className="collection-card">
                <div className="collection-card__media">
                  <AssetFrame asset={asset} />
                </div>

                <div className="collection-card__body">
                  <div className="collection-card__header">
                    <h3 className="collection-card__title">{product.name}</h3>
                    <p className="collection-card__price tabular-nums">
                      From {formatInr(product.startingPriceInr)}
                    </p>
                  </div>

                  <p className="collection-card__tagline">{product.tagline}</p>

                  <div className="collection-card__footer">
                    <span className="collection-card__meta">
                      {product.sizeOrCountSummary}
                    </span>
                    <button
                      type="button"
                      className="collection-card__link"
                      onClick={(e) => onOpenProduct(product, e.currentTarget)}
                      aria-label={`Explore ${product.name}`}
                    >
                      <span>View details</span>
                      <ArrowRight
                        size={15}
                        strokeWidth={1.5}
                        className="collection-card__arrow"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {consultProduct && (
          <article className="collection-pet-row">
            <div className="collection-pet-row__info">
              <div className="collection-pet-row__title-line">
                <h3>{consultProduct.name}</h3>
                <span className="collection-card__price tabular-nums">
                  From {formatInr(consultProduct.startingPriceInr)}
                </span>
              </div>
              <p className="collection-pet-row__desc">
                {consultProduct.tagline} ({consultProduct.sizeOrCountSummary})
              </p>
            </div>
            <button
              type="button"
              className="collection-card__link collection-pet-row__link"
              onClick={(e) => onOpenProduct(consultProduct, e.currentTarget)}
              aria-label={`Explore ${consultProduct.name}`}
            >
              <span>View details</span>
              <ArrowRight
                size={15}
                strokeWidth={1.5}
                className="collection-card__arrow"
                aria-hidden="true"
              />
            </button>
          </article>
        )}

        <p className="collection-note">
          Starting price; final quote depends on the configuration and
          requirements.
        </p>
      </div>
    </section>
  );
}
