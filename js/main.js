/**
 * KIRAN BEAUTY SALON — Interactive Website Controller
 *
 * SALON OWNER CONFIGURATION:
 * Update `phone` / `whatsapp` (digits with country code, e.g. "9198XXXXXXXX"),
 * `address`, and `googleMapsUrl` below whenever ready.
 */
const SALON_CONFIG = {
  name: 'Kiran Beauty Salon',
  whatsapp: '', // e.g. '919876543210' — enables one-tap WhatsApp booking summary when set
  openingHours: 'Daily from 11:00 AM',
  rating: '4.5',
  reviewCount: '427',
};

const SERVICES_DATA = {
  haircuts: {
    category: 'Hair Studio',
    title: 'Precision Haircuts',
    duration: '45 mins',
    image: 'assets/card-hair.jpg',
    description:
      'Customized cuts, layers, feather trims, and face-framing silhouettes sculpted to match your hair texture and effortless daily routine.',
    inclusions: [
      'One-on-one texture & face-shape consultation',
      'Gentle cleansing wash & conditioning rinse',
      'Precision wet/dry cut & seamless blending',
      'Light blow-dry styling finish',
    ],
  },
  coloring: {
    category: 'Hair Studio',
    title: 'Coloring & Highlights',
    duration: '90–150 mins',
    image: 'assets/hair-ritual.jpg',
    description:
      'Rich global gloss, soft caramel balayage, dimensional highlights, and root touch-ups created using nourishing, low-damage salon color formulas.',
    inclusions: [
      'Undertone & shade matching consultation',
      'Ammonia-conscious / conditioning color blend',
      'Post-color shine seal & bond-protect mask',
      'Signature salon blow-dry reveal',
    ],
  },
  'blow-dry': {
    category: 'Expert Stylists',
    title: 'Blow Dry & Styling',
    duration: '45 mins',
    image: 'assets/hero-portrait.jpg',
    description:
      'Our guest-favorite bouncy blowouts, mirror-sleek straight styles, and romantic soft waves designed to hold volume and shine from day to evening.',
    inclusions: [
      'Revitalizing shampoo & lightweight scalp massage',
      'Heat-protection serum & smoothing prep',
      'Round-brush volume blowout or silky waves',
      'Anti-humidity gloss mist finish',
    ],
  },
  'acne-treatments': {
    category: 'Skin Rituals',
    title: 'Acne Treatments & Facials',
    duration: '60 mins',
    image: 'assets/skin-ritual.jpg',
    description:
      'Targeted purifying treatments crafted for breakout-prone and sensitive skin — calming inflammation, refining pores, and restoring a healthy clear glow.',
    inclusions: [
      'Skin barrier check & gentle double cleanse',
      'Controlled steam & hygienic pore extraction',
      'Clarifying botanical mask & soothing cryo/serum step',
      'Lightweight non-comedogenic hydration & SPF finish',
    ],
  },
  'body-waxing': {
    category: 'Skin & Body',
    title: 'Body Waxing',
    duration: '45–75 mins',
    image: 'assets/card-skin.jpg',
    description:
      'Comfort-focused full body, arms, legs, and underarm waxing using gentle, hygienic formulas that lift hair smoothly and leave skin soft and radiant.',
    inclusions: [
      'Fresh single-use spatulas & sanitized linens',
      'Pre-wax soothing lotion for sensitive skin',
      'Choice of gentle creamy / Rica-style wax',
      'Cooling aloe & redness-calming post-wax oil',
    ],
  },
  'keratin-care': {
    category: 'Hair Studio',
    title: 'Keratin Care & Hair Spa',
    duration: '120–180 mins',
    image: 'assets/hair-ritual.jpg',
    description:
      'Deeply restorative keratin smoothing and bond-repair spa rituals that tame frizz, boost softness, and make styling effortless for weeks.',
    inclusions: [
      'Clarifying detox wash to prep the cuticle',
      'Custom keratin / smoothing protein infusion',
      'Controlled heat sealing for mirror-smooth texture',
      'Aftercare tips for long-lasting softness',
    ],
  },
  'bridal-makeup': {
    category: 'Bridal Studio',
    title: 'Bridal & Party Makeup',
    duration: '150–210 mins',
    image: 'assets/bridal-mirror.jpg',
    description:
      'Signature Indian bridal artistry, engagement glam, and party looks blending luminous HD skin prep, balanced undertones, and lasting comfort through every ritual.',
    inclusions: [
      'Dedicated pre-event skin prep & hydration base',
      'HD / Airbrush bridal or occasion makeup',
      'Hairstyling, floral/maang-tikka & jewelry setting',
      'Expert saree or lehenga dupatta draping',
    ],
  },
};

