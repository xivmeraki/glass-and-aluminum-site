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
      className="bg-white py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal-on-scroll mb-10 grid gap-5 sm:mb-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#2676A5]">
              Selected work · Tayabas &amp; Quezon
            </p>
            <h2 className="font-heading text-4xl leading-[1.08] tracking-tight text-[#102F46] sm:text-5xl">
              Made for the way
              <br className="hidden sm:block" /> you live and work.
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-7 text-[#5E6A71] sm:text-base lg:col-span-5 lg:justify-self-end">
            Explore the types of residential and commercial glass and aluminum
            installations we fabricate and install for properties in Tayabas City and
            across Quezon.
          </p>
        </div>

        <div className="reveal-on-scroll grid grid-cols-1 gap-5 sm:grid-cols-2 lg:auto-rows-[210px] lg:grid-cols-12 lg:gap-x-6 lg:gap-y-7">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              className={`group flex min-w-0 flex-col border-b border-[#C5CDD2] pb-3 ${
                idx === 0
                  ? 'lg:col-span-7 lg:row-span-2'
                  : idx === 1
                    ? 'lg:col-span-5 lg:row-span-2'
                    : idx === 2
                      ? 'lg:col-span-5 lg:row-span-2'
                      : idx === 3
                        ? 'lg:col-span-7 lg:row-span-2'
                        : idx === 4
                          ? 'lg:col-span-4 lg:row-span-2'
                          : 'lg:col-span-8 lg:row-span-2'
              }`}
            >
              {/* Image slot comment: {item.image.src} - {item.image.prompt} */}
              <button
                ref={(el) => {
                  triggerRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => openLightbox(idx)}
                aria-label={`View larger photo: ${item.caption}`}
                className="relative block aspect-[4/3] min-h-0 w-full flex-1 cursor-pointer overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2676A5] lg:aspect-auto"
              >
                <ImageSlot
                  slot={item.image}
                  className="!aspect-auto absolute inset-0"
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center border border-white/70 bg-[#102F46]/80 text-white"
                >
                  <Expand className="w-4 h-4" />
                </span>
              </button>
              <figcaption className="flex items-start justify-between gap-3 pt-3">
                <span className="text-sm font-semibold text-[#28343C]">{item.caption}</span>
                <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.12em] text-[#2676A5]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Before / After Window Replacement Comparison */}
        <div className="reveal-on-scroll mt-14 border-t border-[#C5CDD2] pt-12 sm:mt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2676A5]">
                WINDOW UPGRADE &amp; REPLACEMENT
              </p>
              <h3 className="font-heading text-3xl leading-tight tracking-tight text-[#102F46] sm:text-4xl">
                See the Difference a Clean Aluminum Upgrade Makes
              </h3>
              <p className="text-sm leading-7 text-[#5E6A71] sm:text-base">
                Drag the divider handle left or right, or use the keyboard arrow keys, to compare
                a worn, weathered window frame against a clean, newly fabricated aluminum-framed
                glass installation.
              </p>
              <div className="flex items-center gap-4 pt-1 text-xs font-medium text-[#5E6A71]">
                <span>Drag handle or tap anywhere on frame</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold tabular-nums text-[#102F46]">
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
                className="relative aspect-[4/3] w-full overflow-hidden border border-[#C5CDD2] bg-white select-none touch-pan-y cursor-ew-resize"
                data-testid="before-after-container"
              >
                {/* Right / AFTER Layer */}
                {/* Image slot: /images/after-window.webp - Same window position with a brand-new aluminum-framed glass window, clean and bright */}
                <div className="absolute inset-0">
                  <ImageSlot slot={SITE_CONFIG.IMAGES.afterWindow} placeholderTone="after" />
                </div>

                {/* Left / BEFORE Layer clipped by sliderPos */}
                {/* Image slot: /images/before-window.webp - Old, cracked, rusty window frame with broken glass, weathered and dull */}
                <div
                  className="absolute inset-0"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <ImageSlot slot={SITE_CONFIG.IMAGES.beforeWindow} placeholderTone="before" />
                </div>

                {/* BEFORE and AFTER Labels */}
                <span className="pointer-events-none absolute top-3 left-3 z-10 bg-[#102F46]/90 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  BEFORE
                </span>
                <span className="pointer-events-none absolute top-3 right-3 z-10 bg-[#2676A5]/90 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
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
                    className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center border-2 border-[#102F46] bg-white text-[#102F46] shadow-md cursor-ew-resize transition-transform duration-200 hover:scale-110 hover:bg-[#F5F3EE] focus-visible:ring-2 focus-visible:ring-[#D99A32]"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102F46]/90 p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden border border-[#C5CDD2] bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#D8DDDF] px-4 py-3.5 sm:px-6">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#5E6A71]">
                  {activeLightboxItem.category} · {lightboxIndex + 1} of {GALLERY_ITEMS.length}
                </p>
                <h3
                  id="lightbox-caption"
                  className="font-heading truncate text-base text-[#102F46] sm:text-lg"
                >
                  {activeLightboxItem.caption}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D8DDDF] text-[#28343C] transition-colors hover:bg-[#F5F3EE]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#F5F3EE]">
              <ImageSlot
                slot={activeLightboxItem.image}
                priority
                imgClassName="transition-transform duration-500 hover:scale-[1.015]"
              />

              <button
                type="button"
                onClick={showPrevImage}
                aria-label="Previous project image"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#C5CDD2] bg-white/95 text-[#102F46] shadow-sm transition-all duration-200 hover:scale-105 hover:bg-white hover:shadow-md"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showNextImage}
                aria-label="Next project image"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#C5CDD2] bg-white/95 text-[#102F46] shadow-sm transition-all duration-200 hover:scale-105 hover:bg-white hover:shadow-md"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D8DDDF] bg-white px-4 py-3 sm:px-6">
              <span className="text-xs text-[#5E6A71]">
                Use Left/Right arrows to browse or Escape to close.
              </span>
              <a
                href="#free-quote"
                onClick={closeLightbox}
                className="inline-flex items-center justify-center bg-[#D99A32] px-4 py-2 text-xs font-bold text-[#102F46] transition-colors hover:bg-[#E2AD56] sm:text-sm"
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
