import React from 'react';
import { PROCESS_STEPS } from '../config/siteConfig';

export const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="bg-[#F5F3EE] py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal-on-scroll mb-12 grid gap-5 lg:mb-16 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#2676A5]">
              How it works
            </p>
            <h2 className="font-heading text-4xl leading-[1.08] tracking-tight text-[#102F46] sm:text-5xl">
              From first inquiry
              <br className="hidden sm:block" /> to final installation.
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-7 text-[#5E6A71] sm:text-base lg:col-span-5 lg:justify-self-end">
            A clear, five-step workflow designed to keep measurements accurate, pricing
            transparent, and installation clean from start to finish.
          </p>
        </div>

        <ol className="reveal-on-scroll grid gap-0 border-t border-[#C5CDD2] lg:grid-cols-5">
          {PROCESS_STEPS.map((step) => (
            <li
              key={step.stepNumber}
              className="relative grid grid-cols-[48px_1fr] gap-4 border-b border-[#C5CDD2] py-5 sm:grid-cols-[64px_1fr] sm:py-6 lg:grid-cols-1 lg:border-b-0 lg:border-l lg:px-5 lg:py-0 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
            >
              <span className="font-mono text-2xl font-medium leading-none text-[#2676A5] sm:text-3xl lg:mb-7 lg:mt-5">
                {step.stepNumber}
              </span>
              <div>
                <h3 className="font-heading text-xl leading-snug text-[#102F46] sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#5E6A71]">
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
