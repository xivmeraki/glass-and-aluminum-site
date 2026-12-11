import React from 'react';
import { SITE_CONFIG, STATS_ITEMS, WHY_US_POINTS } from '../config/siteConfig';
import { ImageSlot } from './ImageSlot';

export const WhyChooseUsSection: React.FC = () => {
  return (
    <section id="why-us" className="bg-[#102F46] py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="reveal-on-scroll lg:col-span-5">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#D99A32]">
              Why ML Glass &amp; Aluminum
            </p>
            <h2 className="font-heading text-4xl leading-[1.08] tracking-tight sm:text-5xl">
              Quality work.
              <br />
              Honest service.
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-white/70 sm:text-base">
              A good installation is measured in the details: a true fit, clean
              edges, hardware that works smoothly, and a site left tidy.
            </p>

            <ol className="mt-8 divide-y divide-white/15 border-y border-white/15">
              {WHY_US_POINTS.map((point, index) => (
                <li key={point.title} className="flex gap-4 py-4">
                  <span className="mt-0.5 font-mono text-xs font-semibold tracking-wide text-[#D99A32]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="text-sm leading-6 text-white/75">
                    <span className="font-bold text-white">{point.title}</span>{' '}
                    {point.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="reveal-on-scroll lg:col-span-7">
            <div className="group relative overflow-hidden">
              <ImageSlot
                slot={SITE_CONFIG.IMAGES.teamInstallation}
                className="!aspect-[16/10]"
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />
              <p className="absolute bottom-0 left-0 bg-[#D99A32] px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#102F46] sm:px-6">
                On-site measurement · Careful installation
              </p>
            </div>
          </div>
        </div>

        <div className="reveal-on-scroll mt-12 grid grid-cols-2 border-t border-white/20 pt-7 sm:mt-16 lg:grid-cols-4">
          {STATS_ITEMS.map((stat, index) => (
            <div
              key={stat.label}
              className={`py-4 ${index % 2 === 0 ? 'border-r border-white/15' : ''} ${
                index < 2 ? 'border-b border-white/15 lg:border-b-0' : ''
              } lg:border-r lg:border-white/15 lg:px-7 lg:first:pl-0 lg:last:border-r-0`}
            >
              <div className="font-heading text-3xl leading-none text-white sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-2 text-xs text-white/65 sm:text-sm">{stat.label}</div>
              <p className="mt-2 max-w-56 text-xs leading-5 text-white/50">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
