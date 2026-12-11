import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../config/siteConfig';
import { ServiceIcon } from './GlassPaneLogo';

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="bg-[#F5F3EE] py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="reveal-on-scroll lg:col-span-4">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#2676A5]">
              Our services
            </p>
            <h2 className="font-heading text-4xl leading-[1.08] tracking-tight text-[#102F46] sm:text-5xl">
              Thoughtful work.
              <br />
              Made to measure.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#5E6A71] sm:text-base">
              From residential home builds and renovations to retail storefronts and
              office partitions across Tayabas City and nearby Quezon towns, every
              piece is custom-fitted for durability and clean lines.
            </p>
            <p className="mt-7 border-l-2 border-[#D99A32] pl-4 text-sm font-semibold text-[#28343C]">
              Residential and commercial projects welcome.
            </p>
            <a
              href="#free-quote"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#102F46] underline decoration-[#D99A32] decoration-2 underline-offset-4 transition-colors hover:text-[#2676A5]"
            >
              Request a free estimate
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="reveal-on-scroll grid gap-x-8 lg:col-span-8 lg:grid-cols-2 lg:gap-x-10">
            {SERVICES.map((service, index) => (
              <article
                key={service.id}
                className="group border-t border-[#C5CDD2] py-5 sm:py-6"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 min-w-8 font-mono text-xs font-semibold tracking-wide text-[#2676A5]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-heading text-lg leading-snug text-[#102F46] sm:text-xl">
                        {service.title}
                      </h3>
                      <ServiceIcon
                        icon={service.icon}
                        className="h-5 w-5 shrink-0 text-[#2676A5]"
                      />
                    </div>
                    <p className="mt-2 text-sm leading-6 text-[#5E6A71]">
                      {service.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
            <div className="border-t border-[#C5CDD2] pt-5 text-xs uppercase tracking-[0.12em] text-[#5E6A71] sm:pt-6 lg:col-span-2">
              Fabrication &amp; installation · Tayabas City and nearby Quezon towns
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
