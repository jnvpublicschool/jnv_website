import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, GraduationCap, BookOpen, Phone } from 'lucide-react';
import { MainLayout } from '../components/layout/MainLayout';
import { ResponsiveContainer } from '../components/common/ResponsiveContainer';
import { Button } from '../components/common/Button';
import { AdmissionEnquiry } from '../components/home/AdmissionEnquiry';
import { getFacultyBySlug } from '../data/faculty';
import { SCHOOL_INFO } from '../data/schoolInfo';

export function FacultyProfile() {
  const { slug } = useParams();
  const member = getFacultyBySlug(slug);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    if (!member) {
      document.title = `Faculty Profile Not Found | ${SCHOOL_INFO.brandName}`;
      return;
    }
    document.title = `${member.name} – ${member.role} | ${SCHOOL_INFO.brandName}`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        `${member.name}, ${member.role} (${member.qualification}) at ${SCHOOL_INFO.brandName}, ${SCHOOL_INFO.location}. Subject specialization: ${member.expertise}.`
      );
    }
  }, [member]);

  if (!member) {
    return (
      <MainLayout onOpenEnquiry={() => setEnquiryOpen(true)}>
        <section className="section-jnv bg-[var(--color-bg-primary)]">
          <ResponsiveContainer className="text-center py-16">
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-primary)]">
              Faculty Profile Not Found
            </h1>
            <p className="mt-3 text-[var(--color-text-secondary)]">
              The requested faculty profile could not be found.
            </p>
            <div className="mt-6">
              <Button variant="primary" href="/faculty">
                Back to Faculty
              </Button>
            </div>
          </ResponsiveContainer>
        </section>
      </MainLayout>
    );
  }

  return (
    <MainLayout onOpenEnquiry={() => setEnquiryOpen(true)}>
      <section className="py-8 sm:py-12 lg:py-16 bg-[var(--color-bg-primary)]">
        <ResponsiveContainer>
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[var(--color-text-muted)]">
              <li>
                <Link to="/" className="hover:text-[var(--color-primary)] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li>
                <Link to="/faculty" className="hover:text-[var(--color-primary)] transition-colors">
                  Faculty
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li aria-current="page" className="text-[var(--color-primary)] font-semibold">
                {member.name}
              </li>
            </ol>
          </nav>

          {/* Profile Layout: Stacked on mobile, side-by-side on desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <div className="aspect-[4/5] max-w-md mx-auto lg:mx-0 rounded-[var(--radius-lg)] overflow-hidden border border-[var(--color-border)] shadow-[var(--shadow-md)] bg-[var(--color-primary-soft)]">
                <img
                  src={member.image}
                  alt={`${member.name} — ${member.role}, ${SCHOOL_INFO.brandName}`}
                  style={{ width: '100%', height: '100%' }}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-secondary)]">
                {SCHOOL_INFO.brandName}, {SCHOOL_INFO.location}
              </p>

              <h1
                className="mt-2 font-bold leading-[1.12] tracking-[-0.02em] text-[var(--color-primary)]"
                style={{ fontSize: 'var(--heading-section)' }}
              >
                {member.name}
              </h1>

              <p className="mt-2 text-lg sm:text-xl font-medium text-[var(--color-text-secondary)]">
                {member.role}
              </p>

              <p className="mt-6 text-base sm:text-lg text-[var(--color-text-secondary)] leading-relaxed">
                {member.name} — {member.role} at {SCHOOL_INFO.brandName}, {SCHOOL_INFO.location}.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {member.qualification && (
                  <div className="p-5 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)]">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                      <GraduationCap className="w-4 h-4 text-[var(--color-primary)]" aria-hidden="true" />
                      <span>Qualification</span>
                    </div>
                    <p className="mt-2 text-base sm:text-lg font-bold text-[var(--color-primary)]">
                      {member.qualification}
                    </p>
                  </div>
                )}

                {member.expertise && (
                  <div className="p-5 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)]">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                      <BookOpen className="w-4 h-4 text-[var(--color-secondary)]" aria-hidden="true" />
                      <span>Subjects</span>
                    </div>
                    <p className="mt-2 text-base sm:text-lg font-bold text-[var(--color-primary)]">
                      {member.expertise}
                    </p>
                  </div>
                )}

                {member.phone && (
                  <div className="p-5 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)]">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                      <Phone className="w-4 h-4 text-[var(--color-primary)]" aria-hidden="true" />
                      <span>Phone</span>
                    </div>
                    <a
                      href={`tel:${member.phone}`}
                      className="mt-2 block text-base sm:text-lg font-bold text-[var(--color-primary)] hover:text-[var(--color-secondary)] transition-colors"
                    >
                      {member.phone}
                    </a>
                  </div>
                )}
              </div>

              <div className="mt-10 pt-6 border-t border-[var(--color-border)]">
                <Link
                  to="/faculty"
                  className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[var(--color-primary)] hover:text-[var(--color-secondary)] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back to Faculty</span>
                </Link>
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

