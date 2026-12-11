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
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="reveal-on-scroll mb-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#2676A5]">
            COMMON QUESTIONS
          </p>
          <h2 className="font-heading text-4xl leading-tight tracking-tight text-[#102F46] sm:text-5xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="reveal-on-scroll divide-y divide-[#D8DDDF] border-y border-[#D8DDDF]">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `${item.id}-btn`;
            const panelId = `${item.id}-panel`;

            return (
              <div
                key={item.id}
                className={`transition-colors duration-150 ${
                  isOpen ? 'bg-[#F5F3EE]' : 'bg-white'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-5 text-left transition-colors hover:bg-[#F5F3EE] sm:px-5"
                  >
                    <span
                      className={`font-heading text-base sm:text-lg font-medium ${
                        isOpen ? 'text-[#2676A5]' : 'text-[#102F46]'
                      }`}
                    >
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#2676A5] transition-transform duration-200 ${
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
                    <p className="max-w-3xl px-4 pb-5 text-sm leading-relaxed text-[#5E6A71] sm:px-5 sm:text-base">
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
