import React from 'react';
import { TESTIMONIALS } from '../config/siteConfig';

export const ReviewsSection: React.FC = () => {
  return (
    <section
      id="reviews"
      className="bg-[#102F46] py-16 text-white sm:py-20 lg:py-24"
      aria-label="Customer testimonials"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal-on-scroll mb-9 sm:mb-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#D99A32]">
            Customer feedback
          </p>
          <h2 className="font-heading text-4xl leading-tight tracking-tight text-white sm:text-5xl">
            What Our Customers Say
          </h2>
        </div>

        <div
          className="testimonial-marquee"
          tabIndex={0}
          aria-label="Customer testimonials. The carousel pauses when focused or hovered."
        >
          <div className="testimonial-marquee-track">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="testimonial-marquee-group"
                aria-hidden={copy === 1}
              >
                {TESTIMONIALS.map((review) => (
                  <article
                    key={review.id}
                    className="testimonial-slide flex min-h-[330px] flex-col border border-white/25 bg-white p-5 text-[#28343C] shadow-sm sm:p-6"
                  >
                    <div className="border-b border-[#D8DDDF] pb-4">
                      <p className="text-[10px] font-bold uppercase leading-5 tracking-[0.12em] text-[#2676A5] sm:text-xs">
                        {review.projectType}
                      </p>
                    </div>

                    <blockquote className="mt-5 flex-1 border-l-2 border-[#D99A32] pl-4 text-sm leading-7 text-[#28343C] sm:text-base">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>

                    <footer className="mt-6 border-t border-[#D8DDDF] pt-4">
                      <div className="font-heading text-lg text-[#102F46]">
                        {review.name}
                      </div>
                      <div className="mt-1 text-xs text-[#5E6A71]">
                        {review.location}
                      </div>
                    </footer>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
