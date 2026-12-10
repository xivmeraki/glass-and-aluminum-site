import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG, STATS_ITEMS, WHY_US_POINTS } from '../config/siteConfig';
import { ImageSlot } from './ImageSlot';

export const WhyChooseUsSection: React.FC = () => {
  return (
    <section
      id="why-us"
      className="section-divider bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal-on-scroll grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Content Side */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-[#1E6FA8] uppercase mb-2">
                WHY ML GLASS &amp; ALUMINUM
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0F3D5E] tracking-tight">
                Quality Work. Honest Service.
              </h2>
            </div>

            <ul className="space-y-4">
              {WHY_US_POINTS.map((point) => (
                <li key={point.title} className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#1E6FA8] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-semibold text-[#1B2A36]">{point.title}</span>{' '}
                    <span className="text-sm sm:text-base text-[#647482]">{point.detail}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Image Side: /images/team-installation.webp (16:9) */}
          <div className="lg:col-span-6">
            {/* Image slot: /images/team-installation.webp — Two glaziers in work shirts installing a large glass panel at a residential site */}
            <div className="rounded-md overflow-hidden border border-[#C9D1D8] bg-[#F4F8FB]">
              <ImageSlot slot={SITE_CONFIG.IMAGES.teamInstallation} />
            </div>
          </div>
        </div>

        {/* Restrained 4-Column Stats Strip */}
        <div className="reveal-on-scroll mt-12 pt-8 border-t border-[#E2E8ED] grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS_ITEMS.map((stat) => (
            <div
              key={stat.label}
              className="border border-[#E2E8ED] bg-[#F4F8FB] rounded px-5 py-4"
            >
              <div className="font-heading text-2xl sm:text-3xl font-semibold text-[#0F3D5E] tabular-nums">
                {stat.value}
              </div>
              <div className="text-sm text-[#647482] mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
