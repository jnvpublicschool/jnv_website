import { useEffect, useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Hash,
  Send,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { MainLayout } from '../components/layout/MainLayout';
import { InnerPageHero } from '../components/common/InnerPageHero';
import { ResponsiveContainer } from '../components/common/ResponsiveContainer';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import { FormField } from '../components/common/FormField';
import { AdmissionEnquiry } from '../components/home/AdmissionEnquiry';
import { SCHOOL_INFO } from '../data/schoolInfo';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  mobile: '',
  enquiryType: 'General Enquiry',
  subject: '',
  message: '',
  website: '', // honeypot
};

const ENQUIRY_TYPES = [
  'General Enquiry',
  'Admissions',
  'Academics',
  'Transportation',
  'Other',
];

export function Contact() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    document.title = 'Contact Us | J.N.V. Public School, Charthari';
  }, []);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) {
      next.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!form.subject.trim()) next.subject = 'Subject is required.';
    if (!form.message.trim()) next.message = 'Message is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'loading') return;
    setServerError('');
    if (!validate()) return;

    setStatus('loading');
    try {
      const apiUrl =
        import.meta.env.VITE_CONTACT_API_URL || 'https://jnv-website.vercel.app/api/contact';
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('Server returned an unexpected response. Please try again later.');
      }
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Unable to send message right now.');
      }
      setStatus('success');
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus('error');
      setServerError(
        err?.message ||
          `Could not send message. Please call ${SCHOOL_INFO.contact.phone} or email ${SCHOOL_INFO.contact.email}.`
      );
    }
  };

  const inputClass =
    'w-full min-h-[44px] px-3.5 py-2.5 rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-white text-sm text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-primary)]';

  const mapQuery = encodeURIComponent(SCHOOL_INFO.contact.address);

  return (
    <MainLayout onOpenEnquiry={() => setEnquiryOpen(true)}>
      <InnerPageHero
        breadcrumbLabel="Contact Us"
        sectionLabel="GET IN TOUCH"
        title="Contact J.N.V. Public School"
        supportingTitle="We Welcome Your Enquiries."
        description="Reach out to our school office in Charthari for admissions, student welfare information and general enquiries."
        imageSrc="/images/hero-7.png"
        imageAlt="J.N.V. Public School, Charthari"
      />

      {/* Contact Info Summary */}
      <section className="py-8 sm:py-12 bg-[var(--color-bg-secondary)] border-b border-[var(--color-border)]">
        <ResponsiveContainer>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="p-5 rounded-[var(--radius-md)] bg-white border border-[var(--color-border)]">
              <MapPin className="w-5 h-5 text-[var(--color-secondary)] mb-2.5" aria-hidden="true" />
              <h2 className="text-sm font-bold text-[var(--color-primary)]">Address</h2>
              <p className="mt-1 text-xs sm:text-sm text-[var(--color-text-secondary)]">
                {SCHOOL_INFO.contact.address}
              </p>
            </div>

            <div className="p-5 rounded-[var(--radius-md)] bg-white border border-[var(--color-border)]">
              <Phone className="w-5 h-5 text-[var(--color-secondary)] mb-2.5" aria-hidden="true" />
              <h2 className="text-sm font-bold text-[var(--color-primary)]">Phone</h2>
              <div className="mt-1 space-y-0.5 text-xs sm:text-sm text-[var(--color-text-secondary)]">
                <a href={`tel:${SCHOOL_INFO.contact.phone}`} className="block hover:text-[var(--color-primary)]">
                  {SCHOOL_INFO.contact.phone}
                </a>
                <a href={`tel:${SCHOOL_INFO.contact.secondaryPhone}`} className="block hover:text-[var(--color-primary)]">
                  {SCHOOL_INFO.contact.secondaryPhone}
                </a>
              </div>
            </div>

            <div className="p-5 rounded-[var(--radius-md)] bg-white border border-[var(--color-border)]">
              <Mail className="w-5 h-5 text-[var(--color-secondary)] mb-2.5" aria-hidden="true" />
              <h2 className="text-sm font-bold text-[var(--color-primary)]">Email</h2>
              <a
                href={`mailto:${SCHOOL_INFO.contact.email}`}
                className="mt-1 block text-xs sm:text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] break-all"
              >
                {SCHOOL_INFO.contact.email}
              </a>
            </div>

            <div className="p-5 rounded-[var(--radius-md)] bg-white border border-[var(--color-border)]">
              <Hash className="w-5 h-5 text-[var(--color-secondary)] mb-2.5" aria-hidden="true" />
              <h2 className="text-sm font-bold text-[var(--color-primary)]">UDISE+ Code</h2>
              <p className="mt-1 text-xs sm:text-sm text-[var(--color-text-secondary)]">
                {SCHOOL_INFO.udiseCode}
              </p>
            </div>
          </div>
        </ResponsiveContainer>
      </section>

      {/* Embedded Contact Form + Interactive Google Map */}
      <section className="py-8 sm:py-10 lg:py-12 bg-[var(--color-bg-primary)]">
        <ResponsiveContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left Column: Embedded Contact Form */}
            <div className="lg:col-span-7 p-4 sm:p-5 lg:p-6 rounded-[var(--radius-lg)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-secondary)]">
                  SEND A MESSAGE
                </p>
                <h2 className="mt-1 text-xl sm:text-2xl lg:text-[30px] font-bold leading-tight text-[var(--color-primary)]">
                  Write to Us
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-[var(--color-text-secondary)]">
                  Fill out the form below and our school office will get back to you.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3">
                {/* Honeypot */}
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormField id="fullName" label="Full Name" required error={errors.fullName}>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className={inputClass}
                      placeholder="Enter your full name"
                    />
                  </FormField>

                  <FormField id="email" label="Email Address" required error={errors.email}>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputClass}
                      placeholder="name@example.com"
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormField
                    id="mobile"
                    label="Mobile Number"
                    required
                    error={errors.mobile}
                    hint="10-digit Indian mobile number"
                  >
                    <input
                      id="mobile"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      className={inputClass}
                      placeholder="99XXXXXXXX"
                    />
                  </FormField>

                  <FormField id="enquiryType" label="Enquiry Type" required>
                    <select
                      id="enquiryType"
                      value={form.enquiryType}
                      onChange={(e) => setForm({ ...form, enquiryType: e.target.value })}
                      className={inputClass}
                    >
                      {ENQUIRY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </FormField>
                </div>

                <FormField id="subject" label="Subject" required error={errors.subject}>
                  <input
                    id="subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className={inputClass}
                    placeholder="Subject of your enquiry"
                  />
                </FormField>

                <FormField id="message" label="Message" required error={errors.message}>
                  <textarea
                    id="message"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`${inputClass} h-[80px] resize-none`}
                    placeholder="Write your message here..."
                  />
                </FormField>

                {status === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 p-3.5 rounded-[var(--radius-sm)] bg-[var(--color-success-soft)] text-[var(--color-success)] text-xs sm:text-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Your message has been sent successfully. A confirmation email has been sent to
                      your address.
                    </span>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-[var(--radius-sm)] bg-[var(--color-error-soft)] text-[var(--color-error)] text-xs sm:text-sm"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{serverError}</span>
                  </div>
                )}

                <div className="pt-2">
                  <Button type="submit" variant="primary" disabled={status === 'loading'}>
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Send Message</span>
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </div>

            {/* Right Column: Interactive Google Map + Address */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-[var(--radius-lg)] overflow-hidden border border-[var(--color-border)] shadow-[var(--shadow-sm)] aspect-[16/10] lg:aspect-[4/3] bg-[var(--color-bg-tertiary)]">
                <iframe
                  title="J.N.V. Public School, Charthari Location Map"
                  src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="p-4 sm:p-5 rounded-[var(--radius-lg)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)]">
                <h3 className="text-lg font-bold text-[var(--color-primary)]">
                  {SCHOOL_INFO.brandName}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  {SCHOOL_INFO.contact.address}
                </p>
                <div className="mt-4">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ResponsiveContainer>
      </section>

      {enquiryOpen && (
        <AdmissionEnquiry
          isModalOpen={enquiryOpen}
          onOpenModal={() => setEnquiryOpen(true)}
          onCloseModal={() => setEnquiryOpen(false)}
        />
      )}
    </MainLayout>
  );
}
