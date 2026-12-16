import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppInquiryUrl,
  formatWhatsAppInquiryMessage,
  validateContactForm,
  type ContactFormValues,
} from './contactForm';
import { filterPortfolioProjects, normalizeRoute } from './portfolioFilter';
import { PORTFOLIO_PROJECTS, PRICING_PACKAGES, TEAM_MEMBERS } from '../config/agencyConfig';

const validValues: ContactFormValues = {
  fullName: 'Ayesha Khan',
  email: 'ayesha@example.com',
  phone: '+92 300 1234567',
  businessName: 'Crescent Studio',
  country: 'United Arab Emirates (UAE)',
  service: 'E-Commerce Solutions',
  selectedPackage: 'Premium Business (PKR 35,000)',
  budget: '$500 – $1,000',
  projectDetails: 'We need a clean online storefront with mobile checkout.',
};

test('validateContactForm rejects empty required fields', () => {
  const errors = validateContactForm({
    fullName: '',
    email: '',
    phone: '',
    businessName: '',
    country: '',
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
  assert.equal(errors.country, undefined);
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

test('formatWhatsAppInquiryMessage includes country, package, and fallback values', () => {
  const msg = formatWhatsAppInquiryMessage({
    ...validValues,
    businessName: '',
    country: '',
    selectedPackage: undefined,
    budget: '',
  });
  assert.ok(msg.startsWith('Hello VEXORA DIGITAL!\n\nI would like to discuss a project.'));
  assert.ok(msg.includes('Name: Ayesha Khan'));
  assert.ok(msg.includes('Email: ayesha@example.com'));
  assert.ok(msg.includes('Phone: +92 300 1234567'));
  assert.ok(msg.includes('Business: Not specified'));
  assert.ok(msg.includes('Country: Not specified'));
  assert.ok(msg.includes('Service: E-Commerce Solutions'));
  assert.ok(!msg.includes('Package:'));
  assert.ok(msg.includes('Budget: Not specified'));
  assert.ok(msg.includes('Please contact me regarding the next steps.'));

  const withExtras = formatWhatsAppInquiryMessage(validValues);
  assert.ok(withExtras.includes('Country: United Arab Emirates (UAE)'));
  assert.ok(withExtras.includes('Package: Premium Business (PKR 35,000)'));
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

test('filterPortfolioProjects includes NOIRÉ CONSTRUCTION and NOIRÉ BISTRO under Websites', () => {
  const all = filterPortfolioProjects(PORTFOLIO_PROJECTS, 'All Projects');
  assert.equal(all.length, PORTFOLIO_PROJECTS.length);

  assert.equal(all[0].name, 'NOIRÉ CONSTRUCTION');
  assert.equal(all[0].isConcept, true);
  assert.equal(all[0].projectUrl, 'https://noireconstruction.razi85512.workers.dev/');

  assert.equal(all[1].name, 'NOIRÉ BISTRO');
  assert.equal(all[1].displayCategory, 'Restaurant & Café Website');
  assert.equal(all[1].projectType, 'Premium Restaurant Website');
  assert.equal(all[1].isConcept, true);
  assert.equal(all[1].projectUrl, 'https://damositerestaurant.razi85512.workers.dev/');
  assert.equal(all[1].deliverables.length, 7);

  const webOnly = filterPortfolioProjects(PORTFOLIO_PROJECTS, 'Websites');
  assert.ok(webOnly.every((item) => item.category === 'Websites'));
  assert.equal(webOnly.length, 3);

  const otherOnly = filterPortfolioProjects(PORTFOLIO_PROJECTS, 'Other Digital Solutions');
  assert.equal(otherOnly.length, 0);
});

test('pricing packages include all five requested tiers with Premium Business popular', () => {
  assert.equal(PRICING_PACKAGES.length, 5);
  const popular = PRICING_PACKAGES.filter((p) => p.isPopular);
  assert.equal(popular.length, 1);
  assert.equal(popular[0].name, 'Premium Business');
  assert.equal(popular[0].pkrPrice, 'PKR 35,000');
  assert.equal(popular[0].usdPrice, '$199');
});

test('team members include all four official roles including Abdul Rahman', () => {
  assert.equal(TEAM_MEMBERS.length, 4);
  assert.deepEqual(
    TEAM_MEMBERS.map((m) => [m.name, m.position]),
    [
      ['Syed Razi Hussnain Shah', 'Web Developer & Founder'],
      ['Arman', 'Quality Assurance Specialist'],
      ['Umar Islam', 'Client Relations & Business Development Executive'],
      ['Abdul Rahman', 'Sales Outreach Executive'],
    ],
  );
  const abdul = TEAM_MEMBERS[3];
  assert.equal(abdul.responsibilities.length, 6);
  assert.ok(!abdul.responsibilities.join(' ').toLowerCase().includes('lead generation researcher'));
});
