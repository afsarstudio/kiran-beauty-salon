'use client';

import { useEffect, useRef, useState } from 'react';
import { GALLERY_ITEMS, REEL_SLIDES, SALON_CONFIG } from '@/data/salon';

function attachLightDismissFallback(dialog) {
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return () => {};

  const isOutside = (e) => {
    const r = dialog.getBoundingClientRect();
    return (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    );
  };

  let pressedOutside = false;
  const onDown = (e) => {
    pressedOutside = isOutside(e);
  };
  const onUp = (e) => {
    if (pressedOutside && isOutside(e)) dialog.close();
  };

  dialog.addEventListener('pointerdown', onDown);
  dialog.addEventListener('pointerup', onUp);
  return () => {
    dialog.removeEventListener('pointerdown', onDown);
    dialog.removeEventListener('pointerup', onUp);
  };
}

function useNativeDialog(isOpen, onClose) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    const cleanupFallback = attachLightDismissFallback(dialog);
    const handleClose = () => onClose?.();
    dialog.addEventListener('close', handleClose);

    return () => {
      cleanupFallback();
      dialog.removeEventListener('close', handleClose);
    };
  }, [onClose]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return ref;
}

const BOOKING_OPTIONS = [
  'Signature Salon Appointment',
  'Bridal & Party Makeup',
  'Blow Dry & Styling',
  'Acne Treatments',
  'Body Waxing',
  'Haircuts',
  'Coloring',
  'Keratin Care',
  'Bridal Consultation',
  'General Consultation',
  'Call Back Request',
];

const TIME_SLOTS = ['11:00 AM', '12:30 PM', '02:00 PM', '03:30 PM', '05:00 PM', '06:30 PM'];

