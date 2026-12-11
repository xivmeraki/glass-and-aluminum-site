import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { SERVICES, SITE_CONFIG } from '../config/siteConfig';
import {
  formatTelHref,
  validateQuoteForm,
  type ContactMethodOption,
  type ProjectTypeOption,
  type QuoteFormData,
  type QuoteFormErrors,
} from '../utils/validation';

const INITIAL_FORM_STATE: QuoteFormData = {
  fullName: '',
  phone: '',
  email: '',
  serviceNeeded: '',
  projectType: 'Residential',
  location: '',
  preferredContact: 'Call',
  projectDetails: '',
};

export const QuoteFormSection: React.FC = () => {
  const [formData, setFormData] = useState<QuoteFormData>(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [submittedData, setSubmittedData] = useState<QuoteFormData | null>(null);

  const handleFieldChange = <K extends keyof QuoteFormData>(
    field: K,
    value: QuoteFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateQuoteForm(formData);

    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmittedData(null);
      return;
    }

    /*
      BACKEND / FORM INTEGRATION POINT:
      This is a front-end validation demonstration and does not transmit data to a server yet.
      To connect a real form backend later (such as Formspree, Basin, or a Google Forms endpoint),
      replace this block with an async `fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      })` call and update state based on `response.ok`.
    */
    setErrors({});
    setSubmittedData({ ...formData });
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_STATE);
    setErrors({});
    setSubmittedData(null);
  };

  return (
    <section
      id="free-quote"
      className="bg-[#102F46] py-16 text-white sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="reveal-on-scroll mb-8 sm:mb-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#D99A32]">
            LET&apos;S DISCUSS YOUR PROJECT
          </p>
          <h2 className="font-heading mb-3 text-4xl leading-tight tracking-tight sm:text-5xl">
            Request Your FREE Estimate
          </h2>
          <p className="max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
            Tell us a little about your project, and we&apos;ll get in touch to discuss your
            requirements.
          </p>
        </div>

        <div className="reveal-on-scroll border border-[#C5CDD2] bg-[#F5F3EE] p-5 text-[#28343C] sm:p-8 lg:p-10">
          {submittedData ? (
            <div
              role="status"
              aria-live="polite"
              className="space-y-5"
              data-testid="quote-success-panel"
            >
              <div className="flex items-start gap-3.5">
                <CheckCircle2
                  className="w-6 h-6 text-[#1E6FA8] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-heading text-xl font-semibold text-[#0F3D5E]">
                    Quote Request Summary Ready
                  </h3>
                  <p className="text-sm sm:text-base text-[#647482] mt-1">
                    Thank you, <span className="font-medium text-[#1B2A36]">{submittedData.fullName}</span>.
                    Your inquiry details passed validation and are ready below. Because this is a
                    front-end preview, no automated message has been transmitted. Please call or
                    message us directly for immediate scheduling.
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-[#F4F8FB] border border-[#E2E8ED] rounded p-4">
                <div>
                  <dt className="text-xs text-[#647482]">Service Needed</dt>
                  <dd className="font-medium text-[#1B2A36]">{submittedData.serviceNeeded}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#647482]">Project Type</dt>
                  <dd className="font-medium text-[#1B2A36]">{submittedData.projectType}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#647482]">Location</dt>
                  <dd className="font-medium text-[#1B2A36]">{submittedData.location}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#647482]">Preferred Contact ({submittedData.preferredContact})</dt>
                  <dd className="font-medium text-[#1B2A36] tabular-nums">{submittedData.phone}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={formatTelHref(SITE_CONFIG.phone)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded text-sm font-semibold bg-[#1E6FA8] text-white hover:bg-[#0F3D5E] transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.phone}</span>
                </a>
                <a
                  href={SITE_CONFIG.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded text-sm font-semibold bg-white text-[#1E6FA8] border border-[#1E6FA8] hover:bg-[#F4F8FB] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Message on Facebook</span>
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2.5 rounded text-sm font-medium text-[#647482] hover:text-[#1B2A36] underline underline-offset-4 cursor-pointer"
                >
                  Submit another inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="quote-full-name"
                    className="block text-sm font-medium text-[#1B2A36] mb-1.5"
                  >
                    Full Name <span className="text-[#B91C1C]" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="quote-full-name"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="e.g., Juan Dela Cruz"
                    value={formData.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                    className={`w-full px-3.5 py-2.5 rounded border text-sm sm:text-base text-[#1B2A36] bg-white placeholder:text-[#94A3B8] transition-colors ${
                      errors.fullName ? 'border-[#B91C1C]' : 'border-[#C9D1D8] focus:border-[#1E6FA8]'
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="error-full-name"
                      role="alert"
                      className="mt-1.5 text-xs text-[#B91C1C] flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="quote-phone"
                    className="block text-sm font-medium text-[#1B2A36] mb-1.5"
                  >
                    Phone Number <span className="text-[#B91C1C]" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="quote-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="e.g., 0917 123 4567"
                    value={formData.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    className={`w-full px-3.5 py-2.5 rounded border text-sm sm:text-base text-[#1B2A36] bg-white placeholder:text-[#94A3B8] tabular-nums transition-colors ${
                      errors.phone ? 'border-[#B91C1C]' : 'border-[#C9D1D8] focus:border-[#1E6FA8]'
                    }`}
                  />
                  {errors.phone && (
                    <p
                      id="error-phone"
                      role="alert"
                      className="mt-1.5 text-xs text-[#B91C1C] flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                {/* Email (Optional) */}
                <div>
                  <label
                    htmlFor="quote-email"
                    className="block text-sm font-medium text-[#1B2A36] mb-1.5"
                  >
                    Email <span className="text-xs font-normal text-[#647482]">(optional)</span>
                  </label>
                  <input
                    id="quote-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="e.g., juan@email.com"
                    value={formData.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`w-full px-3.5 py-2.5 rounded border text-sm sm:text-base text-[#1B2A36] bg-white placeholder:text-[#94A3B8] transition-colors ${
                      errors.email ? 'border-[#B91C1C]' : 'border-[#C9D1D8] focus:border-[#1E6FA8]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      role="alert"
                      className="mt-1.5 text-xs text-[#B91C1C] flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Service Needed */}
                <div>
                  <label
                    htmlFor="quote-service"
                    className="block text-sm font-medium text-[#1B2A36] mb-1.5"
                  >
                    Service Needed <span className="text-[#B91C1C]" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="quote-service"
                    name="serviceNeeded"
                    required
                    value={formData.serviceNeeded}
                    onChange={(e) => handleFieldChange('serviceNeeded', e.target.value)}
                    aria-invalid={Boolean(errors.serviceNeeded)}
                    aria-describedby={errors.serviceNeeded ? 'error-service' : undefined}
                    className={`w-full px-3.5 py-2.5 rounded border text-sm sm:text-base text-[#1B2A36] bg-white transition-colors ${
                      errors.serviceNeeded
                        ? 'border-[#B91C1C]'
                        : 'border-[#C9D1D8] focus:border-[#1E6FA8]'
                    }`}
                  >
                    <option value="">Select a service...</option>
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                  {errors.serviceNeeded && (
                    <p
                      id="error-service"
                      role="alert"
                      className="mt-1.5 text-xs text-[#B91C1C] flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.serviceNeeded}</span>
                    </p>
                  )}
                </div>

                {/* Project Type */}
                <fieldset>
                  <legend className="block text-sm font-medium text-[#1B2A36] mb-2">
                    Project Type
                  </legend>
                  <div className="grid grid-cols-2 gap-2.5">
                    {(['Residential', 'Commercial'] as ProjectTypeOption[]).map((option) => {
                      const checked = formData.projectType === option;
                      return (
                        <label
                          key={option}
                          className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded border text-sm font-medium cursor-pointer transition-colors ${
                            checked
                              ? 'border-[#1E6FA8] bg-[#F4F8FB] text-[#0F3D5E]'
                              : 'border-[#C9D1D8] bg-white text-[#647482] hover:border-[#1E6FA8]/60'
                          }`}
                        >
                          <input
                            type="radio"
                            name="projectType"
                            value={option}
                            checked={checked}
                            onChange={() => handleFieldChange('projectType', option)}
                            className="accent-[#1E6FA8]"
                          />
                          <span>{option}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Preferred Contact Method */}
                <fieldset>
                  <legend className="block text-sm font-medium text-[#1B2A36] mb-2">
                    Preferred Contact Method
                  </legend>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Call', 'Text', 'Messenger'] as ContactMethodOption[]).map((method) => {
                      const checked = formData.preferredContact === method;
                      return (
                        <label
                          key={method}
                          className={`flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded border text-sm font-medium cursor-pointer transition-colors ${
                            checked
                              ? 'border-[#1E6FA8] bg-[#F4F8FB] text-[#0F3D5E]'
                              : 'border-[#C9D1D8] bg-white text-[#647482] hover:border-[#1E6FA8]/60'
                          }`}
                        >
                          <input
                            type="radio"
                            name="preferredContact"
                            value={method}
                            checked={checked}
                            onChange={() => handleFieldChange('preferredContact', method)}
                            className="accent-[#1E6FA8]"
                          />
                          <span>{method}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              </div>

              {/* Location / Address */}
              <div>
                <label
                  htmlFor="quote-location"
                  className="block text-sm font-medium text-[#1B2A36] mb-1.5"
                >
                  Location / Address <span className="text-[#B91C1C]" aria-hidden="true">*</span>
                </label>
                <input
                  id="quote-location"
                  name="location"
                  type="text"
                  required
                  autoComplete="street-address"
                  placeholder="e.g., Brgy. Wakas, Tayabas City, Quezon"
                  value={formData.location}
                  onChange={(e) => handleFieldChange('location', e.target.value)}
                  aria-invalid={Boolean(errors.location)}
                  aria-describedby={errors.location ? 'error-location' : undefined}
                  className={`w-full px-3.5 py-2.5 rounded border text-sm sm:text-base text-[#1B2A36] bg-white placeholder:text-[#94A3B8] transition-colors ${
                    errors.location ? 'border-[#B91C1C]' : 'border-[#C9D1D8] focus:border-[#1E6FA8]'
                  }`}
                />
                {errors.location && (
                  <p
                    id="error-location"
                    role="alert"
                    className="mt-1.5 text-xs text-[#B91C1C] flex items-center gap-1"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.location}</span>
                  </p>
                )}
              </div>

              {/* Project Details */}
              <div>
                <label
                  htmlFor="quote-details"
                  className="block text-sm font-medium text-[#1B2A36] mb-1.5"
                >
                  Project Details <span className="text-[#B91C1C]" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="quote-details"
                  name="projectDetails"
                  rows={4}
                  required
                  placeholder="Share approximate size, quantity, preferred frame color (white, black, analok, brown), or repair issue."
                  value={formData.projectDetails}
                  onChange={(e) => handleFieldChange('projectDetails', e.target.value)}
                  aria-invalid={Boolean(errors.projectDetails)}
                  aria-describedby={errors.projectDetails ? 'error-details' : undefined}
                  className={`w-full px-3.5 py-2.5 rounded border text-sm sm:text-base text-[#1B2A36] bg-white placeholder:text-[#94A3B8] transition-colors ${
                    errors.projectDetails
                      ? 'border-[#B91C1C]'
                      : 'border-[#C9D1D8] focus:border-[#1E6FA8]'
                  }`}
                />
                {errors.projectDetails && (
                  <p
                    id="error-details"
                    role="alert"
                    className="mt-1.5 text-xs text-[#B91C1C] flex items-center gap-1"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.projectDetails}</span>
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-xs text-[#647482]">
                  Fields marked with <span className="text-[#B91C1C]">*</span> are required.
                  Front-end estimate form preview.
                </p>
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded text-sm sm:text-base font-semibold bg-[#D99A32] text-[#102F46] hover:bg-[#E2AD56] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer hover:shadow-lg"
                >
                  Request My Free Estimate
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
