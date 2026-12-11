import React from 'react';
import { NAV_LINKS, SITE_CONFIG } from '../config/siteConfig';
import { formatTelHref } from '../utils/validation';
import { GlassPaneLogo } from './GlassPaneLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#102F46] pb-24 pt-14 text-white sm:pb-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-white/20 pb-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 font-heading text-lg tracking-tight text-white"
            >
              <GlassPaneLogo className="w-7 h-7 text-white" />
              <span>{SITE_CONFIG.wordmark}</span>
            </a>
            <p className="max-w-sm text-sm leading-7 text-white/65">
              Custom glass and aluminum fabrication and installation serving homeowners and
              businesses in Tayabas City and across Quezon Province. {SITE_CONFIG.tagline}
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-heading text-lg text-white">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-2 text-sm md:grid-cols-1">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-white/65 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#free-quote"
                  className="font-semibold text-[#D99A32] transition-colors hover:text-white"
                >
                  Free Estimate
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-heading text-lg text-white">
              Contact Info
            </h3>
            <ul className="space-y-2 text-sm text-white/65">
              <li>{SITE_CONFIG.address}</li>
              <li>
                <a
                  href={formatTelHref(SITE_CONFIG.phone)}
                  className="font-semibold tabular-nums text-[#D99A32] hover:text-white"
                >
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all transition-colors hover:text-white"
                >
                  {SITE_CONFIG.facebookDisplay}
                </a>
              </li>
              <li>{SITE_CONFIG.hours}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 pt-6 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.businessName}. All rights reserved.
          </p>
          <p>{SITE_CONFIG.locationShort}</p>
        </div>
      </div>
    </footer>
  );
};