const GALLERY_ITEMS = [
  {
    src: 'assets/bridal-mirror.jpg',
    tag: 'Signature Bridal',
    title: 'Royal Crimson Bridal Glam',
    alt: 'Indian bride in crimson embroidered lehenga admiring her makeup in a gold antique mirror',
  },
  {
    src: 'assets/salon-interior.jpg',
    tag: 'The Space',
    title: 'Warm Modern Studio Interior',
    alt: 'Kiran Beauty Salon warm wood arched mirrors and dusty-blush velvet styling chairs',
  },
  {
    src: 'assets/hair-ritual.jpg',
    tag: 'Hair Studio',
    title: 'Gloss, Color & Keratin Care',
    alt: 'Stylist applying glossy keratin and color serum to silky hair',
  },
  {
    src: 'assets/skin-ritual.jpg',
    tag: 'Skin Sanctuary',
    title: 'Restorative Acne & Glow Care',
    alt: 'Botanical amber serums and luxury facial brush flatlay on cream travertine',
  },
];

const REEL_SLIDES = [
  {
    src: 'assets/bridal-mirror.jpg',
    tag: 'Bridal Studio',
    title: 'Timeless Bridal Glam',
    desc: 'Crafted to glow softly in person and radiate effortlessly in wedding photography.',
  },
  {
    src: 'assets/salon-interior.jpg',
    tag: 'Inside the Salon',
    title: 'Calm, Modern Ambience',
    desc: 'Arched mirrors, plush blush seating, and unhurried personal care every day from 11 AM.',
  },
  {
    src: 'assets/hair-ritual.jpg',
    tag: 'Hair Craft',
    title: 'Silky Blowouts & Color',
    desc: 'Glossy finishes, custom caramel dimensions, and restorative keratin care.',
  },
  {
    src: 'assets/skin-ritual.jpg',
    tag: 'Skin Sanctuary',
    title: 'Clear, Luminous Skin',
    desc: 'Targeted acne treatments and gentle botanical rituals tailored to your skin.',
  },
];

// --------------------------------------------------------------------------
// Utilities & Native Dialog Light-Dismiss Fallback (Safari / older browsers)
// --------------------------------------------------------------------------
function setupDialogFallbacks() {
  if ('closedBy' in HTMLDialogElement.prototype) return;

  const isOutside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    );
  };

  document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e, dialog);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e, dialog)) dialog.close();
    });
  });
}

function openDialog(dialog) {
  if (!dialog || dialog.open) return;
  dialog.showModal();
}

function syncHeaderScrollState() {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  const toggle = () => header.classList.toggle('is-scrolled', window.scrollY > 36);
  toggle();
  window.addEventListener('scroll', toggle, { passive: true });
}

// Active nav link indicator via IntersectionObserver
function setupActiveNavTracking() {
  const links = [...document.querySelectorAll('.primary-nav .nav-link')];
  const sections = links
    .map((l) => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);

  if (!sections.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        links.forEach((l) =>
          l.classList.toggle('is-active', l.getAttribute('href') === id)
        );
      });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0.05 }
  );
  sections.forEach((s) => observer.observe(s));
}

// Scroll reveal animation with reduced-motion respect
function setupScrollReveals() {
  const nodes = document.querySelectorAll('.reveal-up');
  if (!nodes.length) return;

  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    nodes.forEach((n) => n.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );
  nodes.forEach((n) => observer.observe(n));
}

