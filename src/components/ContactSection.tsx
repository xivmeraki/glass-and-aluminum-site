import React from 'react';
import { Clock, ExternalLink, Facebook, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { formatTelHref } from '../utils/validation';

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      className="section-divider bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal-on-scroll max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-[0.12em] text-[#1E6FA8] uppercase mb-2">
            GET IN TOUCH
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0F3D5E] tracking-tight mb-3">
            Let&apos;s Talk About Your Project
          </h2>
          <p className="text-base text-[#647482] leading-relaxed">
            Visit our fabrication shop in Tayabas City, call or message us on Viber, or reach out
            via Facebook to schedule a free site measurement.
          </p>
        </div>

        <div className="reveal-on-scroll grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Contact Information Card */}
          <div className="lg:col-span-5 bg-[#F4F8FB] border border-[#E2E8ED] rounded-md p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <h3 className="font-heading text-lg font-semibold text-[#0F3D5E]">
                {SITE_CONFIG.businessName}
              </h3>

              <ul className="space-y-4 text-sm sm:text-base">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#1E6FA8] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium text-[#647482]">Shop Address</div>
                    <div className="text-[#1B2A36] font-medium">{SITE_CONFIG.address}</div>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#1E6FA8] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium text-[#647482]">Phone / Viber</div>
                    <a
                      href={formatTelHref(SITE_CONFIG.phone)}
                      className="text-[#1E6FA8] hover:text-[#0F3D5E] font-semibold tabular-nums underline-offset-4 hover:underline"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#1E6FA8] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium text-[#647482]">Email</div>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-[#1E6FA8] hover:text-[#0F3D5E] font-medium underline-offset-4 hover:underline break-all"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Facebook className="w-5 h-5 text-[#1E6FA8] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium text-[#647482]">Facebook</div>
                    <a
                      href={SITE_CONFIG.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#1E6FA8] hover:text-[#0F3D5E] font-medium underline-offset-4 hover:underline break-all"
                    >
                      <span>{SITE_CONFIG.facebookDisplay}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#1E6FA8] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium text-[#647482]">Business Hours</div>
                    <div className="text-[#1B2A36] font-medium">{SITE_CONFIG.hours}</div>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <iframe
              title="Map showing Tayabas City Municipal Hall"
              src="https://maps.google.com/maps?q=Tayabas%20City%20Municipal%20Hall%2C%20Tayabas%20City%2C%20Quezon%2C%20Philippines&output=embed"
              className="h-full min-h-[340px] w-full rounded-md border border-[#C9D1D8]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
};
