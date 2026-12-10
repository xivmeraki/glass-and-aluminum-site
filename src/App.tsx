import { useEffect, useState } from 'react';
import { NAV_LINKS } from './config/siteConfig';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { GalleryAndComparisonSection } from './components/GalleryAndComparisonSection';
import { ProcessSection } from './components/ProcessSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { QuoteFormSection } from './components/QuoteFormSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PersistentControls } from './components/PersistentControls';

export default function App() {
  const [activeSectionId, setActiveSectionId] = useState<string>('');

  // Active Navigation Tracking via IntersectionObserver + Resize / Scroll Sync
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const sectionElements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const updateActiveFromScroll = () => {
      const scrollMarker = window.scrollY + 140;
      let current = '';

      for (const el of sectionElements) {
        if (el.offsetTop <= scrollMarker) {
          current = el.id;
        }
      }
      setActiveSectionId(current);
    };

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        () => {
          updateActiveFromScroll();
        },
        {
          rootMargin: '-96px 0px -55% 0px',
          threshold: [0, 0.1, 0.4],
        }
      );

      for (const el of sectionElements) {
        observer.observe(el);
      }
    }

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    window.addEventListener('resize', updateActiveFromScroll, { passive: true });
    window.addEventListener('hashchange', updateActiveFromScroll);

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', updateActiveFromScroll);
      window.removeEventListener('resize', updateActiveFromScroll);
      window.removeEventListener('hashchange', updateActiveFromScroll);
    };
  }, []);

  // Scroll-Reveal Animation (Respects prefers-reduced-motion and degrades gracefully)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>('.reveal-on-scroll'));

    if (prefersReduced || !('IntersectionObserver' in window)) {
      for (const el of targets) {
        el.classList.add('is-visible');
      }
      return;
    }

    document.documentElement.classList.add('reveal-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    }

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('reveal-ready');
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1B2A36]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0F3D5E] focus:text-white focus:rounded focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* SECTION 1 — HEADER */}
      <Header activeSectionId={activeSectionId} />

      <main id="main-content" className="flex-1">
        {/* SECTION 2 — HERO */}
        <HeroSection />

        {/* SECTION 3 — SERVICES */}
        <ServicesSection />

        {/* SECTION 4 — WHY CHOOSE US */}
        <WhyChooseUsSection />

        {/* SECTION 5 — PROJECT GALLERY & BEFORE/AFTER COMPARISON */}
        <GalleryAndComparisonSection />

        {/* SECTION 6 — OUR PROCESS */}
        <ProcessSection />

        {/* SECTION 7 — CUSTOMER REVIEWS */}
        <ReviewsSection />

        {/* SECTION 8 — FAQ */}
        <FaqSection />

        {/* SECTION 9 — FREE QUOTE FORM */}
        <QuoteFormSection />

        {/* SECTION 10 — CONTACT & VISIT OUR SHOP */}
        <ContactSection />
      </main>

      {/* SECTION 11 — FOOTER */}
      <Footer />

      {/* PERSISTENT CONVERSION ELEMENTS */}
      <PersistentControls />
    </div>
  );
}
