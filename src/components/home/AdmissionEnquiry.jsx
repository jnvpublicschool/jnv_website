import { useState } from 'react';
import { ArrowRight, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { FormField } from '../common/FormField';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { trackEvent } from '../../utils/analytics';

const INITIAL_FORM = {
  parentName: '',
  studentName: '',
  mobile: '',
  email: '',
  classInterested: '',
  message: '',
  consent: false,
};

export function AdmissionEnquiry({ isModalOpen, onOpenModal, onCloseModal }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const next = {};
    if (!form.parentName.trim()) next.parentName = 'Parent/Guardian name is required.';
    if (!form.studentName.trim()) next.studentName = 'Student name is required.';
    if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) {
      next.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!form.classInterested.trim()) {
      next.classInterested = 'Please specify the class interested in.';
    }
    if (!form.consent) {
      next.consent = 'Please confirm consent to be contacted regarding admissions.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setStatus('loading');
    try {
      const endpoint = `https://formsubmit.co/ajax/${SCHOOL_INFO.contact.email}`;
      const formattedSignature = [
        '--------------------------------------------------',
        `${SCHOOL_INFO.brandName} (${SCHOOL_INFO.fullName})`,
        SCHOOL_INFO.contact.address,
        `Phone: ${SCHOOL_INFO.contact.phone} / ${SCHOOL_INFO.contact.secondaryPhone}`,
        `Email: ${SCHOOL_INFO.contact.email} | UDISE+: ${SCHOOL_INFO.udiseCode}`,
        '--------------------------------------------------',
      ].join('\n');

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Admission Enquiry: ${form.studentName.trim()} (${form.classInterested.trim()})`,
          _template: 'table',
          _captcha: 'false',
          'Parent / Guardian Name': form.parentName.trim(),
          'Student Name': form.studentName.trim(),
          'Mobile Number': form.mobile.trim(),
          'Email Address': form.email.trim() || 'Not provided',
          'Class Interested In': form.classInterested.trim(),
          Message: form.message.trim() || 'No additional message',
          'Parent Consent': 'Confirmed',
          'School Signature': formattedSignature,
        }),
      });

      const data = await response.json();
      if (!response.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Unable to send enquiry at the moment.');
      }

      setStatus('success');
      trackEvent('admission_enquiry_submit', {
        class_interested: form.classInterested.trim(),
      });
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus('error');
      setServerError(
        err?.message ||
          `Could not submit online. Please call ${SCHOOL_INFO.contact.phone} or email ${SCHOOL_INFO.contact.email}.`
      );
    }
  };

  const handleClose = () => {
    if (status === 'loading') return;
    setStatus('idle');
    setServerError('');
    onCloseModal();
  };

  const inputClass =
    'w-full min-h-[38px] sm:min-h-[44px] px-3 sm:px-3.5 py-1.5 sm:py-2.5 rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-white text-sm text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-primary)]';

  return (
    <>
      <section
        id="admissions"
        className="section-jnv bg-gradient-to-br from-[var(--color-secondary)] to-[#5e141b] text-white"
      >
        <ResponsiveContainer className="text-center">
          <SectionHeading
            align="center"
            inverse
            label="YOUR CHILD'S NEXT CHAPTER"
            title="A Brighter Tomorrow Begins Here."
            description="Discover an educational journey built on knowledge, values, care and meaningful opportunities."
          />

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button
              variant="accent"
              onClick={() => {
                trackEvent('admission_enquiry_open', { source: 'admissions_cta' });
                onOpenModal();
              }}
            >
              <span>Enquire About Admissions</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <Button variant="outline-inverse" href="/contact-us">
              <span>Contact Our School</span>
            </Button>
          </div>
        </ResponsiveContainer>
      </section>

      <Modal isOpen={isModalOpen} onClose={handleClose} title="Admission Enquiry">
        {status === 'success' ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-[var(--color-success-soft)] text-[var(--color-success)] flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
            </div>
            <h4 className="text-xl font-bold text-[var(--color-primary)]">
              Enquiry Submitted Successfully
            </h4>
            <p className="text-sm text-[var(--color-text-secondary)] max-w-md mx-auto">
              Thank you for contacting {SCHOOL_INFO.brandName}. Your admission enquiry has been sent
              to our school office ({SCHOOL_INFO.contact.email}). We will contact you shortly.
            </p>
            <div className="pt-2">
              <Button variant="primary" onClick={handleClose}>
                Close
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-2.5 sm:space-y-4">
            <FormField
              id="parentName"
              label="Parent / Guardian Name"
              required
              error={errors.parentName}
            >
              <input
                id="parentName"
                type="text"
                value={form.parentName}
                onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                className={inputClass}
                placeholder="Enter full name"
              />
            </FormField>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              <FormField id="studentName" label="Student Name" required error={errors.studentName}>
                <input
                  id="studentName"
                  type="text"
                  value={form.studentName}
                  onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                  className={inputClass}
                  placeholder="Student name"
                />
              </FormField>

              <FormField
                id="classInterested"
                label="Class"
                required
                error={errors.classInterested}
              >
                <input
                  id="classInterested"
                  type="text"
                  value={form.classInterested}
                  onChange={(e) => setForm({ ...form, classInterested: e.target.value })}
                  className={inputClass}
                  placeholder="e.g. Class 6"
                />
              </FormField>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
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
                  placeholder="10-digit mobile"
                />
              </FormField>

              <FormField id="email" label="Email (Optional)" error={errors.email}>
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

            <FormField id="message" label="Message (Optional)">
              <textarea
                id="message"
                rows={2}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${inputClass} sm:min-h-[82px]`}
                placeholder="Any questions regarding admissions..."
              />
            </FormField>

            <div>
              <label className="flex items-start gap-2 text-[11px] sm:text-sm leading-snug text-[var(--color-text-secondary)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                  className="mt-0.5 sm:mt-1 w-4 h-4 shrink-0 accent-[var(--color-primary)]"
                />
                <span>
                  I consent to {SCHOOL_INFO.brandName}, {SCHOOL_INFO.location} contacting me
                  regarding this admission enquiry.
                </span>
              </label>
              {errors.consent && (
                <p role="alert" className="mt-1 text-xs font-medium text-[var(--color-error)]">
                  {errors.consent}
                </p>
              )}
            </div>

            {status === 'error' && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3 rounded-[var(--radius-sm)] bg-[var(--color-error-soft)] text-[var(--color-error)] text-xs sm:text-sm"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{serverError}</span>
              </div>
            )}

            <div className="pt-1 sm:pt-2 flex justify-end gap-2.5 sm:gap-3">
              <Button
                variant="ghost"
                onClick={handleClose}
                disabled={status === 'loading'}
                className="min-h-[38px] sm:min-h-[var(--button-height)]"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                disabled={status === 'loading'}
                className="min-h-[38px] sm:min-h-[var(--button-height)]"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <span>Submit Enquiry</span>
                )}
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
}
