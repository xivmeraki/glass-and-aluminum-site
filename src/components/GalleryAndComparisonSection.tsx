import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, MoveHorizontal, X } from 'lucide-react';
import { GALLERY_ITEMS, SITE_CONFIG, type GalleryItem } from '../config/siteConfig';
import { calculateSliderPercentFromPointer, clampSliderPosition } from '../utils/validation';
import { ImageSlot } from './ImageSlot';

export const GalleryAndComparisonSection: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerIndexRef = useRef<number | null>(null);

  // Before / After Slider state
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const sliderContainerRef = useRef<HTMLDivElement | null>(null);

  const openLightbox = (index: number) => {
    lastTriggerIndexRef.current = index;
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    const returnIndex = lastTriggerIndexRef.current;
    setLightboxIndex(null);
    if (returnIndex !== null) {
      requestAnimationFrame(() => {
        triggerRefs.current[returnIndex]?.focus();
      });
    }
  }, []);

  const showPrevImage = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNextImage = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  // Manage body scroll lock, focus, and keyboard navigation when lightbox is open
  useEffect(() => {
    if (lightboxIndex === null) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrevImage();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNextImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrevImage, showNextImage]);

  const updateSliderFromClientX = (clientX: number) => {
    const container = sliderContainerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    setSliderPos(calculateSliderPercentFromPointer(clientX, rect.left, rect.width));
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updateSliderFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateSliderFromClientX(event.clientX);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setIsDragging(false);
  };

  const handleSliderKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const step = event.shiftKey ? 10 : 2;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setSliderPos((prev) => clampSliderPosition(prev - step));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setSliderPos((prev) => clampSliderPosition(prev + step));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setSliderPos(5);
    } else if (event.key === 'End') {
      event.preventDefault();
      setSliderPos(95);
    }
  };

  const activeLightboxItem: GalleryItem | null =
    lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <section
      id="projects"
      className="section-divider bg-[#F4F8FB] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal-on-scroll max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-[0.12em] text-[#1E6FA8] uppercase mb-2">
            OUR WORK
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0F3D5E] tracking-tight mb-3">
            A Closer Look at What We Do
          </h2>
          <p className="text-base text-[#647482] leading-relaxed">
            Explore the types of residential and commercial glass and aluminum installations
            we fabricate and install for properties in Tayabas City and across Quezon.
          </p>
        </div>

        {/* 6-Image Responsive Gallery */}
        <div className="reveal-on-scroll grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              className="group bg-white border border-[#E2E8ED] rounded-md overflow-hidden transition-all duration-200 hover:border-[#1E6FA8] hover:shadow-sm"
            >
              {/* Image slot comment: {item.image.src} — {item.image.prompt} */}
              <button
                ref={(el) => {
                  triggerRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => openLightbox(idx)}
                aria-label={`View larger photo: ${item.caption}`}
                className="block w-full text-left relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E6FA8]"
              >
                <ImageSlot
                  slot={item.image}
                  imgClassName="group-hover:scale-[1.03] transition-transform duration-300"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 w-9 h-9 rounded bg-white/90 border border-[#C9D1D8] flex items-center justify-center text-[#0F3D5E] opacity-90 group-hover:opacity-100 group-hover:bg-[#0F3D5E] group-hover:text-white transition-colors shadow-xs"
                >
                  <Expand className="w-4 h-4" />
                </span>
              </button>
              <figcaption className="px-4 py-3.5 border-t border-[#E2E8ED] flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-[#1B2A36]">{item.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Before / After Window Replacement Comparison */}
        <div className="reveal-on-scroll mt-14 sm:mt-16 pt-12 border-t border-[#C9D1D8]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#1E6FA8] uppercase">
                WINDOW UPGRADE &amp; REPLACEMENT
              </p>
              <h3 className="font-heading text-xl sm:text-2xl font-semibold text-[#0F3D5E] tracking-tight">
                See the Difference a Clean Aluminum Upgrade Makes
              </h3>
              <p className="text-sm sm:text-base text-[#647482] leading-relaxed">
                Drag the divider handle left or right—or use the keyboard arrow keys—to compare
                a worn, weathered window frame against a clean, newly fabricated aluminum-framed
                glass installation.
              </p>
              <div className="flex items-center gap-4 text-xs font-medium text-[#647482] pt-1">
                <span>Drag handle or tap anywhere on frame</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-[#0F3D5E] font-semibold">
                  Position: {sliderPos}%
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                ref={sliderContainerRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative aspect-[4/3] w-full rounded-md overflow-hidden border border-[#C9D1D8] bg-white select-none touch-pan-y cursor-ew-resize shadow-xs"
                data-testid="before-after-container"
              >
                {/* Right / AFTER Layer */}
                {/* Image slot: /images/after-window.webp — Same window position with a brand-new aluminum-framed glass window, clean and bright */}
                <div className="absolute inset-0">
                  <ImageSlot slot={SITE_CONFIG.IMAGES.afterWindow} placeholderTone="after" />
                </div>

                {/* Left / BEFORE Layer clipped by sliderPos */}
                {/* Image slot: /images/before-window.webp — Old, cracked, rusty window frame with broken glass, weathered and dull */}
                <div
                  className="absolute inset-0"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <ImageSlot slot={SITE_CONFIG.IMAGES.beforeWindow} placeholderTone="before" />
                </div>

                {/* BEFORE and AFTER Labels */}
                <span className="pointer-events-none absolute top-3 left-3 z-10 px-2.5 py-1 rounded bg-[#0F3D5E]/90 text-white text-xs font-semibold tracking-wider uppercase shadow-xs">
                  BEFORE
                </span>
                <span className="pointer-events-none absolute top-3 right-3 z-10 px-2.5 py-1 rounded bg-[#1E6FA8]/90 text-white text-xs font-semibold tracking-wider uppercase shadow-xs">
                  AFTER
                </span>

                {/* Vertical Divider Line + Accessible Slider Handle */}
                <div
                  className="absolute inset-y-0 z-20 w-0.5 bg-white shadow-[0_0_0_1px_rgba(15,61,94,0.35)]"
                  style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
                >
                  <button
                    type="button"
                    role="slider"
                    aria-label="Before and after window comparison slider"
                    aria-valuemin={5}
                    aria-valuemax={95}
                    aria-valuenow={sliderPos}
                    onKeyDown={handleSliderKeyDown}
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      sliderContainerRef.current?.setPointerCapture(e.pointerId);
                      setIsDragging(true);
                    }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white border-2 border-[#0F3D5E] text-[#0F3D5E] shadow-md flex items-center justify-center cursor-ew-resize hover:bg-[#F4F8FB] focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                  >
                    <MoveHorizontal className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-caption"
          className="fixed inset-0 z-50 bg-[#0F3D5E]/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded-md border border-[#C9D1D8] shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-[#E2E8ED]">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#647482]">
                  {activeLightboxItem.category} · {lightboxIndex + 1} of {GALLERY_ITEMS.length}
                </p>
                <h3
                  id="lightbox-caption"
                  className="font-heading text-base sm:text-lg font-semibold text-[#0F3D5E] truncate"
                >
                  {activeLightboxItem.caption}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="w-10 h-10 rounded border border-[#E2E8ED] flex items-center justify-center text-[#1B2A36] hover:bg-[#F4F8FB] transition-colors shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#F4F8FB]">
              <ImageSlot slot={activeLightboxItem.image} priority />

              <button
                type="button"
                onClick={showPrevImage}
                aria-label="Previous project image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded bg-white/95 border border-[#C9D1D8] text-[#0F3D5E] flex items-center justify-center hover:bg-white shadow-sm transition-colors"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showNextImage}
                aria-label="Next project image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded bg-white/95 border border-[#C9D1D8] text-[#0F3D5E] flex items-center justify-center hover:bg-white shadow-sm transition-colors"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="px-4 sm:px-6 py-3 bg-white border-t border-[#E2E8ED] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#647482]">
                Use Left/Right arrows to browse or Escape to close.
              </span>
              <a
                href="#free-quote"
                onClick={closeLightbox}
                className="inline-flex items-center justify-center px-4 py-2 rounded text-xs sm:text-sm font-semibold bg-[#F59E0B] text-[#1B2A36] hover:bg-[#D97706] transition-colors"
              >
                Request Similar Quote
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
