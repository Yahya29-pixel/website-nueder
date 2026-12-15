import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
  Settings,
} from 'lucide-react';
import { useAssets } from '../context/AssetContext';
import { BUSINESS_UNITS, COMPANY_INFO } from '../data/nuederData';
import { BrandLogo } from './BrandLogo';
import { Reveal } from './MotionPrimitives';

const INQUIRY_CATEGORIES = [
  'Water & Wastewater Treatment',
  'Renewable Energy & Solar Power',
  'Building Vertical Transportation & Hangar Doors',
  'Telecommunication & Managed Network',
  'Building Automation & IoT Systems',
  'Medical Device — Enagic Collaboration',
  'General Trading & Spare Parts Procurement',
];

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  category?: string;
  message?: string;
}

export const ContactAndFooterSection: React.FC = () => {
  const { contactEndpoint, preselectedProductInquiry, setIsAdminModalOpen } = useAssets();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [category, setCategory] = useState(INQUIRY_CATEGORIES[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const [submitState, setSubmitState] = useState<
    'idle' | 'submitting' | 'sent' | 'unconfigured' | 'error'
  >('idle');
  const [submitFeedback, setSubmitFeedback] = useState('');
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (!preselectedProductInquiry) return;
    if (preselectedProductInquiry.toLowerCase().includes('enagic')) {
      setCategory('Medical Device — Enagic Collaboration');
    } else if (
      preselectedProductInquiry.toLowerCase().includes('sensor') ||
      preselectedProductInquiry.toLowerCase().includes('lorawan') ||
      preselectedProductInquiry.toLowerCase().includes('smart')
    ) {
      setCategory('Building Automation & IoT Systems');
    } else if (
      preselectedProductInquiry.toLowerCase().includes('elevator') ||
      preselectedProductInquiry.toLowerCase().includes('escalator') ||
      preselectedProductInquiry.toLowerCase().includes('hangar') ||
      preselectedProductInquiry.toLowerCase().includes('stairlift')
    ) {
      setCategory('Building Vertical Transportation & Hangar Doors');
    } else {
      setCategory('Water & Wastewater Treatment');
    }
    setMessage(
      `We would like to request technical specifications and commercial consultation regarding: ${preselectedProductInquiry}.`
    );
  }, [preselectedProductInquiry]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid corporate or personal email address.';
    }
    if (!/^[+\d\s()-]{7,20}$/.test(phone.trim())) {
      nextErrors.phone = 'Please enter a valid telephone or mobile number.';
    }
    if (!company.trim()) {
      nextErrors.company = 'Please specify your company or institution name.';
    }
    if (!message.trim() || message.trim().length < 15) {
      nextErrors.message = 'Please provide project or requirement details (minimum 15 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildSummaryText = () =>
    [
      `Inquiry Category: ${category}`,
      `Name: ${name}`,
      `Company: ${company}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      '',
      'Message:',
      message,
    ].join('\n');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCopiedSummary(false);

    if (!validate()) {
      return;
    }

    // Never show a fake success message if no email backend / webhook endpoint is configured
    if (!contactEndpoint.trim()) {
      setSubmitState('unconfigured');
      setSubmitFeedback(
        'Form validated. No email server endpoint is currently configured for direct web delivery. Please send via your email client below or configure an endpoint (e.g. Formspree / API webhook) in the Administrator Asset Manager.'
      );
      return;
    }

    setSubmitState('submitting');
    setSubmitFeedback('');

    try {
      const response = await fetch(contactEndpoint.trim(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          company: company.trim(),
          category,
          message: message.trim(),
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Endpoint returned HTTP ${response.status}`);
      }

      setSubmitState('sent');
      setSubmitFeedback(
        'Your inquiry has been transmitted to the configured PT Nueder Indonesia endpoint.'
      );
      setName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setMessage('');
    } catch (err) {
      setSubmitState('error');
      setSubmitFeedback(
        err instanceof Error
          ? `Submission failed (${err.message}). Please use the direct email option below.`
          : 'Unable to reach the configured submission endpoint. Please email info@nueder-id.com directly.'
      );
    }
  };

  const handleCopyInquiry = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopiedSummary(true);
    } catch {
      setCopiedSummary(false);
    }
  };

  const mailtoHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `[Website Inquiry] ${category} — ${company}`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  const scrollToSection = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* SECTION O: CONTACT US */}
      <section id="contact" className="bg-[#071E43] text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Column: Contact Details & Wisma GKBI Map */}
            <div className="lg:col-span-5 space-y-8">
              <Reveal>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#13B8C5]">
                  Contact Us
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                  Let&apos;s Build Something Great Together
                </h2>
                <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
                  Connect with our team to discuss your engineering, technology, and infrastructure
                  requirements.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="space-y-5 border-t border-white/15 pt-7">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="h-5 w-5 text-[#13B8C5] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
                        Head Office
                      </p>
                      <p className="mt-1 text-sm font-medium text-white leading-relaxed">
                        {COMPANY_INFO.name}
                        <br />
                        {COMPANY_INFO.office.building}
                        <br />
                        {COMPANY_INFO.office.street}
                        <br />
                        {COMPANY_INFO.office.city}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="h-5 w-5 text-[#13B8C5] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
                        Telephone
                      </p>
                      <a
                        href="tel:+622157998080"
                        className="mt-1 inline-block font-mono text-sm font-medium text-white hover:text-[#13B8C5] transition-colors"
                      >
                        {COMPANY_INFO.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="h-5 w-5 text-[#13B8C5] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
                        Corporate Email
                      </p>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="mt-1 inline-block text-sm font-medium text-white hover:text-[#13B8C5] transition-colors"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Google Maps Embed — Wisma GKBI Jakarta */}
              <Reveal delay={0.18}>
                <div className="overflow-hidden rounded-lg border border-white/15 bg-[#051633]">
                  <iframe
                    title="PT Nueder Indonesia Office — Wisma GKBI Jakarta"
                    src="https://maps.google.com/maps?q=Wisma%20GKBI%20Jl.%20Jendral%20Sudirman%20Kav.%2028%20Jakarta%20Pusat&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-60 w-full border-0"
                  />
                </div>
              </Reveal>
            </div>

            {/* Right Column: Validated Corporate Inquiry Form */}
            <div className="lg:col-span-7">
              <Reveal delay={0.12}>
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-lg border border-white/15 bg-white p-6 sm:p-9 text-[#071E43]"
                >
                  <div className="border-b border-[#071E43]/10 pb-5 mb-6">
                    <h3 className="font-display text-xl font-bold text-[#071E43]">
                      Project &amp; Partnership Inquiry
                    </h3>
                    <p className="mt-1 text-xs text-[#071E43]/65">
                      Complete the form below to route your technical or commercial inquiry to our
                      Jakarta engineering desk.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#071E43] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Budi Santoso"
                        className="w-full rounded-md border border-[#071E43]/20 bg-white px-3.5 py-2.5 text-sm text-[#071E43] placeholder:text-[#071E43]/40 focus:border-[#0756A5] focus:outline-none focus:ring-2 focus:ring-[#0756A5]/20"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-700">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#071E43] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full rounded-md border border-[#071E43]/20 bg-white px-3.5 py-2.5 text-sm text-[#071E43] placeholder:text-[#071E43]/40 focus:border-[#0756A5] focus:outline-none focus:ring-2 focus:ring-[#0756A5]/20"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-[#071E43] mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+62 812 ..."
                        className="w-full rounded-md border border-[#071E43]/20 bg-white px-3.5 py-2.5 text-sm text-[#071E43] placeholder:text-[#071E43]/40 focus:border-[#0756A5] focus:outline-none focus:ring-2 focus:ring-[#0756A5]/20"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-semibold text-[#071E43] mb-1.5"
                      >
                        Company / Institution *
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Organization name"
                        className="w-full rounded-md border border-[#071E43]/20 bg-white px-3.5 py-2.5 text-sm text-[#071E43] placeholder:text-[#071E43]/40 focus:border-[#0756A5] focus:outline-none focus:ring-2 focus:ring-[#0756A5]/20"
                      />
                      {errors.company && (
                        <p className="mt-1 text-xs text-red-700">{errors.company}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="contact-category"
                      className="block text-xs font-semibold text-[#071E43] mb-1.5"
                    >
                      Requirement Category *
                    </label>
                    <select
                      id="contact-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full rounded-md border border-[#071E43]/20 bg-white px-3.5 py-2.5 text-sm text-[#071E43] focus:border-[#0756A5] focus:outline-none focus:ring-2 focus:ring-[#0756A5]/20"
                    >
                      {INQUIRY_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#071E43] mb-1.5"
                    >
                      Project Scope / Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your site location, technical capacity, timeline, or product inquiry..."
                      className="w-full rounded-md border border-[#071E43]/20 bg-white px-3.5 py-2.5 text-sm text-[#071E43] placeholder:text-[#071E43]/40 focus:border-[#0756A5] focus:outline-none focus:ring-2 focus:ring-[#0756A5]/20"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-700">{errors.message}</p>
                    )}
                  </div>

                  {/* Honest Submission Status Feedback (Zero fake success states) */}
                  {submitState !== 'idle' && (
                    <div
                      role="status"
                      className={`mt-5 rounded-md border p-4 text-xs leading-relaxed ${
                        submitState === 'sent'
                          ? 'border-emerald-700/25 bg-emerald-50 text-emerald-900'
                          : submitState === 'error'
                          ? 'border-red-700/25 bg-red-50 text-red-900'
                          : 'border-[#0756A5]/25 bg-[#F3F7FB] text-[#071E43]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        {submitState === 'sent' ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                        ) : (
                          <AlertCircle className="h-4 w-4 text-[#0756A5] shrink-0 mt-0.5" />
                        )}
                        <div className="space-y-3">
                          <p className="font-medium">{submitFeedback}</p>

                          {(submitState === 'unconfigured' || submitState === 'error') && (
                            <div className="flex flex-wrap items-center gap-2.5">
                              <a
                                href={mailtoHref}
                                className="inline-flex items-center gap-1.5 rounded bg-[#071E43] px-3 py-1.5 font-semibold text-white hover:bg-[#0756A5] transition-colors"
                              >
                                <Mail className="h-3.5 w-3.5" />
                                <span>Open Email Client ({COMPANY_INFO.email})</span>
                              </a>
                              <button
                                type="button"
                                onClick={handleCopyInquiry}
                                className="inline-flex items-center gap-1.5 rounded border border-[#071E43]/20 bg-white px-3 py-1.5 font-semibold text-[#071E43] hover:bg-[#F3F7FB] transition-colors cursor-pointer"
                              >
                                <Copy className="h-3.5 w-3.5" />
                                <span>{copiedSummary ? 'Copied Summary' : 'Copy Inquiry Text'}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setIsAdminModalOpen(true)}
                                className="inline-flex items-center gap-1.5 rounded border border-[#0756A5]/30 bg-white px-3 py-1.5 font-semibold text-[#0756A5] hover:bg-[#F3F7FB] transition-colors cursor-pointer"
                              >
                                <Settings className="h-3.5 w-3.5" />
                                <span>Configure Webhook</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#071E43]/10 pt-5">
                    <p className="text-[11px] text-[#071E43]/55">
                      {contactEndpoint
                        ? 'Configured to submit via external webhook endpoint.'
                        : 'No external form webhook configured yet; direct email draft supported.'}
                    </p>
                    <button
                      type="submit"
                      disabled={submitState === 'submitting'}
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-[#071E43] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0756A5] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Send className="h-4 w-4" />
                      <span>{submitState === 'submitting' ? 'Sending...' : 'Send Inquiry'}</span>
                    </button>
                  </div>
                </form>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION P: CORPORATE FOOTER */}
      <footer className="bg-[#051633] text-white border-t border-white/10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Corporate Identity */}
            <div className="lg:col-span-4 space-y-4">
              <BrandLogo variant="light" />
              <p className="text-xs font-semibold tracking-wide text-[#13B8C5]">
                {COMPANY_INFO.tagline}
              </p>
              <p className="text-sm text-white/70 leading-relaxed max-w-sm">
                Established January 28, 2005 in Jakarta, PT Nueder Indonesia delivers multidisciplinary
                value engineering, EPC implementation, advanced technology supply, and managed services.
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-white/55 mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm text-white/80">
                {[
                  { label: 'Home', href: '#home' },
                  { label: 'About Us', href: '#about' },
                  { label: 'Our Business', href: '#business' },
                  { label: 'Products & Solutions', href: '#solutions' },
                  { label: 'Project Portfolio', href: '#projects' },
                  { label: 'Our Clients', href: '#clients' },
                  { label: 'Global Partnership', href: '#partnerships' },
                  { label: 'Documentation', href: '#documentation' },
                  { label: 'Company Legality', href: '#legality' },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="hover:text-[#13B8C5] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Business Units */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-white/55 mb-4">
                Business Units
              </h3>
              <ul className="space-y-2.5 text-sm text-white/80">
                {BUSINESS_UNITS.map((unit) => (
                  <li key={unit.id}>
                    <a
                      href="#business"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('#business');
                      }}
                      className="hover:text-[#13B8C5] transition-colors"
                    >
                      {unit.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-3 space-y-3 text-sm text-white/80">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-white/55 mb-4">
                Contact Information
              </h3>
              <p className="leading-relaxed">
                {COMPANY_INFO.office.building}
                <br />
                {COMPANY_INFO.office.street}
                <br />
                {COMPANY_INFO.office.city}
              </p>
              <p className="font-mono text-xs text-white/90">{COMPANY_INFO.phone}</p>
              <p>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-[#13B8C5] hover:underline"
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
            <p>
              &copy; {new Date().getFullYear()} PT Nueder Indonesia. All rights reserved.
            </p>
            <button
              type="button"
              onClick={() => setIsAdminModalOpen(true)}
              className="inline-flex items-center gap-1.5 text-white/60 hover:text-[#13B8C5] transition-colors cursor-pointer"
            >
              <Settings className="h-3.5 w-3.5" />
              <span>Administrator Asset &amp; Content Manager</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