// Mobile Drawer Menu
function setupMobileDrawer() {
  const toggle = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');
  const closeBtn = document.getElementById('drawerClose');
  if (!toggle || !drawer) return;

  toggle.addEventListener('click', () => {
    openDialog(drawer);
    toggle.setAttribute('aria-expanded', 'true');
  });

  drawer.addEventListener('close', () => {
    toggle.setAttribute('aria-expanded', 'false');
  });

  closeBtn?.addEventListener('click', () => drawer.close());
  drawer.querySelectorAll('[data-close-drawer]').forEach((el) => {
    el.addEventListener('click', () => drawer.close());
  });
}

// Interactive Services List (Hover/Click thumbnail reveal + Category filtering)
function setupServicesSection() {
  const rows = [...document.querySelectorAll('.service-row')];
  const filterPills = [...document.querySelectorAll('.filter-pill')];

  rows.forEach((row) => {
    row.addEventListener('mouseenter', () => {
      rows.forEach((r) => r.classList.remove('is-active'));
      row.classList.add('is-active');
    });

    row.addEventListener('click', (e) => {
      if (e.target.closest('[data-service-detail]')) return;
      rows.forEach((r) => r.classList.remove('is-active'));
      row.classList.add('is-active');
      const id = row.dataset.serviceId;
      if (id) openServiceDetail(id);
    });
  });

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.dataset.filter;
      filterPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-selected', String(active));
      });

      let firstVisible = null;
      rows.forEach((row) => {
        const matches = filter === 'all' || row.dataset.category === filter;
        row.hidden = !matches;
        row.classList.remove('is-active');
        if (matches && !firstVisible) firstVisible = row;
      });
      if (firstVisible) firstVisible.classList.add('is-active');
    });
  });
}

// Service Detail Modal
const serviceDialog = document.getElementById('serviceDialog');
let activeServiceTitle = 'Signature Salon Appointment';

function openServiceDetail(serviceId) {
  const data = SERVICES_DATA[serviceId];
  if (!data || !serviceDialog) return;

  activeServiceTitle = data.title;
  document.getElementById('serviceDialogImg').src = data.image;
  document.getElementById('serviceDialogImg').alt = data.title;
  document.getElementById('serviceDialogCategory').textContent = data.category;
  document.getElementById('serviceDialogDuration').textContent = data.duration;
  document.getElementById('serviceDialogTitle').textContent = data.title;
  document.getElementById('serviceDialogDesc').textContent = data.description;

  const list = document.getElementById('serviceDialogList');
  list.innerHTML = '';
  data.inclusions.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    list.appendChild(li);
  });

  openDialog(serviceDialog);
}

function setupServiceDetailTriggers() {
  document.addEventListener('click', (e) => {
    const detailBtn = e.target.closest('[data-service-detail]');
    if (detailBtn) {
      e.preventDefault();
      e.stopPropagation();
      openServiceDetail(detailBtn.dataset.serviceDetail);
      return;
    }

    const card = e.target.closest('[data-service-trigger]');
    if (card && !e.target.closest('button')) {
      openServiceDetail(card.dataset.serviceTrigger);
    }
  });

  document.getElementById('bookThisServiceBtn')?.addEventListener('click', () => {
    serviceDialog?.close();
    openBookingWithService(activeServiceTitle);
  });
}

// Booking Modal
const bookingDialog = document.getElementById('bookingDialog');
const bookingForm = document.getElementById('bookingForm');
const bookingConfirm = document.getElementById('bookingConfirmation');

function setDefaultBookingDate() {
  const dateInput = document.getElementById('bookDate');
  if (!dateInput) return;
  const now = new Date();
  const iso = now.toISOString().split('T')[0];
  dateInput.min = iso;
  if (!dateInput.value) dateInput.value = iso;
}

