/**
 * KIRAN BEAUTY SALON — Centralized Salon Data & Owner Config
 *
 * Update `whatsapp` (digits with country code, e.g. '919876543210'),
 * `phone`, `address`, and `googleMapsUrl` whenever ready.
 */
export const SALON_CONFIG = {
  name: 'Kiran Beauty Salon',
  category: 'Beauty Parlour',
  whatsapp: '',
  openingHours: 'Daily from 11:00 AM',
  rating: '4.5',
  reviewCount: '427',
};

export const SIGNATURE_CARDS = [
  {
    id: 'bridal-makeup',
    tag: 'Bridal Studio',
    titleLines: ['Bridal & Glam', 'Makeup'],
    description:
      'Timeless HD & airbrush bridal looks tailored to your attire, lighting, and natural skin tone.',
    image: '/assets/card-bridal.jpg',
    alt: 'Bridal makeup look with kundan maang tikka and soft glowing finish',
  },
  {
    id: 'blow-dry',
    tag: 'Expert Stylists',
    titleLines: ['Precision Hair', '& Blow Dry'],
    description:
      'Signature salon blowouts, tailored cuts, and smoothing rituals designed for effortless shine.',
    image: '/assets/card-hair.jpg',
    alt: 'Silky glossy chocolate-brown blowout hair styling',
  },
  {
    id: 'acne-treatments',
    tag: 'Skin Rituals',
    titleLines: ['Acne & Skin', 'Treatments'],
    description:
      'Targeted purifying facials, calming acne care, and barrier-loving glow therapy for clear skin.',
    image: '/assets/card-skin.jpg',
    alt: 'Luminous clear radiant skin from luxury facial and acne care',
  },
];

export const SERVICES_LIST = [
  {
    id: 'haircuts',
    category: 'hair',
    modalCategory: 'Hair Studio',
    title: 'Haircuts',
    modalTitle: 'Precision Haircuts',
    shortDesc:
      'Precision cuts, layers, and trims tailored to your face shape, texture, and everyday routine.',
    duration: '45 mins',
    image: '/assets/card-hair.jpg',
    alt: 'Precision haircut styling',
    description:
      'Customized cuts, layers, feather trims, and face-framing silhouettes sculpted to match your hair texture and effortless daily routine.',
    inclusions: [
      'One-on-one texture & face-shape consultation',
      'Gentle cleansing wash & conditioning rinse',
      'Precision wet/dry cut & seamless blending',
      'Light blow-dry styling finish',
    ],
  },
  {
    id: 'coloring',
    category: 'hair',
    modalCategory: 'Hair Studio',
    title: 'Coloring',
    modalTitle: 'Coloring & Highlights',
    shortDesc:
      'Balayage, global gloss, soft highlights, and root touch-ups crafted with gentle, hair-loving formulas.',
    duration: '90–150 mins',
    image: '/assets/hair-ritual.jpg',
    alt: 'Glossy hair coloring and highlight application',
    defaultActive: true,
    description:
      'Rich global gloss, soft caramel balayage, dimensional highlights, and root touch-ups created using nourishing, low-damage salon color formulas.',
    inclusions: [
      'Undertone & shade matching consultation',
      'Ammonia-conscious / conditioning color blend',
      'Post-color shine seal & bond-protect mask',
      'Signature salon blow-dry reveal',
    ],
  },
  {
    id: 'blow-dry',
    category: 'hair',
    modalCategory: 'Expert Stylists',
    title: 'Blow Dry & Styling',
    modalTitle: 'Blow Dry & Styling',
    popular: true,
    shortDesc:
      'Bouncy salon blowouts, sleek straight finishes, and romantic waves built to last from day to evening.',
    duration: '45 mins',
    image: '/assets/hero-portrait.jpg',
    alt: 'Signature salon blow dry finish',
    description:
      'Our guest-favorite bouncy blowouts, mirror-sleek straight styles, and romantic soft waves designed to hold volume and shine from day to evening.',
    inclusions: [
      'Revitalizing shampoo & lightweight scalp massage',
      'Heat-protection serum & smoothing prep',
      'Round-brush volume blowout or silky waves',
      'Anti-humidity gloss mist finish',
    ],
  },
  {
    id: 'acne-treatments',
    category: 'skin',
    modalCategory: 'Skin Rituals',
    title: 'Acne Treatments',
    modalTitle: 'Acne Treatments & Facials',
    popular: true,
    shortDesc:
      'Gentle deep-pore cleansing, soothing botanical masks, and clarifying rituals for calm, balanced skin.',
    duration: '60 mins',
    image: '/assets/skin-ritual.jpg',
    alt: 'Acne treatment skincare serum ritual',
    description:
      'Targeted purifying treatments crafted for breakout-prone and sensitive skin — calming inflammation, refining pores, and restoring a healthy clear glow.',
    inclusions: [
      'Skin barrier check & gentle double cleanse',
      'Controlled steam & hygienic pore extraction',
      'Clarifying botanical mask & soothing cryo/serum step',
      'Lightweight non-comedogenic hydration & SPF finish',
    ],
  },
  {
    id: 'body-waxing',
    category: 'skin',
    modalCategory: 'Skin & Body',
    title: 'Body Waxing',
    modalTitle: 'Body Waxing',
    popular: true,
    shortDesc:
      'Hygienic Rica & sensitive-skin waxing rituals leaving skin silky smooth with calming post-wax care.',
    duration: '45–75 mins',
    image: '/assets/card-skin.jpg',
    alt: 'Smooth radiant skin care after body waxing',
    description:
      'Comfort-focused full body, arms, legs, and underarm waxing using gentle, hygienic formulas that lift hair smoothly and leave skin soft and radiant.',
    inclusions: [
      'Fresh single-use spatulas & sanitized linens',
      'Pre-wax soothing lotion for sensitive skin',
      'Choice of gentle creamy / Rica-style wax',
      'Cooling aloe & redness-calming post-wax oil',
    ],
  },
  {
    id: 'keratin-care',
    category: 'hair',
    modalCategory: 'Hair Studio',
    title: 'Keratin Care',
    modalTitle: 'Keratin Care & Hair Spa',
    shortDesc:
      'Smoothing keratin and bond-repair spa rituals for mirror-like shine and frizz-free manageability.',
    duration: '120–180 mins',
    image: '/assets/hair-ritual.jpg',
    alt: 'Keratin smoothing and hair spa treatment',
    description:
      'Deeply restorative keratin smoothing and bond-repair spa rituals that tame frizz, boost softness, and make styling effortless for weeks.',
    inclusions: [
      'Clarifying detox wash to prep the cuticle',
      'Custom keratin / smoothing protein infusion',
      'Controlled heat sealing for mirror-smooth texture',
      'Aftercare tips for long-lasting softness',
    ],
  },
  {
    id: 'bridal-makeup',
    category: 'bridal',
    modalCategory: 'Bridal Studio',
    title: 'Bridal & Party Makeup',
    modalTitle: 'Bridal & Party Makeup',
    shortDesc:
      'Complete bridal artistry, engagement glam, saree draping, hair styling, and pre-bridal glow packages.',
    duration: '150–210 mins',
    image: '/assets/bridal-mirror.jpg',
    alt: 'Indian bridal makeup with antique mirror',
    description:
      'Signature Indian bridal artistry, engagement glam, and party looks blending luminous HD skin prep, balanced undertones, and lasting comfort through every ritual.',
    inclusions: [
      'Dedicated pre-event skin prep & hydration base',
      'HD / Airbrush bridal or occasion makeup',
      'Hairstyling, floral/maang-tikka & jewelry setting',
      'Expert saree or lehenga dupatta draping',
    ],
  },
];

