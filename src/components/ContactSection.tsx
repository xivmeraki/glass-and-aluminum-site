import React from 'react';
import { Clock, ExternalLink, Facebook, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { formatTelHref } from '../utils/validation';

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      className="bg-[#F5F3EE] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal-on-scroll mb-10 max-w-3xl sm:mb-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#2676A5]">
            GET IN TOUCH
          </p>
          <h2 className="font-heading mb-3 text-4xl leading-tight tracking-tight text-[#102F46] sm:text-5xl">
            Let&apos;s Talk About Your Project
          </h2>
          <p className="text-sm leading-7 text-[#5E6A71] sm:text-base">
            Visit our fabrication shop in Tayabas City, call or message us on Viber, or reach out
            via Facebook to schedule a free site measurement.
          </p>
        </div>

        <div className="reveal-on-scroll grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Contact Information Card */}
          <div className="flex flex-col justify-between gap-6 border border-[#C5CDD2] bg-white p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-5">
              <h3 className="font-heading text-2xl text-[#102F46]">
                {SITE_CONFIG.businessName}
              </h3>

              <ul className="space-y-4 text-sm sm:text-base">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#2676A5]" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium text-[#5E6A71]">Shop Address</div>
                    <div className="font-medium text-[#28343C]">{SITE_CONFIG.address}</div>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#2676A5]" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium text-[#5E6A71]">Phone / Viber</div>
                    <a
                      href={formatTelHref(SITE_CONFIG.phone)}
                      className="font-semibold tabular-nums text-[#2676A5] underline-offset-4 hover:text-[#102F46] hover:underline"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#2676A5]" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium text-[#5E6A71]">Email</div>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="break-all font-medium text-[#2676A5] underline-offset-4 hover:text-[#102F46] hover:underline"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Facebook className="mt-0.5 h-5 w-5 shrink-0 text-[#2676A5]" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium text-[#5E6A71]">Facebook</div>
                    <a
                      href={SITE_CONFIG.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 break-all font-medium text-[#2676A5] underline-offset-4 hover:text-[#102F46] hover:underline"
                    >
                      <span>{SITE_CONFIG.facebookDisplay}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#2676A5]" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium text-[#5E6A71]">Business Hours</div>
                    <div className="font-medium text-[#28343C]">{SITE_CONFIG.hours}</div>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <iframe
              title="Map showing Tayabas City Municipal Hall"
              src="https://maps.google.com/maps?q=Tayabas%20City%20Municipal%20Hall%2C%20Tayabas%20City%2C%20Quezon%2C%20Philippines&output=embed"
              className="h-full min-h-[340px] w-full border border-[#C5CDD2]"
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
