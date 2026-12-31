'use client';

import { REVIEWS } from '@/data/salon';

export default function ReviewsSection({ onOpenBooking }) {
  return (
    <>
      <section className="section reviews-section" id="reviews" aria-labelledby="reviews-heading">
        <div className="container">
          <div className="reviews-header reveal-up">
            <span className="bg-word reviews-bg-word" aria-hidden="true">
              testimonials
            </span>
            <p className="eyebrow">( TRUSTED BY 427+ GOOGLE GUESTS )</p>
            <h2 id="reviews-heading" className="section-title">
              Guests Who Loved
              <br />
              Their Radiant Glow
            </h2>
            <p className="reviews-meta">
              <span className="rating-stars" aria-hidden="true">
                ★★★★★
              </span>
              <strong>4.5</strong> average across <strong>427</strong> reviews on Google
            </p>
          </div>

          <div className="reviews-grid">
            {REVIEWS.map((review) => (
              <article key={review.author} className="review-card reveal-up">
                <div className="review-top">
                  <span className="quote-mark" aria-hidden="true">
                    “
                  </span>
                  <h3>{review.title}</h3>
                </div>
                <p className="review-text">{review.text}</p>
                <div className="review-footer">
                  <div>
                    <strong>{review.author}</strong>
                    <span>{review.service}</span>
                  </div>
                  <span className="review-stars" aria-label={review.starsLabel}>
                    ★★★★★
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-section" id="contact" aria-labelledby="cta-heading">
        <div className="container">
          <div className="cta-panel reveal-up">
            <span className="cta-script" aria-hidden="true">
              Ready to Glow?
            </span>
            <h2 id="cta-heading" className="cta-title">
              Reserve Your Chair at
              <br />
              Kiran Beauty Salon
            </h2>
            <p className="cta-sub">
              Open daily from <strong>11:00 AM</strong> · Walk-ins welcome when slots permit, advance
              booking recommended for bridal &amp; weekend appointments.
            </p>
            <div className="cta-buttons">
              <button
                type="button"
                className="btn btn-solid"
                onClick={() => onOpenBooking('Signature Salon Appointment')}
              >
                Book Appointment
              </button>
              <a href="#services" className="btn btn-outline">
                Browse Services
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
