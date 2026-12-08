import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppInquiryUrl,
  formatWhatsAppInquiryMessage,
  validateContactForm,
  type ContactFormValues,
} from './contactForm';
import { filterPortfolioProjects, normalizeRoute } from './portfolioFilter';
import { PORTFOLIO_PROJECTS } from '../config/agencyConfig';

const validValues: ContactFormValues = {
  fullName: 'Ayesha Khan',
  email: 'ayesha@example.com',
  phone: '+92 300 1234567',
  businessName: 'Crescent Studio',
  service: 'E-Commerce Solutions',
  budget: '$500 – $1,000',
  projectDetails: 'We need a clean online storefront with mobile checkout.',
};

test('validateContactForm rejects empty required fields', () => {
  const errors = validateContactForm({
    fullName: '',
    email: '',
    phone: '',
    businessName: '',
    service: '',
    budget: '',
    projectDetails: '',
  });
  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.service);
  assert.ok(errors.projectDetails);
  assert.equal(errors.businessName, undefined);
  assert.equal(errors.budget, undefined);
});

test('validateContactForm catches malformed email and short project details', () => {
  const errors = validateContactForm({
    ...validValues,
    email: 'invalid-email',
    projectDetails: 'Too short',
  });
  assert.ok(errors.email);
  assert.ok(errors.projectDetails);
  assert.equal(errors.fullName, undefined);
});

test('validateContactForm passes for valid inquiry', () => {
  const errors = validateContactForm(validValues);
  assert.deepEqual(errors, {});
});

test('formatWhatsAppInquiryMessage matches required message template', () => {
  const msg = formatWhatsAppInquiryMessage({
    ...validValues,
    businessName: '',
    budget: '',
  });
  assert.ok(msg.startsWith('Hello VEXORA DIGITAL!\n\nI would like to discuss a project.'));
  assert.ok(msg.includes('Name: Ayesha Khan'));
  assert.ok(msg.includes('Email: ayesha@example.com'));
  assert.ok(msg.includes('Phone: +92 300 1234567'));
  assert.ok(msg.includes('Business: Not specified'));
  assert.ok(msg.includes('Service: E-Commerce Solutions'));
  assert.ok(msg.includes('Budget: Not specified'));
  assert.ok(msg.includes('Please contact me regarding the next steps.'));
});

test('buildWhatsAppInquiryUrl encodes target number and message cleanly', () => {
  const url = buildWhatsAppInquiryUrl(validValues, '923200020928');
  assert.ok(url.startsWith('https://wa.me/923200020928?text='));
  assert.ok(url.includes(encodeURIComponent('Name: Ayesha Khan')));
});

test('normalizeRoute maps paths and html variants accurately', () => {
  assert.equal(normalizeRoute('/'), '/');
  assert.equal(normalizeRoute('/about/'), '/about');
  assert.equal(normalizeRoute('/services.html'), '/services');
  assert.equal(normalizeRoute('/portfolio'), '/portfolio');
  assert.equal(normalizeRoute('/contact'), '/contact');
  assert.equal(normalizeRoute('/unknown'), '/');
});

test('filterPortfolioProjects filters by category and preserves all on All Projects', () => {
  const all = filterPortfolioProjects(PORTFOLIO_PROJECTS, 'All Projects');
  assert.equal(all.length, PORTFOLIO_PROJECTS.length);

  const webOnly = filterPortfolioProjects(PORTFOLIO_PROJECTS, 'Websites');
  assert.ok(webOnly.every((item) => item.category === 'Websites'));
  assert.equal(webOnly.length, 1);

  const otherOnly = filterPortfolioProjects(PORTFOLIO_PROJECTS, 'Other Digital Solutions');
  assert.equal(otherOnly.length, 0);
});
