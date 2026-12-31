'use client';

import { STUDIO_PILLARS } from '@/data/salon';

export default function StudioSection({ onOpenBooking }) {
  return (
    <section className="section studio-section" id="studio" aria-labelledby="studio-heading">
      <div className="container studio-grid">
        <div className="studio-visual reveal-up">
          <div className="studio-arch-card">
            <img
              src="/assets/studio-founder.jpg"
              alt="Lead beauty artist and bridal specialist at Kiran Beauty Salon"
              width={900}
              height={1200}
              loading="lazy"
            />
            <div className="studio-badge-card">
              <span className="badge-name">Kiran Beauty Studio</span>
              <span className="badge-role">Bridal · Hair · Skin Specialists</span>
            </div>
          </div>
          <div className="studio-floating-stat" aria-hidden="true">
            <span className="stat-num">4.5</span>
            <span className="stat-label">
              Google Rating
              <br />
              427+ Reviews
            </span>
          </div>
        </div>

        <div className="studio-copy reveal-up">
          <p className="eyebrow">( EXPERTS BEHIND EVERY RADIANT LOOK )</p>
          <h2 id="studio-heading" className="section-title">
            Warm Hospitality Meets
            <br />
            Modern Beauty Craft
          </h2>
          <p className="studio-lead">
            From your first bridal consultation to a quick weekday blow dry or soothing acne
            treatment, every visit is unhurried, hygienic, and completely personalized.
          </p>

          <div className="pillars-list">
            {STUDIO_PILLARS.map((pillar) => (
              <div key={pillar.index} className="pillar-item">
                <span className="pillar-index">{pillar.index}</span>
                <div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="studio-actions">
            <button
              type="button"
              className="btn btn-solid"
              onClick={() => onOpenBooking('Bridal Consultation')}
            >
              Schedule a Consultation
            </button>
            <a href="#services" className="btn btn-text">
              Explore Full Menu →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
