import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ImageSlot } from './ImageSlot';

export const HeroSection: React.FC = () => {
  return (
    <section id="top" className="bg-[#102F46] text-white">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:min-h-[650px] lg:grid-cols-[0.86fr_1.14fr]">
        <div className="order-2 flex flex-col justify-center px-5 pb-12 pt-9 sm:px-10 sm:pb-16 lg:order-1 lg:px-12 lg:py-20 xl:px-20">
          <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D99A32] sm:text-xs">
            <span className="h-px w-8 bg-[#D99A32]" aria-hidden="true" />
            Tayabas City · Glass &amp; Aluminum
          </p>

          <h1 className="font-heading max-w-2xl text-[clamp(1.95rem,4.1vw,4.3rem)] leading-[0.98] tracking-[-0.035em] text-white">
            <span className="block">Glass &amp;</span>
            <span className="block">Aluminum</span>
            <span className="block">Works in</span>
            <span className="block">Tayabas City</span>
          </h1>

          <p className="mt-4 max-w-lg text-sm font-bold tracking-wide text-[#D99A32] sm:text-base">
            Made to fit. Built to last.
          </p>

          <p className="mt-3 max-w-lg text-base leading-7 text-white/75 sm:mt-4 sm:text-lg sm:leading-8">
            Custom glass and aluminum fabrication for homes and businesses, measured
            carefully, finished neatly, and installed by a local team.{' '}
            {SITE_CONFIG.tagline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#free-quote"
              className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#D99A32] px-6 py-3 text-sm font-bold text-[#102F46] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E2AD56] hover:shadow-lg active:translate-y-0 sm:text-base"
            >
              <span>Get a Free Estimate</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 border border-white/35 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0 sm:text-base"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Visit Our Shop</span>
            </a>
          </div>

          <ul className="mt-9 grid grid-cols-1 gap-4 border-t border-white/20 pt-5 sm:grid-cols-3">
            <li>
              <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#D99A32]">
                Based in
              </span>
              <span className="mt-1 block text-xs font-medium leading-5 text-white/85 sm:text-sm">
                Tayabas City, Quezon
              </span>
            </li>
            <li>
              <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#D99A32]">
                Project types
              </span>
              <span className="mt-1 block text-xs font-medium leading-5 text-white/85 sm:text-sm">
                Residential &amp; commercial
              </span>
            </li>
            <li>
              <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#D99A32]">
                What we do
              </span>
              <span className="mt-1 block text-xs font-medium leading-5 text-white/85 sm:text-sm">
                Measure, fabricate &amp; install
              </span>
            </li>
          </ul>
        </div>

        <div className="group order-1 min-h-[260px] overflow-hidden sm:min-h-[380px] lg:order-2 lg:min-h-full">
          <ImageSlot
            slot={SITE_CONFIG.IMAGES.hero}
            priority
            fill
            className="h-full min-h-[260px] sm:min-h-[380px] lg:min-h-full"
            imgClassName="object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            placeholderTone="hero-bg"
            hideCaptionLabel
          />
        </div>
      </div>
    </section>
  );
};
