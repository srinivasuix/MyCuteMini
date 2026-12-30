import { ArrowUpRight } from 'lucide-react';
import { ASSET_MANIFEST } from '../data/assetManifest';
import { STUDIO_INFO } from '../data/siteContent';
import './StudioStory.css';

export function StudioStory() {
  const craftImage = ASSET_MANIFEST.studioMacro;

  return (
    <section
      id="story"
      className="section story-editorial reveal-section"
      aria-labelledby="story-heading"
    >
      <div className="container">
        <div className="story-editorial__grid">
          <div className="story-editorial__copy">
            <p className="story-editorial__eyebrow">Our story, since 2014</p>

            <h2 id="story-heading" className="story-editorial__heading">
              Made by hand,
              <br />
              made for{' '}
              <span className="story-underline-wrap">
                someone.
                <svg
                  className="story-underline-svg"
                  viewBox="0 0 220 22"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 15.5C36 7.5 64 5.5 76 11.5C86 16.5 112 7.5 152 8.5C184 9.3 206 10.5 216 12"
                    stroke="currentColor"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="story-editorial__lead">
              100% handmade from your photo.
            </p>

            <div className="story-editorial__body">
              <p>
                Born in Chennai in 2014, MyCuteMini transforms your favourite
                photographs into hand-sculpted, hand-painted miniature
                keepsakes.
              </p>
              <p>
                For the people you love and the moments worth keeping.
              </p>
            </div>

            <a
              href={STUDIO_INFO.storyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link story-editorial__cta"
            >
              <span>Discover our story</span>
              <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              <span className="sr-only">(opens in new tab)</span>
            </a>
          </div>

          <figure className="story-editorial__media">
            {craftImage.status === 'approved' && craftImage.localPath && (
              <div className="story-editorial__frame">
                <img
                  src={craftImage.localPath}
                  alt={craftImage.alt}
                  width={craftImage.width}
                  height={craftImage.height}
                  loading="eager"
                  decoding="async"
                />
              </div>
            )}
            <figcaption className="story-editorial__caption">
              Hand-painted, down to the smallest detail.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
