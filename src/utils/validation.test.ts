import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateSliderPercentFromPointer,
  clampSliderPosition,
  formatTelHref,
  getNextFaqIndex,
  isValidPhilippinePhone,
  validateQuoteForm,
  type QuoteFormData,
} from './validation';

const validBaseForm: QuoteFormData = {
  fullName: 'Juan Dela Cruz',
  phone: '0917 123 4567',
  email: '',
  serviceNeeded: 'Windows & Sliding Windows',
  projectType: 'Residential',
  location: 'Brgy. Poblacion, Tayabas City',
  preferredContact: 'Call',
  projectDetails: 'Need 4 sliding windows for our living room renovation.',
};

test('validateQuoteForm accepts valid form with optional email omitted', () => {
  const result = validateQuoteForm(validBaseForm);
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('validateQuoteForm rejects empty required fields', () => {
  const result = validateQuoteForm({
    ...validBaseForm,
    fullName: '',
    phone: '',
    serviceNeeded: '',
    location: '',
    projectDetails: '',
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.serviceNeeded);
  assert.ok(result.errors.location);
  assert.ok(result.errors.projectDetails);
});

test('validateQuoteForm validates optional email only when provided', () => {
  const invalidEmail = validateQuoteForm({ ...validBaseForm, email: 'not-an-email' });
  assert.equal(invalidEmail.isValid, false);
  assert.ok(invalidEmail.errors.email);

  const validEmail = validateQuoteForm({ ...validBaseForm, email: 'juan@example.com' });
  assert.equal(validEmail.isValid, true);
});

test('isValidPhilippinePhone handles PH mobile and formatted variants', () => {
  assert.equal(isValidPhilippinePhone('0917 123 4567'), true);
  assert.equal(isValidPhilippinePhone('+639171234567'), true);
  assert.equal(isValidPhilippinePhone('042-793-1234'), true);
  assert.equal(isValidPhilippinePhone('123'), false);
  assert.equal(isValidPhilippinePhone('abc-def'), false);
});

test('formatTelHref formats local 09 numbers to +63 URI', () => {
  assert.equal(formatTelHref('0917 123 4567'), 'tel:+639171234567');
  assert.equal(formatTelHref('+639171234567'), 'tel:+639171234567');
});

test('Before/After slider helpers clamp bounds and compute pointer percentages', () => {
  assert.equal(clampSliderPosition(-10), 5);
  assert.equal(clampSliderPosition(120), 95);
  assert.equal(clampSliderPosition(52.4), 52);
  assert.equal(calculateSliderPercentFromPointer(250, 100, 300), 50);
  assert.equal(calculateSliderPercentFromPointer(100, 100, 300), 5);
  assert.equal(calculateSliderPercentFromPointer(400, 100, 300), 95);
  assert.equal(calculateSliderPercentFromPointer(100, 0, 0), 50);
});

test('getNextFaqIndex enforces single open FAQ item at a time', () => {
  assert.equal(getNextFaqIndex(null, 0), 0);
  assert.equal(getNextFaqIndex(0, 0), null);
  assert.equal(getNextFaqIndex(0, 2), 2);
});
