'use client';

import { useState } from 'react';

export default function Footer({ onSelectService, onOpenBooking }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.querySelector(':invalid')?.focus();
      return;
    }
    setEmail('');
    setSubscribed(true);
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-hero">
          <p className="footer-tagline">Where Beauty Becomes a Ritual</p>
          <div className="footer-rating-badge">
            <span className="rating-stars" aria-hidden="true">
              ★★★★★
            </span>
            <span>4.5 ★ · 427 Google Reviews</span>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-col">
            <div className="brand brand-light">
              <span className="brand-name">Kiran</span>
              <span className="brand-sub">Beauty Salon</span>
            </div>
            <p className="footer-about">
              A calm, modern beauty parlour dedicated to effortless hair styling, restorative skin
              care, hygienic body waxing, and timeless Indian bridal makeup.
            </p>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Services</h3>
            <ul className="footer-links">
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onSelectService('bridal-makeup')}
                >
                  Bridal &amp; Party Makeup
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onSelectService('blow-dry')}
                >
                  Blow Dry &amp; Styling
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onSelectService('acne-treatments')}
                >
                  Acne Treatments
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onSelectService('body-waxing')}
                >
                  Body Waxing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onSelectService('coloring')}
                >
                  Hair Coloring &amp; Keratin
                </button>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Visit &amp; Hours</h3>
            <ul className="footer-meta-list">
              <li>
                <strong>Hours:</strong> Daily from 11:00 AM
              </li>
              <li>
                <strong>Category:</strong> Beauty Parlour
              </li>
              <li>
                <strong>Rating:</strong> 4.5 ★ on Google (427)
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn highlight-link"
                  onClick={() => onOpenBooking('Call Back Request')}
                >
                  Request Call Back →
                </button>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Bridal Offers &amp; Updates</h3>
            <p className="footer-small">
              Get seasonal skincare tips &amp; early access to bridal slots.
            </p>
            <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
              <div className="newsletter-field">
                <label htmlFor="newsletterEmail" className="sr-only">
                  Email address
                </label>
                <input
                  type="email"
                  id="newsletterEmail"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                />
                <button type="submit" aria-label="Subscribe to updates">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    width="16"
                    height="16"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
              <div className="form-error form-error-dark">
                <span role="img" aria-label="Error">
                  !
                </span>{' '}
                Please enter a valid email address.
              </div>
              {subscribed && (
                <p className="form-success">
                  Thank you — we’ll keep you posted on seasonal rituals.
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Kiran Beauty Salon. All rights reserved.</span>
          <div className="footer-bottom-links">
            <a href="#home">Top ↑</a>
            <a href="#services">Services</a>
            <a href="#lookbook">Gallery</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
