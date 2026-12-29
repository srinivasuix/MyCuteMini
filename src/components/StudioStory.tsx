import { ExternalLink } from 'lucide-react';
import { ASSET_MANIFEST } from '../data/assetManifest';
import { STUDIO_INFO } from '../data/siteContent';
import { AssetFrame } from './AssetFrame';
import './StudioStory.css';

export function StudioStory() {
  return (
    <section
      id="story"
      className="section reveal-section"
      aria-labelledby="story-heading"
    >
      <div className="container">
        <div className="story-grid">
          <div className="story-content">
            <h2 id="story-heading">Made by hand, made for someone.</h2>
            <p className="story-content__copy">
              MyCuteMini began in Chennai in 2014 with a simple idea: turn
              meaningful moments into personal keepsakes. The studio hand-sculpts
              and hand-paints miniature figurines inspired by your photographs.
            </p>
            <a
              href={STUDIO_INFO.storyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Read our story
              <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
              <span className="sr-only">(opens in new tab)</span>
            </a>
          </div>

          <div className="story-media-single">
            <AssetFrame
              asset={ASSET_MANIFEST.studioMacro}
              caption="Fine brush work on facial expressions"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