function openBookingWithService(serviceLabel) {
  if (!bookingDialog) return;
  if (bookingForm) bookingForm.hidden = false;
  if (bookingConfirm) bookingConfirm.hidden = true;

  const select = document.getElementById('bookService');
  if (select && serviceLabel) {
    const match = [...select.options].find(
      (opt) =>
        opt.value.toLowerCase() === serviceLabel.toLowerCase() ||
        serviceLabel.toLowerCase().includes(opt.value.toLowerCase().split('&')[0].trim())
    );
    if (match) select.value = match.value;
  }
  setDefaultBookingDate();
  openDialog(bookingDialog);
}

function setupBookingModal() {
  // Handle triggers using JS fallback when declarative commandfor isn't supported
  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-open-booking]');
    if (!opener) return;
    const label = opener.dataset.openBooking;
    if (bookingForm) bookingForm.hidden = false;
    if (bookingConfirm) bookingConfirm.hidden = true;
    setDefaultBookingDate();

    const select = document.getElementById('bookService');
    if (select && label) {
      const match = [...select.options].find((o) => o.value === label);
      if (match) select.value = match.value;
    }

    if (!('commandForElement' in HTMLButtonElement.prototype)) {
      e.preventDefault();
      openDialog(bookingDialog);
    }
  });

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!bookingForm.checkValidity()) {
      const firstInvalid = bookingForm.querySelector(':invalid');
      firstInvalid?.focus();
      return;
    }

    const name = document.getElementById('bookName').value.trim();
    const phone = document.getElementById('bookPhone').value.trim();
    const service = document.getElementById('bookService').value;
    const date = document.getElementById('bookDate').value;
    const time = document.getElementById('bookTime').value;
    const notes = document.getElementById('bookNotes').value.trim();

    const summary = `Thank you, ${name}! Your request for ${service} on ${date} at ${time} has been saved. Our salon team will confirm shortly on ${phone}.`;
    document.getElementById('confirmSummary').textContent = summary;

    const waBtn = document.getElementById('whatsappLink');
    if (SALON_CONFIG.whatsapp) {
      const text = encodeURIComponent(
        `Hi ${SALON_CONFIG.name}, I'd like to book *${service}* on *${date}* at *${time}*.\nName: ${name}\nPhone: ${phone}${notes ? `\nNotes: ${notes}` : ''}`
      );
      waBtn.href = `https://wa.me/${SALON_CONFIG.whatsapp}?text=${text}`;
      waBtn.hidden = false;
    } else {
      waBtn.hidden = true;
    }

    bookingForm.hidden = true;
    bookingConfirm.hidden = false;
    bookingForm.reset();
    setDefaultBookingDate();
  });

  bookingDialog?.addEventListener('close', () => {
    if (bookingForm) bookingForm.hidden = false;
    if (bookingConfirm) bookingConfirm.hidden = true;
  });
}

// Accessible ARIA sync for :user-invalid (Modern Web Guidance pattern)
function setupAccessibleFormValidation() {
  const announcer = document.getElementById('ariaAnnouncer');
  let announceTimer;

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const announce = (el) => {
    if (!announcer) return;
    const errorEl = document.getElementById(el.dataset.error);
    if (!errorEl) return;
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announceTimer = setTimeout(() => {
      announcer.textContent = errorEl.textContent.replace(/\s+/g, ' ').trim();
    }, 350);
  };

  const syncAria = (el, shouldAnnounce = false) => {
    if (!el.matches?.('input, select, textarea')) return;
    let invalid = false;
    try {
      invalid = el.matches(':user-invalid');
    } catch {
      invalid = el.classList.contains('user-invalid-fallback');
    }
    el.setAttribute('aria-invalid', String(invalid));
    linkError(el, invalid);
    if (invalid && shouldAnnounce) announce(el);
  };

  document.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));
  document.addEventListener('blur', (e) => syncAria(e.target, true), true);
  document.addEventListener('input', (e) => {
    if (e.target.hasAttribute?.('aria-invalid')) syncAria(e.target);
  });
  document.addEventListener('change', (e) => syncAria(e.target, true), true);
  document.addEventListener('invalid', (e) => syncAria(e.target), true);
}

