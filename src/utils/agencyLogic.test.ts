import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppInquiryUrl,
  formatWhatsAppInquiryMessage,
  validateContactForm,
  type ContactFormValues,
} from './contactForm';
import { filterPortfolioProjects, normalizeRoute } from './portfolioFilter';
import {
  AGENCY_INFO,
  CONTACT_SERVICE_OPTIONS,
  PORTFOLIO_PROJECTS,
  PRICING_DISCLOSURES,
  PRICING_PACKAGES,
  SERVICES_LIST,
  TEAM_MEMBERS,
} from '../config/agencyConfig';

const validValues: ContactFormValues = {
  fullName: 'Ayesha Khan',
  email: 'ayesha@example.com',
  phone: '+92 300 1234567',
  businessName: 'Crescent Studio',
  country: 'United Arab Emirates (UAE)',
  service: 'Custom Website Development',
  selectedPackage: 'Premium Business Website (PKR 60,000)',
  budget: '$399',
  projectDetails: 'We need a clean online storefront inquiry experience with mobile design.',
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
  assert.ok(msg.includes('Service: Custom Website Development'));
  assert.ok(!msg.includes('Package:'));
  assert.ok(msg.includes('Budget: Not specified'));
  assert.ok(msg.includes('Please contact me regarding the next steps.'));

  const withExtras = formatWhatsAppInquiryMessage(validValues);
  assert.ok(withExtras.includes('Country: United Arab Emirates (UAE)'));
  assert.ok(withExtras.includes('Package: Premium Business Website (PKR 60,000)'));
});

test('buildWhatsAppInquiryUrl encodes target number and message cleanly', () => {
  assert.equal(AGENCY_INFO.whatsappDisplay, '+92 322 6883101');
  assert.equal(AGENCY_INFO.whatsappDigits, '923226883101');
  assert.equal(AGENCY_INFO.whatsappUrl, 'https://wa.me/923226883101');
  const url = buildWhatsAppInquiryUrl(validValues);
  assert.ok(url.startsWith('https://wa.me/923226883101?text='));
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

test('pricing packages reflect updated rates, first-year domain/hosting, and Custom Quote', () => {
  assert.equal(PRICING_PACKAGES.length, 4);

  assert.equal(PRICING_PACKAGES[0].name, 'Basic Website');
  assert.equal(PRICING_PACKAGES[0].pkrPrice, 'PKR 25,000');
  assert.equal(PRICING_PACKAGES[0].usdPrice, '$179');

  assert.equal(PRICING_PACKAGES[1].name, 'Business Website');
  assert.equal(PRICING_PACKAGES[1].pkrPrice, 'PKR 40,000');
  assert.equal(PRICING_PACKAGES[1].usdPrice, '$279');

  const popular = PRICING_PACKAGES.filter((p) => p.isPopular);
  assert.equal(popular.length, 1);
  assert.equal(popular[0].name, 'Premium Business Website');
  assert.equal(popular[0].pkrPrice, 'PKR 60,000');
  assert.equal(popular[0].usdPrice, '$399');

  const customPkg = PRICING_PACKAGES[3];
  assert.equal(customPkg.name, 'Custom Website');
  assert.equal(customPkg.pkrPrice, 'Custom Quote');
  assert.equal(customPkg.usdPrice, 'Custom Quote');
  assert.ok(!JSON.stringify(PRICING_PACKAGES).includes('$499+'));
  assert.ok(PRICING_DISCLOSURES.some((d) => d.includes('first-year domain')));
});

test('services exclude Digital Marketing, E-Commerce, and SEO while keeping core offerings', () => {
  assert.equal(SERVICES_LIST.length, 4);
  assert.deepEqual(
    SERVICES_LIST.map((s) => s.title),
    [
      'Website Design & Development',
      'Custom Website Development',
      'Branding & Graphic Design',
      'Domain & Hosting Setup',
    ],
  );
  const serialized = `${JSON.stringify(SERVICES_LIST)} ${JSON.stringify(CONTACT_SERVICE_OPTIONS)} ${JSON.stringify(PRICING_PACKAGES)}`.toLowerCase();
  assert.ok(!serialized.includes('digital marketing'));
  assert.ok(!serialized.includes('e-commerce'));
  assert.ok(!serialized.includes('ecommerce'));
  assert.ok(!serialized.includes('seo'));
});

test('business working hours are 5:00 PM – 11:00 PM Mon–Sat and Closed Sunday (PKT)', () => {
  assert.equal(AGENCY_INFO.workingHours.weekdays, 'Monday – Saturday: 5:00 PM – 11:00 PM');
  assert.equal(AGENCY_INFO.workingHours.sunday, 'Sunday: Closed');
  assert.equal(AGENCY_INFO.workingHours.timezone, 'Pakistan Standard Time (PKT, UTC+5)');
  assert.equal(AGENCY_INFO.workingHours.schedule.length, 7);
  assert.equal(AGENCY_INFO.workingHours.schedule[6].day, 'Sunday');
  assert.equal(AGENCY_INFO.workingHours.schedule[6].hours, 'Closed');
});

test('team members exclude Abdul Rahman and keep Founder, Arman (QA Tester), and Umar', () => {
  assert.equal(TEAM_MEMBERS.length, 3);
  assert.deepEqual(
    TEAM_MEMBERS.map((m) => [m.name, m.position]),
    [
      ['Syed Razi Hussnain Shah', 'Web Developer & Founder'],
      ['Arman', 'QA Tester'],
      ['Umar Islam', 'Client Relations & Business Development Executive'],
    ],
  );
  const arman = TEAM_MEMBERS[1];
  assert.equal(arman.responsibilities.length, 4);
  const serializedTeam = JSON.stringify(TEAM_MEMBERS).toLowerCase();
  assert.ok(!serializedTeam.includes('abdul'));
  assert.ok(!serializedTeam.includes('ceo'));
});
