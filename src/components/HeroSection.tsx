import React from 'react';
import { ArrowRight, Check, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ImageSlot } from './ImageSlot';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#F4F8FB] pt-14 pb-24 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      {/* Full-Section Hero Image Background with Lower Opacity & Contrast Scrim */}
      {/* Image slot: /images/hero.webp — Bright modern Filipino home exterior with large sliding aluminum-framed glass doors and windows, daylight, tropical plants */}
      <div className="absolute inset-0 z-0">
        <ImageSlot
          slot={SITE_CONFIG.IMAGES.hero}
          priority
          fill
          imgClassName="opacity-35"
          placeholderTone="hero-bg"
        />
        {/* Measured bright scrim so dark architectural typography stays crisp and readable */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/90 via-white/75 to-white/25"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl space-y-6">
          <p className="text-xs sm:text-[13px] font-semibold tracking-[0.12em] text-[#1E6FA8] uppercase">
            GLASS &amp; ALUMINUM SOLUTIONS IN TAYABAS CITY
          </p>

          <h1 className="font-heading text-[clamp(2.1rem,4.5vw,3.35rem)] font-bold leading-[1.12] tracking-tight text-[#0F3D5E]">
            Quality Glass &amp; Aluminum Work in Tayabas City
          </h1>

          <p className="text-base sm:text-lg text-[#364958] max-w-xl leading-relaxed">
            Custom fabrication and professional glass and aluminum installation for
            residential and commercial spaces. {SITE_CONFIG.tagline}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
            <a
              href="#free-quote"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded text-sm sm:text-base font-semibold bg-[#F59E0B] text-[#1B2A36] hover:bg-[#D97706] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shadow-xs"
            >
              <span>Get a Free Estimate</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded text-sm sm:text-base font-semibold bg-white/95 text-[#1E6FA8] border border-[#1E6FA8] hover:bg-white active:scale-[0.99] transition-all duration-150 whitespace-nowrap"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Visit Our Shop</span>
            </a>
          </div>

          {/* Three Clean Trust Indicators */}
          <ul className="pt-4 border-t border-[#C9D1D8] flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-medium text-[#1B2A36]">
            <li className="inline-flex items-center gap-2">
              <Check className="w-4 h-4 text-[#1E6FA8] shrink-0" aria-hidden="true" />
              <span>Free Estimates</span>
            </li>
            <li className="inline-flex items-center gap-2">
              <Check className="w-4 h-4 text-[#1E6FA8] shrink-0" aria-hidden="true" />
              <span>Custom Fabrication</span>
            </li>
            <li className="inline-flex items-center gap-2">
              <Check className="w-4 h-4 text-[#1E6FA8] shrink-0" aria-hidden="true" />
              <span>Clean Installation</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};
