import type { AssetEntry } from '../data/assetManifest';
import './AssetFrame.css';

interface AssetFrameProps {
  asset: AssetEntry;
  priority?: 'hero' | 'lazy';
  className?: string;
  caption?: string;
}

export function AssetFrame({
  asset,
  priority = 'lazy',
  className = '',
  caption,
}: AssetFrameProps) {
  if (asset.status === 'approved' && asset.localPath) {
    return (
      <figure className={`asset-frame ${className}`.trim()}>
        <div
          className="asset-frame__media"
          style={{ aspectRatio: asset.aspectRatio }}
        >
          <img
            src={asset.localPath}
            alt={asset.alt}
            width={asset.width}
            height={asset.height}
            loading={priority === 'hero' ? 'eager' : 'lazy'}
            fetchPriority={priority === 'hero' ? 'high' : 'auto'}
            decoding={priority === 'hero' ? 'sync' : 'async'}
          />
        </div>
        {caption && <figcaption className="asset-frame__caption">{caption}</figcaption>}
      </figure>
    );
  }

  return (
    <figure className={`asset-frame ${className}`.trim()}>
      <div
        className={`asset-frame__placeholder asset-frame__placeholder--${asset.visualCue}`}
        style={{ aspectRatio: asset.aspectRatio }}
        role="img"
        aria-label={`${asset.placement} — Concept placeholder: ${asset.artDirectionNote}`}
      >
        <div className="asset-frame__motif" aria-hidden="true">
          <span className="asset-frame__pedestal" />
          <span className="asset-frame__silhouette" />
        </div>
        <div className="asset-frame__meta">
          <span className="asset-frame__badge">Concept visual slot</span>
          <p className="asset-frame__note">{asset.artDirectionNote}</p>
          <span className="asset-frame__dims">{asset.recommendedDimensions}</span>
        </div>
      </div>
      {caption && <figcaption className="asset-frame__caption">{caption}</figcaption>}
    </figure>
  );
}