export const SERVICES_MAP = Object.fromEntries(
  SERVICES_LIST.map((service) => [service.id, service])
);

export const GALLERY_ITEMS = [
  {
    src: '/assets/bridal-mirror.jpg',
    tag: 'Signature Bridal',
    title: 'Royal Crimson Bridal Glam',
    alt: 'Indian bride in crimson embroidered lehenga admiring her makeup in a gold antique mirror',
    featured: true,
  },
  {
    src: '/assets/salon-interior.jpg',
    tag: 'The Space',
    title: 'Warm Modern Studio Interior',
    alt: 'Kiran Beauty Salon warm wood arched mirrors and dusty-blush velvet styling chairs',
  },
  {
    src: '/assets/hair-ritual.jpg',
    tag: 'Hair Studio',
    title: 'Gloss, Color & Keratin Care',
    alt: 'Stylist applying glossy keratin and color serum to silky hair',
  },
  {
    src: '/assets/skin-ritual.jpg',
    tag: 'Skin Sanctuary',
    title: 'Restorative Acne & Glow Care',
    alt: 'Botanical amber serums and luxury facial brush flatlay on cream travertine',
  },
];

export const REEL_SLIDES = [
  {
    src: '/assets/bridal-mirror.jpg',
    tag: 'Bridal Studio',
    title: 'Timeless Bridal Glam',
    desc: 'Crafted to glow softly in person and radiate effortlessly in wedding photography.',
  },
  {
    src: '/assets/salon-interior.jpg',
    tag: 'Inside the Salon',
    title: 'Calm, Modern Ambience',
    desc: 'Arched mirrors, plush blush seating, and unhurried personal care every day from 11 AM.',
  },
  {
    src: '/assets/hair-ritual.jpg',
    tag: 'Hair Craft',
    title: 'Silky Blowouts & Color',
    desc: 'Glossy finishes, custom caramel dimensions, and restorative keratin care.',
  },
  {
    src: '/assets/skin-ritual.jpg',
    tag: 'Skin Sanctuary',
    title: 'Clear, Luminous Skin',
    desc: 'Targeted acne treatments and gentle botanical rituals tailored to your skin.',
  },
];

export const STUDIO_PILLARS = [
  {
    index: '01',
    title: 'Skin-First Prep & Hygiene',
    text: 'Sanitized tools, single-use waxing essentials, and gentle dermatologist-inspired skin prep before every treatment.',
  },
  {
    index: '02',
    title: 'Customized Indian Bridal Artistry',
    text: 'Balanced undertones, seamless crease-free bases, and draping tailored to long wedding celebrations and flash photography.',
  },
  {
    index: '03',
    title: 'Effortless Daily Hours',
    text: 'Open daily starting 11:00 AM with smooth pre-booked slots for bridal parties, hair makeovers, and self-care sessions.',
  },
];

export const REVIEWS = [
  {
    title: 'Warm Atmosphere',
    text: 'From the calming interiors to my final blowout, everything felt effortless. The staff takes genuine care and listens closely to exactly what you want.',
    author: 'Priya S.',
    service: 'Blow Dry & Styling',
    starsLabel: '5 out of 5 stars',
  },
  {
    title: 'Dream Bridal Makeup',
    text: 'My bridal look stayed fresh and glowing through every single ceremony. Soft, natural, never cakey — everyone kept asking where I got my makeup done!',
    author: 'Anjali M.',
    service: 'Bridal Makeup',
    starsLabel: '5 out of 5 stars',
  },
  {
    title: 'Gentle & Hygienic Care',
    text: 'Their acne treatment and body waxing service are so gentle and clean. My skin looked noticeably calmer after just two visits — truly my go-to parlour.',
    author: 'Neha K.',
    service: 'Acne Treatment & Waxing',
    starsLabel: '4.5 out of 5 stars',
  },
];
