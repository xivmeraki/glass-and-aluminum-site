import React from 'react';
import { PROCESS_STEPS } from '../config/siteConfig';
import { ProcessIcon } from './GlassPaneLogo';

export const ProcessSection: React.FC = () => {
  return (
    <section
      id="process"
      className="section-divider bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal-on-scroll max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.12em] text-[#1E6FA8] uppercase mb-2">
            HOW IT WORKS
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0F3D5E] tracking-tight mb-3">
            From First Inquiry to Final Installation
          </h2>
          <p className="text-base text-[#647482] leading-relaxed">
            A clear, five-step workflow designed to keep measurements accurate, pricing
            transparent, and installation clean from start to finish.
          </p>
        </div>

        {/* Desktop: Horizontal Timeline with Connecting Line | Mobile: Vertical Stacked Timeline */}
        <ol className="reveal-on-scroll relative grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-5">
          {/* Desktop Horizontal Connecting Hairline */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-[10%] right-[10%] h-px bg-[#C9D1D8]"
          />

          {PROCESS_STEPS.map((step, index) => (
            <li
              key={step.stepNumber}
              className="relative flex lg:flex-col items-start gap-4 lg:gap-4"
            >
              {/* Mobile Vertical Connecting Line */}
              {index < PROCESS_STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="lg:hidden absolute left-6 top-12 bottom-[-24px] w-px bg-[#C9D1D8]"
                />
              )}

              {/* Step Marker + Icon */}
              <div className="relative z-10 flex items-center gap-3 shrink-0">
                <div className="w-12 h-12 rounded-md bg-white border border-[#1E6FA8] text-[#0F3D5E] flex items-center justify-center shadow-xs">
                  <ProcessIcon icon={step.icon} className="w-5 h-5 text-[#1E6FA8]" />
                </div>
                <span className="lg:hidden text-xs font-semibold tracking-wider text-[#1E6FA8] tabular-nums">
                  STEP {step.stepNumber}
                </span>
              </div>

              {/* Step Content */}
              <div className="pt-0.5 lg:pt-1">
                <span className="hidden lg:inline-block text-xs font-semibold tracking-wider text-[#1E6FA8] tabular-nums mb-1">
                  STEP {step.stepNumber}
                </span>
                <h3 className="font-heading text-base font-semibold text-[#0F3D5E] mb-1.5">
                  {step.title}
                </h3>
                <p className="text-sm text-[#647482] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
