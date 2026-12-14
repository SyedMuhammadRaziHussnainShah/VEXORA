import { AGENCY_INFO } from '../config/agencyConfig';

export interface ContactFormValues {
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  country?: string;
  service: string;
  selectedPackage?: string;
  budget: string;
  projectDetails: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (e.g. name@company.com).';
  }

  const normalizedPhone = values.phone.replace(/[\s()-]/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your WhatsApp or phone number.';
  } else if (!/^\+?\d{7,16}$/.test(normalizedPhone)) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }

  if (!values.service.trim()) {
    errors.service = 'Please select the service you need.';
  }

  if (!values.projectDetails.trim()) {
    errors.projectDetails = 'Please share brief details about your project.';
  } else if (values.projectDetails.trim().length < 10) {
    errors.projectDetails = 'Please provide at least 10 characters describing your project.';
  }

  return errors;
}

export function formatWhatsAppInquiryMessage(values: ContactFormValues): string {
  const business = values.businessName.trim() || 'Not specified';
  const country = values.country?.trim() || 'Not specified';
  const pkg = values.selectedPackage?.trim();
  const budget = values.budget.trim() || 'Not specified';

  const lines = [
    'Hello VEXORA DIGITAL!',
    '',
    'I would like to discuss a project.',
    '',
    `Name: ${values.fullName.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Business: ${business}`,
    `Country: ${country}`,
    `Service: ${values.service.trim()}`,
  ];

  if (pkg) {
    lines.push(`Package: ${pkg}`);
  }

  lines.push(
    `Budget: ${budget}`,
    `Project Details: ${values.projectDetails.trim()}`,
    '',
    'Please contact me regarding the next steps.',
  );

  return lines.join('\n');
}

export function buildWhatsAppInquiryUrl(
  values: ContactFormValues,
  whatsappDigits: string = AGENCY_INFO.whatsappDigits,
): string {
  const message = formatWhatsAppInquiryMessage(values);
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
}
