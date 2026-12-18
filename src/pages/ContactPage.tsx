import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Globe,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import {
  AGENCY_INFO,
  CONTACT_SERVICE_OPTIONS,
  COUNTRY_OPTIONS,
} from '../config/agencyConfig';
import { WhatsAppIcon } from '../components/SocialIcons';
import {
  buildWhatsAppInquiryUrl,
  formatWhatsAppInquiryMessage,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/contactForm';

interface ContactPageProps {
  preselectedService?: string | null;
  preselectedPackage?: string | null;
  preselectedCountry?: string | null;
}

export function ContactPage({
  preselectedService,
  preselectedPackage,
  preselectedCountry,
}: ContactPageProps) {
  const [values, setValues] = useState<ContactFormValues>({
    fullName: '',
    email: '',
    phone: '',
    businessName: '',
    country: preselectedCountry || COUNTRY_OPTIONS[0],
    service: preselectedService || CONTACT_SERVICE_OPTIONS[0],
    selectedPackage: preselectedPackage || '',
    budget: '',
    projectDetails: '',
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);
  const [preparedMessage, setPreparedMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      service: preselectedService || prev.service,
      selectedPackage:
        preselectedPackage !== undefined ? preselectedPackage || '' : prev.selectedPackage,
      country: preselectedCountry || prev.country,
    }));
  }, [preselectedService, preselectedPackage, preselectedCountry]);

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (preparedWhatsAppUrl) {
      setPreparedWhatsAppUrl(null);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedWhatsAppUrl(null);
      return;
    }

    setErrors({});
    setPreparedMessage(formatWhatsAppInquiryMessage(values));
    setPreparedWhatsAppUrl(buildWhatsAppInquiryUrl(values, AGENCY_INFO.whatsappDigits));
  };

  const handleCopyMessage = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 space-y-12">
      <header className="max-w-2xl space-y-4">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#00C8FF]">
          CONTACT VEXORA DIGITAL
        </p>
        <h1
          className="font-display font-bold tracking-tight text-white leading-[1.1]"
          style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)' }}
        >
          Let&apos;s Build Something Great
        </h1>
        <p className="text-base leading-relaxed text-[#C8CED8] sm:text-lg">
          Have a project, business idea, or question? Get in touch with our remote team.
          We work with clients across Pakistan, USA, UK, UAE, Canada, and Australia.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Direct Contact Details */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-white/10 bg-[#071426]/65 p-6 sm:p-8 space-y-6">
            <h2 className="font-display text-xl font-bold text-white">
              Direct Contact Information
            </h2>

            <dl className="space-y-5 text-sm">
              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#00C8FF]" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#C8CED8]/70">Business Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href={AGENCY_INFO.emailHref}
                      className="font-medium text-white hover:text-[#00C8FF] break-all"
                    >
                      {AGENCY_INFO.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#00C8FF]" />
                <div>
                  <dt className="text-xs text-[#C8CED8]/70">Client WhatsApp</dt>
                  <dd className="mt-0.5">
                    <a
                      href={AGENCY_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-white hover:text-[#00C8FF] tabular-nums"
                    >
                      {AGENCY_INFO.whatsappDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#00C8FF]" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#C8CED8]/70">Direct Phone</dt>
                  <dd className="mt-0.5">
                    <a
                      href={AGENCY_INFO.phoneHref}
                      className="font-medium text-white hover:text-[#00C8FF] tabular-nums"
                    >
                      {AGENCY_INFO.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Globe className="mt-0.5 h-5 w-5 shrink-0 text-[#00C8FF]" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#C8CED8]/70">Location &amp; Service Area</dt>
                  <dd className="mt-0.5 font-medium text-white">
                    {AGENCY_INFO.businessModel}
                  </dd>
                  <dd className="text-xs text-[#C8CED8]/80">
                    {AGENCY_INFO.serviceAvailability}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#00C8FF]" aria-hidden="true" />
                <div className="w-full">
                  <dt className="text-xs text-[#C8CED8]/70">
                    Working Hours ({AGENCY_INFO.workingHours.timezone})
                  </dt>
                  <dd className="mt-1.5">
                    <ul className="space-y-1 text-xs">
                      {AGENCY_INFO.workingHours.schedule.map((entry) => (
                        <li
                          key={entry.day}
                          className="flex items-center justify-between gap-4 border-b border-white/5 pb-1 last:border-b-0 last:pb-0"
                        >
                          <span className="text-[#C8CED8]">{entry.day}</span>
                          <span
                            className={`font-medium tabular-nums ${
                              entry.hours === 'Closed' ? 'text-[#C8CED8]/60' : 'text-white'
                            }`}
                          >
                            {entry.hours}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="border-t border-white/10 pt-6 space-y-3">
              <div className="text-xs font-semibold text-[#C8CED8]/80">
                Quick Contact Channels
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                <a
                  href={AGENCY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#087BFF] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#00C8FF] hover:text-[#05070D]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={AGENCY_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#05070D] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#00C8FF] hover:text-[#00C8FF]"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Call</span>
                </a>

                <a
                  href={AGENCY_INFO.emailHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#05070D] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#00C8FF] hover:text-[#00C8FF]"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>
        </aside>

        {/* Right: Validated Project Inquiry Form */}
        <div className="lg:col-span-7">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/10 bg-[#071426]/65 p-6 sm:p-8 space-y-5"
          >
            <div className="space-y-1">
              <h2 className="font-display text-xl font-bold text-white">
                Project Inquiry Form
              </h2>
              <p className="text-xs text-[#C8CED8]/80">
                Complete the fields below to prepare a structured WhatsApp inquiry for your
                review before sending.
              </p>
            </div>

            {values.selectedPackage && (
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#00C8FF]/40 bg-[#05070D]/80 px-4 py-2.5 text-xs">
                <span className="text-[#C8CED8]">
                  Selected Package:{' '}
                  <strong className="text-white">{values.selectedPackage}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => handleChange('selectedPackage', '')}
                  className="text-[#00C8FF] hover:text-white whitespace-nowrap"
                >
                  Clear
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label htmlFor="fullName" className="block text-sm font-medium text-white">
                  Full Name <span className="text-[#00C8FF]">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={values.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                  placeholder="Your full name"
                  className="w-full min-h-[44px] rounded-lg border border-white/15 bg-[#05070D] px-3.5 py-2.5 text-sm text-white placeholder:text-[#C8CED8]/45 focus:border-[#00C8FF] focus:outline-none"
                />
                {errors.fullName && (
                  <p
                    id="fullName-error"
                    className="flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label htmlFor="email" className="block text-sm font-medium text-white">
                  Email Address <span className="text-[#00C8FF]">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={values.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  placeholder="you@company.com"
                  className="w-full min-h-[44px] rounded-lg border border-white/15 bg-[#05070D] px-3.5 py-2.5 text-sm text-white placeholder:text-[#C8CED8]/45 focus:border-[#00C8FF] focus:outline-none"
                />
                {errors.email && (
                  <p
                    id="email-error"
                    className="flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              {/* WhatsApp / Phone Number */}
              <div className="space-y-1.5">
                <label htmlFor="phone" className="block text-sm font-medium text-white">
                  WhatsApp / Phone Number <span className="text-[#00C8FF]">*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={values.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                  placeholder="+92 300 0000000"
                  className="w-full min-h-[44px] rounded-lg border border-white/15 bg-[#05070D] px-3.5 py-2.5 text-sm text-white placeholder:text-[#C8CED8]/45 focus:border-[#00C8FF] focus:outline-none"
                />
                {errors.phone && (
                  <p
                    id="phone-error"
                    className="flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>

              {/* Country */}
              <div className="space-y-1.5">
                <label htmlFor="country" className="block text-sm font-medium text-white">
                  Country
                </label>
                <select
                  id="country"
                  name="country"
                  value={values.country || COUNTRY_OPTIONS[0]}
                  onChange={(e) => handleChange('country', e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border border-white/15 bg-[#05070D] px-3.5 py-2.5 text-sm text-white focus:border-[#00C8FF] focus:outline-none"
                >
                  {COUNTRY_OPTIONS.map((country) => (
                    <option key={country} value={country} className="bg-[#05070D] text-white">
                      {country}
                    </option>
                  ))}
                </select>
              </div>

              {/* Business Name */}
              <div className="space-y-1.5">
                <label
                  htmlFor="businessName"
                  className="block text-sm font-medium text-white"
                >
                  Business Name <span className="text-xs text-[#C8CED8]/60">(Optional)</span>
                </label>
                <input
                  id="businessName"
                  name="businessName"
                  type="text"
                  value={values.businessName}
                  onChange={(e) => handleChange('businessName', e.target.value)}
                  placeholder="Your company or brand"
                  className="w-full min-h-[44px] rounded-lg border border-white/15 bg-[#05070D] px-3.5 py-2.5 text-sm text-white placeholder:text-[#C8CED8]/45 focus:border-[#00C8FF] focus:outline-none"
                />
              </div>

              {/* Estimated Budget */}
              <div className="space-y-1.5">
                <label htmlFor="budget" className="block text-sm font-medium text-white">
                  Estimated Budget{' '}
                  <span className="text-xs text-[#C8CED8]/60">(Optional)</span>
                </label>
                <input
                  id="budget"
                  name="budget"
                  type="text"
                  value={values.budget}
                  onChange={(e) => handleChange('budget', e.target.value)}
                  placeholder="e.g. $279 or PKR 40,000"
                  className="w-full min-h-[44px] rounded-lg border border-white/15 bg-[#05070D] px-3.5 py-2.5 text-sm text-white placeholder:text-[#C8CED8]/45 focus:border-[#00C8FF] focus:outline-none"
                />
              </div>

              {/* Service Required */}
              <div className="space-y-1.5 sm:col-span-2">
                <label htmlFor="service" className="block text-sm font-medium text-white">
                  Service Required <span className="text-[#00C8FF]">*</span>
                </label>
                <select
                  id="service"
                  name="service"
                  required
                  value={values.service}
                  onChange={(e) => handleChange('service', e.target.value)}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? 'service-error' : undefined}
                  className="w-full min-h-[44px] rounded-lg border border-white/15 bg-[#05070D] px-3.5 py-2.5 text-sm text-white focus:border-[#00C8FF] focus:outline-none"
                >
                  {CONTACT_SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option} className="bg-[#05070D] text-white">
                      {option}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p
                    id="service-error"
                    className="flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.service}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Project Details */}
            <div className="space-y-1.5">
              <label
                htmlFor="projectDetails"
                className="block text-sm font-medium text-white"
              >
                Project Details <span className="text-[#00C8FF]">*</span>
              </label>
              <textarea
                id="projectDetails"
                name="projectDetails"
                rows={4}
                required
                value={values.projectDetails}
                onChange={(e) => handleChange('projectDetails', e.target.value)}
                aria-invalid={Boolean(errors.projectDetails)}
                aria-describedby={
                  errors.projectDetails ? 'projectDetails-error' : undefined
                }
                placeholder="Tell us about your goals, timeline, and key features..."
                className="w-full rounded-lg border border-white/15 bg-[#05070D] px-3.5 py-2.5 text-sm text-white placeholder:text-[#C8CED8]/45 focus:border-[#00C8FF] focus:outline-none"
              />
              {errors.projectDetails && (
                <p
                  id="projectDetails-error"
                  className="flex items-center gap-1.5 text-xs text-rose-400"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.projectDetails}</span>
                </p>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#087BFF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#00C8FF] hover:text-[#05070D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8FF] sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send Project Inquiry</span>
              </button>
            </div>

            {/* Transparent WhatsApp Review & Launch Confirmation */}
            {preparedWhatsAppUrl && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl border border-[#00C8FF]/45 bg-[#05070D] p-5 space-y-4"
              >
                <div className="space-y-1">
                  <h3 className="font-display text-base font-semibold text-white">
                    Ready to Open WhatsApp
                  </h3>
                  <p className="text-xs leading-relaxed text-[#C8CED8]">
                    Your inquiry is formatted below and has not been sent automatically.
                    Click the button below to open WhatsApp ({AGENCY_INFO.whatsappDisplay}) so
                    you can review and send your message directly.
                  </p>
                </div>

                <pre className="max-h-48 overflow-y-auto whitespace-pre-wrap rounded-lg border border-white/10 bg-[#071426]/60 p-3.5 font-mono text-xs text-[#C8CED8]">
                  {preparedMessage}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={preparedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#087BFF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#00C8FF] hover:text-[#05070D]"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Open WhatsApp to Review &amp; Send</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#071426] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#00C8FF]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#00C8FF]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
