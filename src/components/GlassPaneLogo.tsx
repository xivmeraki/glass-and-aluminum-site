import React from 'react';
import type { ServiceIconKey, ProcessStep } from '../config/siteConfig';

export const GlassPaneLogo: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="2.5" y="3.5" width="27" height="25" rx="2" stroke="currentColor" strokeWidth="2" />
    <line x1="16" y1="3.5" x2="16" y2="28.5" stroke="currentColor" strokeWidth="1.75" />
    <line x1="7" y1="11" x2="12.5" y2="7" stroke="#2676A5" strokeWidth="1.75" strokeLinecap="round" />
    <line x1="7.5" y1="15" x2="12.5" y2="11.5" stroke="#2676A5" strokeWidth="1.4" strokeLinecap="round" />
    <line x1="19.5" y1="20.5" x2="25" y2="16.5" stroke="#2676A5" strokeWidth="1.75" strokeLinecap="round" />
  </svg>
);

export const ServiceIcon: React.FC<{ icon: ServiceIconKey; className?: string }> = ({
  icon,
  className = 'w-6 h-6',
}) => {
  switch (icon) {
    case 'window':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <line x1="12" y1="4" x2="12" y2="20" stroke="currentColor" strokeWidth="1.75" />
          <line x1="6.5" y1="10" x2="9.5" y2="7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="14.5" y1="16" x2="17.5" y2="13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'door':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="3" width="14" height="18" rx="1" stroke="currentColor" strokeWidth="1.75" />
          <rect x="8" y="6" width="8" height="7" stroke="currentColor" strokeWidth="1.4" />
          <line x1="15.5" y1="15" x2="15.5" y2="17" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <line x1="3" y1="21" x2="21" y2="21" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'shower':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5 4H17V20H5V4Z" stroke="currentColor" strokeWidth="1.75" />
          <line x1="11" y1="4" x2="11" y2="20" stroke="currentColor" strokeWidth="1.4" />
          <path d="M17 7H19.5V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="14" y1="12" x2="14" y2="14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'railing':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <rect x="4.5" y="8" width="15" height="10" stroke="currentColor" strokeWidth="1.5" />
          <line x1="4.5" y1="6" x2="4.5" y2="20" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <line x1="12" y1="6" x2="12" y2="20" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <line x1="19.5" y1="6" x2="19.5" y2="20" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'storefront':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="1" stroke="currentColor" strokeWidth="1.75" />
          <line x1="9" y1="4" x2="9" y2="20" stroke="currentColor" strokeWidth="1.5" />
          <line x1="15" y1="4" x2="15" y2="20" stroke="currentColor" strokeWidth="1.5" />
          <line x1="3" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="1.5" />
          <line x1="12" y1="13.5" x2="12" y2="16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'mirror':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="3" width="12" height="18" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <line x1="9.5" y1="9.5" x2="13.5" y2="6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="9.5" y1="13" x2="14.5" y2="9.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'cabinet':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="1" stroke="currentColor" strokeWidth="1.75" />
          <line x1="12" y1="4" x2="12" y2="20" stroke="currentColor" strokeWidth="1.5" />
          <line x1="4" y1="13" x2="20" y2="13" stroke="currentColor" strokeWidth="1.5" />
          <line x1="10" y1="8.5" x2="10" y2="10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="14" y1="8.5" x2="14" y2="10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'repair':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

export const ProcessIcon: React.FC<{ icon: ProcessStep['icon']; className?: string }> = ({
  icon,
  className = 'w-5 h-5',
}) => {
  switch (icon) {
    case 'inquiry':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H8l-4 4V6a1 1 0 0 1 1-1Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'measure':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M3 8h18v8H3V8Z" stroke="currentColor" strokeWidth="1.75" />
          <line x1="7" y1="8" x2="7" y2="12" stroke="currentColor" strokeWidth="1.5" />
          <line x1="11" y1="8" x2="11" y2="11" stroke="currentColor" strokeWidth="1.5" />
          <line x1="15" y1="8" x2="15" y2="12" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'quote':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="3" width="14" height="18" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <line x1="8.5" y1="8.5" x2="15.5" y2="8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="8.5" y1="12.5" x2="15.5" y2="12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="8.5" y1="16.5" x2="12.5" y2="16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'fabricate':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="1" stroke="currentColor" strokeWidth="1.75" />
          <path d="M4 12h16M12 4v16" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'install':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="m8.5 12.2 2.4 2.4 4.8-5.1"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};
