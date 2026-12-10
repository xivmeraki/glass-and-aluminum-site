import React from 'react';
import { NAV_LINKS, SITE_CONFIG } from '../config/siteConfig';
import { formatTelHref } from '../utils/validation';
import { GlassPaneLogo } from './GlassPaneLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="section-divider bg-[#F4F8FB] text-[#1B2A36] pt-12 pb-24 sm:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#C9D1D8]">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-[#0F3D5E] font-heading font-semibold text-lg tracking-tight"
            >
              <GlassPaneLogo className="w-7 h-7 text-[#0F3D5E]" />
              <span>{SITE_CONFIG.wordmark}</span>
            </a>
            <p className="text-sm text-[#647482] max-w-sm leading-relaxed">
              Custom glass and aluminum fabrication and installation serving homeowners and
              businesses in Tayabas City and across Quezon Province. {SITE_CONFIG.tagline}
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-heading text-sm font-semibold text-[#0F3D5E]">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-[#647482] hover:text-[#1E6FA8] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#free-quote"
                  className="text-[#1E6FA8] font-medium hover:text-[#0F3D5E] transition-colors"
                >
                  Free Estimate
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-heading text-sm font-semibold text-[#0F3D5E]">
              Contact Info
            </h3>
            <ul className="space-y-2 text-sm text-[#647482]">
              <li>{SITE_CONFIG.address}</li>
              <li>
                <a
                  href={formatTelHref(SITE_CONFIG.phone)}
                  className="text-[#1E6FA8] hover:text-[#0F3D5E] font-medium tabular-nums"
                >
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-[#1E6FA8] transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1E6FA8] transition-colors break-all"
                >
                  {SITE_CONFIG.facebookDisplay}
                </a>
              </li>
              <li>{SITE_CONFIG.hours}</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#647482]">
          <p>
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.businessName}. All rights reserved.
          </p>
          <p>{SITE_CONFIG.locationShort}</p>
        </div>
      </div>
    </footer>
  );
};
