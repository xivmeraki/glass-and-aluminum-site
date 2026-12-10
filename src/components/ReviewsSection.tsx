import React from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../config/siteConfig';

export const ReviewsSection: React.FC = () => {
  return (
    <section
      id="reviews"
      className="section-divider bg-[#F4F8FB] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal-on-scroll flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#1E6FA8] uppercase mb-2">
              CUSTOMER FEEDBACK
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0F3D5E] tracking-tight">
              What Our Customers Say
            </h2>
          </div>
          <p className="text-xs text-[#647482]">
            Sample reviews. Replace with real customer feedback.
          </p>
        </div>

        <div className="reveal-on-scroll grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {TESTIMONIALS.map((review) => (
            <article
              key={review.id}
              className="bg-white border border-[#E2E8ED] rounded-md p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div
                  className="flex items-center gap-1 text-[#F59E0B]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="text-sm sm:text-base text-[#1B2A36] leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <footer className="pt-4 border-t border-[#E2E8ED]">
                <div className="font-heading text-sm font-semibold text-[#0F3D5E]">
                  {review.name}
                </div>
                <div className="text-xs text-[#647482] mt-0.5">
                  <span>{review.location}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{review.projectType}</span>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