// Gallery Lightbox
function setupLightbox() {
  const dialog = document.getElementById('lightboxDialog');
  const img = document.getElementById('lightboxImg');
  const tag = document.getElementById('lightboxTag');
  const title = document.getElementById('lightboxTitle');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  if (!dialog) return;

  let index = 0;

  const render = () => {
    const item = GALLERY_ITEMS[index];
    img.src = item.src;
    img.alt = item.alt;
    tag.textContent = item.tag;
    title.textContent = item.title;
  };

  const openAt = (i) => {
    index = (i + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    render();
    openDialog(dialog);
  };

  document.querySelectorAll('[data-lightbox-index]').forEach((el) => {
    el.addEventListener('click', () => openAt(Number(el.dataset.lightboxIndex)));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openAt(Number(el.dataset.lightboxIndex));
      }
    });
  });

  prevBtn?.addEventListener('click', () => {
    index = (index - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    render();
  });

  nextBtn?.addEventListener('click', () => {
    index = (index + 1) % GALLERY_ITEMS.length;
    render();
  });

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevBtn?.click();
    if (e.key === 'ArrowRight') nextBtn?.click();
  });
}

// Salon Story Reel Preview Modal
function setupReelShowcase() {
  const opener = document.getElementById('openReelBtn');
  const dialog = document.getElementById('reelDialog');
  const img = document.getElementById('reelStageImg');
  const tag = document.getElementById('reelSlideTag');
  const title = document.getElementById('reelTitle');
  const desc = document.getElementById('reelSlideDesc');
  const progress = document.getElementById('reelProgress');
  const toggleBtn = document.getElementById('reelToggleBtn');
  const bookBtn = document.getElementById('reelBookBtn');
  if (!dialog) return;

  let slideIdx = 0;
  let elapsed = 0;
  let paused = false;
  let timerId = null;
  const DURATION = 3800;

  const renderSlide = () => {
    const s = REEL_SLIDES[slideIdx];
    img.src = s.src;
    img.alt = s.title;
    tag.textContent = s.tag;
    title.textContent = s.title;
    desc.textContent = s.desc;
  };

  const stopTimer = () => {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  };

  const startTimer = () => {
    stopTimer();
    timerId = setInterval(() => {
      if (paused) return;
      elapsed += 100;
      progress.style.width = `${Math.min(100, (elapsed / DURATION) * 100)}%`;
      if (elapsed >= DURATION) {
        elapsed = 0;
        slideIdx = (slideIdx + 1) % REEL_SLIDES.length;
        renderSlide();
      }
    }, 100);
  };

  const startReel = () => {
    slideIdx = 0;
    elapsed = 0;
    paused = false;
    toggleBtn.textContent = 'Pause';
    renderSlide();
    progress.style.width = '0%';
    startTimer();
  };

  opener?.addEventListener('click', (e) => {
    if (!('commandForElement' in HTMLButtonElement.prototype)) {
      e.preventDefault();
      openDialog(dialog);
    }
    startReel();
  });

  toggleBtn?.addEventListener('click', () => {
    paused = !paused;
    toggleBtn.textContent = paused ? 'Play' : 'Pause';
  });

  bookBtn?.addEventListener('click', () => {
    dialog.close();
    openBookingWithService('Signature Salon Appointment');
  });

  dialog.addEventListener('close', stopTimer);
}

// Footer Newsletter Form
function setupNewsletter() {
  const form = document.getElementById('newsletterForm');
  const success = document.getElementById('newsletterSuccess');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.querySelector(':invalid')?.focus();
      return;
    }
    form.reset();
    success.hidden = false;
    setTimeout(() => {
      success.hidden = true;
    }, 5000);
  });
}

// Initialize Everything
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  setupDialogFallbacks();
  syncHeaderScrollState();
  setupActiveNavTracking();
  setupScrollReveals();
  setupMobileDrawer();
  setupServicesSection();
  setupServiceDetailTriggers();
  setupBookingModal();
  setupAccessibleFormValidation();
  setupLightbox();
  setupReelShowcase();
  setupNewsletter();
});
