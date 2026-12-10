import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../config/siteConfig';
import { ServiceIcon } from './GlassPaneLogo';

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="section-divider bg-[#F4F8FB] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal-on-scroll max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-[0.12em] text-[#1E6FA8] uppercase mb-2">
            WHAT WE DO
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0F3D5E] tracking-tight mb-3">
            Glass &amp; Aluminum Solutions for Every Space
          </h2>
          <p className="text-base text-[#647482] leading-relaxed">
            From residential home builds and renovations to retail storefronts and office
            partitions across Tayabas City and nearby Quezon towns, every piece is
            custom-fitted for durability and clean lines.
          </p>
        </div>

        {/* 8 Service Cards Grid (No Photographs) */}
        <div className="reveal-on-scroll grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group bg-white border border-[#E2E8ED] rounded-md p-6 flex flex-col justify-between transition-all duration-200 hover:border-[#1E6FA8] hover:shadow-sm"
            >
              <div>
                <div className="w-10 h-10 rounded bg-[#F4F8FB] border border-[#E2E8ED] flex items-center justify-center text-[#1E6FA8] mb-4 group-hover:bg-[#1E6FA8] group-hover:text-white group-hover:border-[#1E6FA8] transition-colors duration-200">
                  <ServiceIcon icon={service.icon} className="w-5 h-5" />
                </div>
                <h3 className="font-heading text-base font-semibold text-[#0F3D5E] leading-snug mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-[#647482] leading-relaxed">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Section Footer Note + Contextual CTA */}
        <div className="reveal-on-scroll mt-8 pt-6 border-t border-[#E2E8ED] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm font-medium text-[#647482]">
            Residential and commercial projects welcome.
          </p>
          <a
            href="#free-quote"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded text-sm font-semibold bg-[#1E6FA8] text-white hover:bg-[#0F3D5E] transition-colors self-start sm:self-auto whitespace-nowrap"
          >
            <span>Request a Free Estimate</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
