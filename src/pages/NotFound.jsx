import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Home, Phone, ArrowRight } from 'lucide-react';
import { MainLayout } from '../components/layout/MainLayout';
import { ResponsiveContainer } from '../components/common/ResponsiveContainer';
import { Button } from '../components/common/Button';
import { AdmissionEnquiry } from '../components/home/AdmissionEnquiry';
import { SCHOOL_INFO } from '../data/schoolInfo';

export function NotFound() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <MainLayout onOpenEnquiry={() => setEnquiryOpen(true)}>
      <section className="section-jnv bg-[var(--color-bg-primary)]">
        <ResponsiveContainer className="text-center max-w-2xl mx-auto py-8 sm:py-14">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-secondary)]">
            404 — PAGE NOT FOUND
          </p>
          <h1
            className="mt-3 font-bold leading-tight text-[var(--color-primary)]"
            style={{ fontSize: 'var(--heading-section)' }}
          >
            Page Not Found
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-secondary)] leading-relaxed">
            The page you requested on {SCHOOL_INFO.brandName}, {SCHOOL_INFO.location} could not
            be found or may have moved.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button variant="primary" href="/">
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>Return to Homepage</span>
            </Button>
            <Button variant="outline" href="/admissions">
              <span>Admissions</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary)] hover:text-[var(--color-secondary)] px-3 py-2"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Contact School Office</span>
            </Link>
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
