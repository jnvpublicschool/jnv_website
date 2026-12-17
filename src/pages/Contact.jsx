import { useState } from 'react';
import { MapPin, Phone, Mail, Hash, ExternalLink } from 'lucide-react';
import { MainLayout } from '../components/layout/MainLayout';
import { InnerPageHero } from '../components/common/InnerPageHero';
import { ResponsiveContainer } from '../components/common/ResponsiveContainer';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import { AdmissionEnquiry } from '../components/home/AdmissionEnquiry';
import { SCHOOL_INFO } from '../data/schoolInfo';
import { trackEvent } from '../utils/analytics';

export function Contact() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <MainLayout onOpenEnquiry={() => setEnquiryOpen(true)}>
      <InnerPageHero
        breadcrumbLabel="Contact Us"
        sectionLabel="GET IN TOUCH"
        title="Contact J.N.V. Public School"
        supportingTitle="We Welcome Your Enquiries."
        description="Reach out to our school office in Charthari for admissions, student welfare information and general enquiries."
        imageSrc="/images/jnv-public-school-charthari-campus.png"
        imageAlt="J.N.V. Public School, Charthari campus"
      />

      <section className="section-jnv bg-[var(--color-bg-primary)]">
        <ResponsiveContainer>
          <SectionHeading
            label="SCHOOL OFFICE"
            title="Official Contact Information"
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--grid-gap)]">
            <div className="p-[var(--card-padding)] rounded-[var(--radius-lg)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)]">
              <MapPin className="w-6 h-6 text-[var(--color-secondary)] mb-4" aria-hidden="true" />
              <h3 className="text-base font-bold text-[var(--color-primary)]">Address</h3>
              <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                {SCHOOL_INFO.contact.address}
              </p>
              <a
                href={SCHOOL_INFO.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('directions_click', { location: 'contact_card' })}
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)] hover:text-[var(--color-secondary)] transition-colors"
              >
                <span>Get Directions on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="p-[var(--card-padding)] rounded-[var(--radius-lg)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)]">
              <Phone className="w-6 h-6 text-[var(--color-secondary)] mb-4" aria-hidden="true" />
              <h3 className="text-base font-bold text-[var(--color-primary)]">Phone</h3>
              <div className="mt-2 space-y-1 text-sm text-[var(--color-text-secondary)]">
                <a
                  href={`tel:${SCHOOL_INFO.contact.phone}`}
                  onClick={() => trackEvent('phone_click', { location: 'contact_card' })}
                  className="block hover:text-[var(--color-primary)]"
                >
                  {SCHOOL_INFO.contact.phone}
                </a>
                <a
                  href={`tel:${SCHOOL_INFO.contact.secondaryPhone}`}
                  onClick={() => trackEvent('phone_click', { location: 'contact_card_secondary' })}
                  className="block hover:text-[var(--color-primary)]"
                >
                  {SCHOOL_INFO.contact.secondaryPhone}
                </a>
              </div>
            </div>

            <div className="p-[var(--card-padding)] rounded-[var(--radius-lg)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)]">
              <Mail className="w-6 h-6 text-[var(--color-secondary)] mb-4" aria-hidden="true" />
              <h3 className="text-base font-bold text-[var(--color-primary)]">Email</h3>
              <a
                href={`mailto:${SCHOOL_INFO.contact.email}`}
                onClick={() => trackEvent('email_click', { location: 'contact_card' })}
                className="mt-2 block text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] break-all"
              >
                {SCHOOL_INFO.contact.email}
              </a>
            </div>

            <div className="p-[var(--card-padding)] rounded-[var(--radius-lg)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)]">
              <Hash className="w-6 h-6 text-[var(--color-secondary)] mb-4" aria-hidden="true" />
              <h3 className="text-base font-bold text-[var(--color-primary)]">UDISE+ Code</h3>
              <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                {SCHOOL_INFO.udiseCode}
              </p>
            </div>
          </div>

          <div className="mt-10">
            <Button variant="primary" onClick={() => setEnquiryOpen(true)}>
              Open Admission Enquiry Form
            </Button>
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