export function BookingDialog({ isOpen, initialService, onClose }) {
  const ref = useNativeDialog(isOpen, onClose);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService || 'Signature Salon Appointment');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('11:00 AM');
  const [notes, setNotes] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    setConfirmation(null);
    const today = new Date().toISOString().split('T')[0];
    setDate((prev) => prev || today);
    if (initialService) {
      const matched = BOOKING_OPTIONS.find(
        (opt) =>
          opt.toLowerCase() === initialService.toLowerCase() ||
          initialService.toLowerCase().includes(opt.toLowerCase().split('&')[0].trim())
      );
      setService(matched || 'Signature Salon Appointment');
    }
  }, [isOpen, initialService]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.querySelector(':invalid')?.focus();
      return;
    }

    const whatsappUrl = SALON_CONFIG.whatsapp
      ? `https://wa.me/${SALON_CONFIG.whatsapp}?text=${encodeURIComponent(
          `Hi ${SALON_CONFIG.name}, I'd like to book *${service}* on *${date}* at *${time}*.\nName: ${name.trim()}\nPhone: ${phone.trim()}${notes.trim() ? `\nNotes: ${notes.trim()}` : ''}`
        )}`
      : null;

    setConfirmation({
      summary: `Thank you, ${name.trim()}! Your request for ${service} on ${date} at ${time} has been saved. Our salon team will confirm shortly on ${phone.trim()}.`,
      whatsappUrl,
    });

    setName('');
    setPhone('');
    setNotes('');
  };

  return (
    <dialog
      ref={ref}
      id="bookingDialog"
      className="modal-dialog booking-dialog"
      closedby="any"
      aria-labelledby="bookingTitle"
    >
      <div className="modal-shell">
        <div className="modal-header">
          <div>
            <span className="modal-eyebrow">Reserve Your Visit</span>
            <h1 id="bookingTitle" className="modal-title">
              Book an Appointment
            </h1>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close booking dialog"
            onClick={() => ref.current?.close()}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              width="20"
              height="20"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {!confirmation ? (
          <form className="booking-form" onSubmit={handleSubmit} noValidate>
            <div className="form-grid-2">
              <div className="field">
                <label htmlFor="bookName">Full Name</label>
                <input
                  type="text"
                  id="bookName"
                  name="name"
                  placeholder="e.g., Priya Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  autoComplete="name"
                />
                <div className="form-error">
                  <span role="img" aria-label="Error">
                    !
                  </span>{' '}
                  Please enter your full name.
                </div>
              </div>

              <div className="field">
                <label htmlFor="bookPhone">Phone / WhatsApp</label>
                <input
                  type="tel"
                  id="bookPhone"
                  name="phone"
                  placeholder="10-digit mobile number"
                  pattern="[0-9+\-\s]{10,15}"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  autoComplete="tel"
                />
                <div className="form-error">
                  <span role="img" aria-label="Error">
                    !
                  </span>{' '}
                  Enter a valid 10-digit phone number.
                </div>
              </div>
            </div>

            <div className="field">
              <label htmlFor="bookService">Preferred Service</label>
              <select
                id="bookService"
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                required
              >
                {BOOKING_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-grid-2">
              <div className="field">
                <label htmlFor="bookDate">Preferred Date</label>
                <input
                  type="date"
                  id="bookDate"
                  name="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
                <div className="form-error">
                  <span role="img" aria-label="Error">
                    !
                  </span>{' '}
                  Please choose a preferred date.
                </div>
              </div>

              <div className="field">
                <label htmlFor="bookTime">Preferred Time (From 11 AM)</label>
                <select
                  id="bookTime"
                  name="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label htmlFor="bookNotes">
                Notes <span className="label-optional">(Optional)</span>
              </label>
              <textarea
                id="bookNotes"
                name="notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Bridal event date, hair length, skin concerns, or special requests..."
              />
            </div>

            <button type="submit" className="btn btn-solid full-width">
              Confirm Booking Request
            </button>
            <p className="form-note">
              Requests are confirmed directly by the salon team during working hours (from 11:00
              AM).
            </p>
          </form>
        ) : (
          <div className="booking-confirmation">
            <div className="confirm-icon" aria-hidden="true">
              ✓
            </div>
            <h2>Request Received</h2>
            <p>{confirmation.summary}</p>
            <div className="confirm-actions">
              {confirmation.whatsappUrl && (
                <a
                  href={confirmation.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-solid"
                >
                  Send on WhatsApp
                </a>
              )}
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => ref.current?.close()}
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}

export function ServiceDetailDialog({ service, onClose, onBookService }) {
  const ref = useNativeDialog(Boolean(service), onClose);

  return (
    <dialog
      ref={ref}
      id="serviceDialog"
      className="modal-dialog service-dialog"
      closedby="any"
      aria-labelledby="serviceDialogTitle"
    >
      {service && (
        <div className="modal-shell">
          <div className="service-modal-media">
            <img src={service.image} alt={service.modalTitle} width={760} height={440} />
            <div className="modal-float-close">
              <button
                type="button"
                className="icon-btn icon-btn-solid"
                aria-label="Close service details"
                onClick={() => ref.current?.close()}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  width="20"
                  height="20"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
          </div>
          <div className="service-modal-body">
            <div className="service-modal-meta">
              <span className="pill-tag">{service.modalCategory}</span>
              <span className="service-duration">{service.duration}</span>
            </div>
            <h1 id="serviceDialogTitle" className="modal-title">
              {service.modalTitle}
            </h1>
            <p className="service-modal-desc">{service.description}</p>
            <h2 className="inclusions-heading">What’s Included</h2>
            <ul className="inclusions-list">
              {service.inclusions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="service-modal-actions">
              <button
                type="button"
                className="btn btn-solid full-width"
                onClick={() => {
                  const title = service.modalTitle;
                  ref.current?.close();
                  onBookService(title);
                }}
              >
                Book This Service
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

export function LightboxDialog({ index, onChangeIndex, onClose }) {
  const isOpen = index !== null;
  const ref = useNativeDialog(isOpen, onClose);
  const item = isOpen ? GALLERY_ITEMS[index] : GALLERY_ITEMS[0];

  const handlePrev = () => {
    if (!isOpen) return;
    onChangeIndex((index - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  const handleNext = () => {
    if (!isOpen) return;
    onChangeIndex((index + 1) % GALLERY_ITEMS.length);
  };

  return (
    <dialog
      ref={ref}
      id="lightboxDialog"
      className="modal-dialog lightbox-dialog"
      closedby="any"
      aria-label="Gallery image viewer"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') handlePrev();
        if (e.key === 'ArrowRight') handleNext();
      }}
    >
      <div className="lightbox-shell">
        <div className="lightbox-close">
          <button
            type="button"
            className="icon-btn icon-btn-solid"
            aria-label="Close lightbox"
            onClick={() => ref.current?.close()}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              width="20"
              height="20"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className="lightbox-stage">
          <button
            type="button"
            className="lightbox-nav lightbox-prev"
            aria-label="Previous photo"
            onClick={handlePrev}
          >
            ‹
          </button>
          <img src={item.src} alt={item.alt} width={1200} height={900} />
          <button
            type="button"
            className="lightbox-nav lightbox-next"
            aria-label="Next photo"
            onClick={handleNext}
          >
            ›
          </button>
        </div>
        <div className="lightbox-caption">
          <span className="pill-tag">{item.tag}</span>
          <p>{item.title}</p>
        </div>
      </div>
    </dialog>
  );
}

export function ReelDialog({ isOpen, onClose, onBookVisit }) {
  const ref = useNativeDialog(isOpen, onClose);
  const [slideIdx, setSlideIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setSlideIdx(0);
    setProgress(0);
    setPaused(false);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || paused) return;
    const DURATION = 3800;
    const STEP = 100;
    const id = setInterval(() => {
      setProgress((prev) => {
        if (prev + (STEP / DURATION) * 100 >= 100) {
          setSlideIdx((s) => (s + 1) % REEL_SLIDES.length);
          return 0;
        }
        return prev + (STEP / DURATION) * 100;
      });
    }, STEP);
    return () => clearInterval(id);
  }, [isOpen, paused]);

  const slide = REEL_SLIDES[slideIdx];

  return (
    <dialog
      ref={ref}
      id="reelDialog"
      className="modal-dialog reel-dialog"
      closedby="any"
      aria-labelledby="reelTitle"
    >
      <div className="reel-shell">
        <div className="reel-progress-bar" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
        <div className="lightbox-close">
          <button
            type="button"
            className="icon-btn icon-btn-solid"
            aria-label="Close studio showcase"
            onClick={() => ref.current?.close()}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              width="20"
              height="20"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <img src={slide.src} alt={slide.title} width={900} height={675} />
        <div className="reel-overlay-info">
          <span className="modal-eyebrow">{slide.tag}</span>
          <h1 id="reelTitle" className="reel-slide-title">
            {slide.title}
          </h1>
          <p>{slide.desc}</p>
          <div className="reel-controls">
            <button
              type="button"
              className="btn btn-light-outline"
              onClick={() => setPaused((p) => !p)}
            >
              {paused ? 'Play' : 'Pause'}
            </button>
            <button
              type="button"
              className="btn btn-light-solid"
              onClick={() => {
                ref.current?.close();
                onBookVisit();
              }}
            >
              Book Your Visit
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

const DRAWER_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#signature', label: 'Specialties' },
  { href: '#services', label: 'Services Menu' },
  { href: '#lookbook', label: 'Lookbook Gallery' },
  { href: '#studio', label: 'Our Studio' },
  { href: '#reviews', label: 'Client Reviews' },
  { href: '#contact', label: 'Visit & Hours' },
];

export function MobileDrawer({ isOpen, onClose, onOpenBooking }) {
  const ref = useNativeDialog(isOpen, onClose);

  return (
    <dialog
      ref={ref}
      id="mobileDrawer"
      className="mobile-drawer"
      closedby="any"
      aria-label="Mobile Navigation"
    >
      <div className="drawer-inner">
        <div className="drawer-head">
          <a href="#home" className="brand" onClick={() => ref.current?.close()}>
            <span className="brand-name">Kiran</span>
            <span className="brand-sub">Beauty Salon</span>
          </a>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close navigation menu"
            onClick={() => ref.current?.close()}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              width="22"
              height="22"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav className="drawer-links" aria-label="Mobile links">
          {DRAWER_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => ref.current?.close()}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="drawer-footer">
          <p className="drawer-meta">★ 4.5 (427 Reviews) · Opens Daily 11:00 AM</p>
          <button
            type="button"
            className="btn btn-solid full-width"
            onClick={() => {
              ref.current?.close();
              onOpenBooking('Bridal & Party Makeup');
            }}
          >
            Book an Appointment
          </button>
        </div>
      </div>
    </dialog>
  );
}
