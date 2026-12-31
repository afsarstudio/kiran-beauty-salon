'use client';

import { SIGNATURE_CARDS } from '@/data/salon';

export default function SignatureCards({ onSelectService }) {
  return (
    <section
      className="section signature-section"
      id="signature"
      aria-labelledby="signature-heading"
    >
      <div className="container">
        <div className="section-header center reveal-up">
          <p className="eyebrow">( CARING HANDS, EXPERT ARTISTRY )</p>
          <h2 id="signature-heading" className="section-title">
            Premium Beauty Services
            <br />
            for Your Signature Look
          </h2>
        </div>

        <div className="signature-grid">
          {SIGNATURE_CARDS.map((card) => (
            <article
              key={card.id}
              className="sig-card reveal-up"
              onClick={() => onSelectService(card.id)}
            >
              <div className="sig-card-media">
                <img
                  src={card.image}
                  alt={card.alt}
                  width={1200}
                  height={900}
                  loading="lazy"
                />
              </div>
              <div className="sig-card-content">
                <span className="pill-tag">{card.tag}</span>
                <h3 className="sig-card-title">
                  {card.titleLines[0]}
                  <br />
                  {card.titleLines[1]}
                </h3>
                <p className="sig-card-text">{card.description}</p>
                <button
                  type="button"
                  className="round-arrow-btn"
                  aria-label={`Explore ${card.titleLines.join(' ')} details`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectService(card.id);
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    width="16"
                    height="16"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
