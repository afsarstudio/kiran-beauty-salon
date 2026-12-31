'use client';

const NAV_ITEMS = [
  { href: '#home', label: 'Home' },
  { href: '#signature', label: 'Specialties' },
  { href: '#services', label: 'Services' },
  { href: '#lookbook', label: 'Lookbook' },
  { href: '#studio', label: 'Studio' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
];

export default function Header({
  isScrolled,
  activeSection,
  onOpenBooking,
  onOpenDrawer,
  drawerOpen,
}) {
  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`} id="siteHeader">
      <div className="utility-bar">
        <div className="container utility-inner">
          <span className="utility-item">
            <svg className="icon-xs" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z"
                fill="currentColor"
              />
            </svg>
            <strong>4.5</strong>&nbsp;(427 Google Reviews) · Beauty Parlour
          </span>
          <div className="utility-right">
            <span className="utility-item">
              <svg
                className="icon-xs"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              Opens Daily · 11:00 AM
            </span>
            <a href="#contact" className="utility-item utility-link">
              Directions &amp; Hours
            </a>
          </div>
        </div>
      </div>

      <div className="nav-wrapper">
        <div className="container nav-inner">
          <a href="#home" className="brand" aria-label="Kiran Beauty Salon Home">
            <span className="brand-name">Kiran</span>
            <span className="brand-sub">Beauty Salon</span>
          </a>

          <nav className="primary-nav" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link${activeSection === item.href ? ' is-active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="btn btn-outline-sm"
              onClick={() => onOpenBooking('General Consultation')}
            >
              Get in Touch
            </button>
            <button
              type="button"
              className="menu-toggle"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobileDrawer"
              onClick={onOpenDrawer}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
