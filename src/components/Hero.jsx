'use client';

export default function Hero({ onOpenBooking, onOpenReel }) {
  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="hero-portrait-wrap">
        <img
          src="/assets/hero-portrait.jpg"
          alt="Radiant Indian woman showcasing silky blowout hair and luminous soft-glam makeup at Kiran Beauty Salon"
          className="hero-portrait"
          width={1408}
          height={768}
          fetchPriority="high"
        />
      </div>

      <div className="hero-watermark" aria-hidden="true">
        <span>beauty studio</span>
      </div>

      <div className="container hero-grid">
        <div className="hero-left">
          <h1 id="hero-heading" className="hero-title">
            Style That
            <br />
            Feels Like You
            <br />
            Every Day
          </h1>
          <p className="hero-subtitle">
            At Kiran Beauty Salon, our experienced artists craft bridal glam, glossy blowouts, and
            restorative skin treatments that bring out your natural radiance.
          </p>

          <button
            type="button"
            className="hero-circle-btn"
            onClick={() => onOpenBooking('Signature Salon Appointment')}
          >
            <span className="circle-btn-label">
              Book an
              <br />
              Appointment
            </span>
            <span className="circle-btn-arrow" aria-hidden="true">
              ↗
            </span>
          </button>
        </div>

        <div className="hero-right">
          <button
            type="button"
            className="reel-card"
            onClick={onOpenReel}
            aria-label="Preview Kiran Beauty Salon story and transformations"
          >
            <span className="reel-thumb-wrap">
              <img
                src="/assets/bridal-mirror.jpg"
                alt="Bridal transformation showcase"
                className="reel-thumb"
                width={400}
                height={300}
              />
              <span className="reel-play" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                  <path d="M8 5.5v13l11-6.5z" />
                </svg>
              </span>
            </span>
            <span className="reel-caption">
              Your Style, Our
              <br />
              Craft
            </span>
          </button>

          <div className="hero-script-accent" aria-hidden="true">
            Luxe Care
          </div>
        </div>
      </div>

      <div className="container hero-meta-strip">
        <div className="rating-pill">
          <span className="rating-stars" aria-hidden="true">
            ★★★★★
          </span>
          <span>
            <strong>4.5 / 5</strong> from <strong>427</strong> Google reviews
          </span>
        </div>
        <span className="hero-services-hint">
          Acne Treatments · Blow Dry · Body Waxing · Bridal
        </span>
      </div>
    </section>
  );
}
