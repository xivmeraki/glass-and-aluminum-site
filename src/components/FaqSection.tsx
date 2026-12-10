import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../config/siteConfig';
import { getNextFaqIndex } from '../utils/validation';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => getNextFaqIndex(prev, index));
  };

  return (
    <section
      id="faq"
      className="section-divider bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="reveal-on-scroll mb-10">
          <p className="text-xs font-semibold tracking-[0.12em] text-[#1E6FA8] uppercase mb-2">
            COMMON QUESTIONS
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0F3D5E] tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="reveal-on-scroll divide-y divide-[#E2E8ED] border-y border-[#E2E8ED]">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `${item.id}-btn`;
            const panelId = `${item.id}-panel`;

            return (
              <div
                key={item.id}
                className={`transition-colors duration-150 ${
                  isOpen ? 'bg-[#F4F8FB]/70' : 'bg-white'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(index)}
                    className="w-full py-5 px-4 sm:px-5 text-left flex items-center justify-between gap-4 hover:bg-[#F4F8FB] transition-colors cursor-pointer"
                  >
                    <span
                      className={`font-heading text-base sm:text-lg font-medium ${
                        isOpen ? 'text-[#1E6FA8]' : 'text-[#0F3D5E]'
                      }`}
                    >
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#1E6FA8] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  data-open={isOpen ? 'true' : 'false'}
                  className="faq-panel"
                >
                  <div className="faq-panel-inner">
                    <p className="px-4 sm:px-5 pb-5 text-sm sm:text-base text-[#647482] leading-relaxed max-w-3xl">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
