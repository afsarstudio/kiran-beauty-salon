import { Plus_Jakarta_Sans, Cormorant_Garamond, Alex_Brush } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const alexBrush = Alex_Brush({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-alex-brush',
  display: 'swap',
});

export const metadata = {
  title: 'Kiran Beauty Salon — Bridal, Hair & Skin Studio',
  description:
    'Kiran Beauty Salon is a 4.5★ rated beauty parlour offering bridal makeup, blow dry & hair styling, acne treatments, body waxing, coloring, keratin care, and luxury skin rituals. Opens daily at 11 AM.',
};

export const viewport = {
  themeColor: '#F5EFE9',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${cormorant.variable} ${alexBrush.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
