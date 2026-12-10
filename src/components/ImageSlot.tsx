import React, { useEffect, useRef, useState } from 'react';
import type { ImageSlotConfig } from '../config/siteConfig';
import { GlassPaneLogo } from './GlassPaneLogo';

interface ImageSlotProps {
  slot: ImageSlotConfig;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  hideCaptionLabel?: boolean;
  fill?: boolean;
  placeholderTone?: 'default' | 'before' | 'after' | 'hero-bg';
}

export const ImageSlot: React.FC<ImageSlotProps> = ({
  slot,
  className = '',
  imgClassName = '',
  priority = false,
  hideCaptionLabel = false,
  fill = false,
  placeholderTone = 'default',
}) => {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setStatus('error');
    } else if (img && img.complete && img.naturalWidth > 0) {
      setStatus('loaded');
    }
  }, [slot.src]);

  const sizeClass = fill
    ? 'w-full h-full'
    : slot.aspectRatio === '16/9'
    ? 'aspect-video'
    : 'aspect-[4/3]';
  const placeholderSurfaceClass =
    placeholderTone === 'before'
      ? 'bg-gradient-to-br from-[#E2E5E9] via-[#D1D6DC] to-[#B8C0CA]'
      : placeholderTone === 'after'
      ? 'bg-gradient-to-br from-[#F0F7FC] via-[#DCEBF7] to-[#C7DFEF]'
      : 'image-placeholder-surface';

  const alignClass =
    placeholderTone === 'before'
      ? 'items-start justify-end text-left'
      : placeholderTone === 'after' || placeholderTone === 'hero-bg'
      ? 'items-end justify-end text-right'
      : 'items-center justify-center text-center';

  const badgeAlignClass =
    placeholderTone === 'before'
      ? 'items-start'
      : placeholderTone === 'after' || placeholderTone === 'hero-bg'
      ? 'items-end'
      : 'items-center';

  return (
    <div
      className={`relative overflow-hidden ${sizeClass} ${className}`}
      data-image-slot={slot.slotName}
      data-image-file={slot.src}
    >
      {/* Renders the assigned <img> pointing to images/<filename> and falls back cleanly on error */}
      {status !== 'error' && (
        <img
          ref={imgRef}
          src={slot.src}
          alt={slot.alt}
          data-image-prompt={slot.prompt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`w-full h-full object-cover transition-opacity duration-200 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}

      {status !== 'loaded' && (
        <div
          className={`${placeholderSurfaceClass} absolute inset-0 flex flex-col p-5 border border-[#C9D1D8]/80 select-none ${alignClass}`}
          role="img"
          aria-label={slot.alt}
          data-image-prompt={slot.prompt}
        >
          {/* Subtle architectural blueprint corner lines */}
          <div
            className="pointer-events-none absolute inset-3 border border-[#1E6FA8]/15"
            aria-hidden="true"
          />
          <div className={`relative flex flex-col gap-2 max-w-xs ${badgeAlignClass}`}>
            <div className="w-11 h-11 rounded bg-white/80 border border-[#C9D1D8] flex items-center justify-center text-[#0F3D5E] shadow-xs">
              <GlassPaneLogo className="w-6 h-6" />
            </div>
            {!hideCaptionLabel && (
              <>
                <span className="text-xs font-semibold tracking-wide text-[#0F3D5E] uppercase">
                  {slot.slotName}
                </span>
                <span className="text-[11px] font-medium text-[#475C6C] bg-white/75 px-2 py-0.5 rounded border border-[#C9D1D8]/70">
                  {slot.src}
                </span>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
