'use client';

import { GALLERY_ITEMS } from '@/data/salon';

export default function LookbookSection({ onOpenLightbox }) {
  return (
    <section className="section lookbook-section" id="lookbook" aria-labelledby="lookbook-heading">
      <div className="container">
        <div className="lookbook-head reveal-up">
          <div>
            <p className="eyebrow">( INSIDE KIRAN BEAUTY SALON )</p>
            <h2 id="lookbook-heading" className="section-title">
              Bridal Moments &amp;
              <br />
              Studio Aesthetic
            </h2>
          </div>
          <p className="lookbook-desc">
            Warm arched mirrors, calm blush interiors, and attentive artistry designed to make every
            bride and everyday guest feel effortlessly pampered.
          </p>
        </div>

        <div className="lookbook-grid">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.src}
              className={`look-item${item.featured ? ' look-item-featured' : ''} reveal-up`}
              tabIndex={0}
              role="button"
              aria-label={`View ${item.title} larger`}
              onClick={() => onOpenLightbox(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenLightbox(idx);
                }
              }}
            >
              <img src={item.src} alt={item.alt} width={1200} height={900} loading="lazy" />
              <figcaption>
                <span className="cap-tag">{item.tag}</span>
                <span className="cap-title">{item.title}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
