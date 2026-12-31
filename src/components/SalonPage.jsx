'use client';

import { useCallback, useEffect, useState } from 'react';
import { SERVICES_MAP } from '@/data/salon';
import Header from './Header';
import Hero from './Hero';
import SignatureCards from './SignatureCards';
import ServicesSection from './ServicesSection';
import LookbookSection from './LookbookSection';
import StudioSection from './StudioSection';
import ReviewsSection from './ReviewsSection';
import Footer from './Footer';
import {
  BookingDialog,
  LightboxDialog,
  MobileDrawer,
  ReelDialog,
  ServiceDetailDialog,
} from './Modals';

export default function SalonPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState('Signature Salon Appointment');
  const [activeServiceId, setActiveServiceId] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [reelOpen, setReelOpen] = useState(false);

  const openBooking = useCallback((serviceLabel = 'Signature Salon Appointment') => {
    setBookingService(serviceLabel);
    setBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => setBookingOpen(false), []);
  const closeService = useCallback(() => setActiveServiceId(null), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const closeReel = useCallback(() => setReelOpen(false), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'signature', 'services', 'lookbook', 'studio', 'reviews', 'contact'];
    const els = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0.05 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal-up');
    if (!nodes.length) return;

    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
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
    return () => observer.disconnect();
  }, []);

  const selectedService = activeServiceId ? SERVICES_MAP[activeServiceId] : null;

  return (
    <>
      <Header
        isScrolled={isScrolled}
        activeSection={activeSection}
        drawerOpen={drawerOpen}
        onOpenBooking={openBooking}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      <main id="main-content">
        <Hero onOpenBooking={openBooking} onOpenReel={() => setReelOpen(true)} />
        <SignatureCards onSelectService={setActiveServiceId} />
        <ServicesSection onSelectService={setActiveServiceId} />
        <LookbookSection onOpenLightbox={setLightboxIndex} />
        <StudioSection onOpenBooking={openBooking} />
        <ReviewsSection onOpenBooking={openBooking} />
      </main>

      <Footer onSelectService={setActiveServiceId} onOpenBooking={openBooking} />

      <MobileDrawer isOpen={drawerOpen} onClose={closeDrawer} onOpenBooking={openBooking} />
      <BookingDialog
        isOpen={bookingOpen}
        initialService={bookingService}
        onClose={closeBooking}
      />
      <ServiceDetailDialog
        service={selectedService}
        onClose={closeService}
        onBookService={(title) => openBooking(title)}
      />
      <LightboxDialog
        index={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={closeLightbox}
      />
      <ReelDialog
        isOpen={reelOpen}
        onClose={closeReel}
        onBookVisit={() => openBooking('Signature Salon Appointment')}
      />
    </>
  );
}
