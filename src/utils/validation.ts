export type ProjectTypeOption = 'Residential' | 'Commercial';
export type ContactMethodOption = 'Call' | 'Text' | 'Messenger';

export interface QuoteFormData {
  fullName: string;
  phone: string;
  email: string;
  serviceNeeded: string;
  projectType: ProjectTypeOption;
  location: string;
  preferredContact: ContactMethodOption;
  projectDetails: string;
}

export type QuoteFormErrors = Partial<Record<keyof QuoteFormData, string>>;

export interface ValidationResult {
  isValid: boolean;
  errors: QuoteFormErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function sanitizePhoneDigits(rawPhone: string): string {
  return rawPhone.replace(/[\s\-().+]/g, '');
}

export function isValidPhilippinePhone(rawPhone: string): boolean {
  const cleaned = sanitizePhoneDigits(rawPhone.trim());
  // Supports PH mobile (09XXXXXXXXX -> 11 digits, 639XXXXXXXXX -> 12 digits)
  // and local landline numbers (7-10 digits)
  return /^(09\d{9}|639\d{9}|0\d{8,10}|\d{7,10})$/.test(cleaned);
}

export function formatTelHref(rawPhone: string): string {
  const digits = sanitizePhoneDigits(rawPhone);
  if (digits.startsWith('09') && digits.length === 11) {
    return `tel:+63${digits.slice(1)}`;
  }
  if (digits.startsWith('63')) {
    return `tel:+${digits}`;
  }
  return `tel:${digits}`;
}

export function validateQuoteForm(data: QuoteFormData): ValidationResult {
  const errors: QuoteFormErrors = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!data.phone.trim()) {
    errors.phone = 'Please enter your phone or Viber number.';
  } else if (!isValidPhilippinePhone(data.phone)) {
    errors.phone = 'Enter a valid Philippine mobile or landline number (e.g., 0917 123 4567).';
  }

  if (data.email.trim() && !EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address or leave this field blank.';
  }

  if (!data.serviceNeeded.trim()) {
    errors.serviceNeeded = 'Please choose the service you need.';
  }

  if (!data.location.trim() || data.location.trim().length < 4) {
    errors.location = 'Please enter your barangay, town, or street address.';
  }

  if (!data.projectDetails.trim() || data.projectDetails.trim().length < 10) {
    errors.projectDetails = 'Please share a brief description of your project (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function clampSliderPosition(value: number): number {
  if (!Number.isFinite(value)) return 50;
  return Math.min(95, Math.max(5, Math.round(value)));
}

export function calculateSliderPercentFromPointer(
  clientX: number,
  rectLeft: number,
  rectWidth: number
): number {
  if (rectWidth <= 0) return 50;
  const rawPercent = ((clientX - rectLeft) / rectWidth) * 100;
  return clampSliderPosition(rawPercent);
}

export function getNextFaqIndex(currentIndex: number | null, clickedIndex: number): number | null {
  return currentIndex === clickedIndex ? null : clickedIndex;
}
