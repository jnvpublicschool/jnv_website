import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, BookOpen } from 'lucide-react';
import { MainLayout } from '../components/layout/MainLayout';
import { InnerPageHero } from '../components/common/InnerPageHero';
import { ResponsiveContainer } from '../components/common/ResponsiveContainer';
import { SectionHeading } from '../components/common/SectionHeading';
import { AdmissionEnquiry } from '../components/home/AdmissionEnquiry';
import { FACULTY_MEMBERS, FACULTY_SECTIONS } from '../data/faculty';

function FacultyVerticalCard({ member, widthClass }) {
  return (
    <article
      className={`${widthClass} group rounded-[var(--radius-md)] sm:rounded-[var(--radius-lg)] bg-[var(--color-surface)] border border-[var(--color-border)] overflow-hidden shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-shadow flex flex-col`}
    >
      <div className="aspect-[4/5] w-full overflow-hidden bg-[var(--color-primary-soft)]">
        <img
          src={member.image}
          alt={`${member.name} — ${member.role}, J.N.V. Public School`}
          loading="lazy"
          decoding="async"
          style={{ width: '100%', height: '100%' }}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="p-2.5 sm:p-4 lg:p-5 flex-1 flex flex-col justify-between gap-2.5 sm:gap-3">
        <div>
          <h3 className="text-[13px] sm:text-base lg:text-lg font-bold text-[var(--color-primary)] leading-snug">
            {member.name}
          </h3>
          <p className="mt-1 text-[12px] sm:text-xs lg:text-sm font-medium text-[var(--color-secondary)] leading-snug">
            {member.role}
          </p>

          <div className="mt-2 sm:mt-3 space-y-1 text-[11px] sm:text-xs text-[var(--color-text-secondary)]">
            {member.qualification && (
              <p className="flex items-start gap-1.5">
                <GraduationCap
                  className="w-3.5 h-3.5 text-[var(--color-primary)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{member.qualification}</span>
              </p>
            )}
            {member.expertise && (
              <p className="flex items-start gap-1.5">
                <BookOpen
                  className="w-3.5 h-3.5 text-[var(--color-accent-hover)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{member.expertise}</span>
              </p>
            )}
          </div>
        </div>

        <Link
          to={`/faculty/${member.slug}`}
          className="mt-1 inline-flex items-center justify-center gap-1.5 w-full min-h-[44px] px-3 py-2 rounded-[var(--radius-sm)] bg-[var(--color-primary-soft)] hover:bg-[var(--color-primary)] text-[var(--color-primary)] hover:text-white text-xs sm:text-sm font-semibold transition-colors"
        >
          <span>View Profile</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

function LeadershipCard({ member }) {
  return (
    <article className="w-[calc(50%-6px)] sm:w-[calc(50%-10px)] lg:w-[calc(50%-12px)] group rounded-[var(--radius-md)] sm:rounded-[var(--radius-lg)] bg-[var(--color-surface)] border border-[var(--color-border)] overflow-hidden shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-shadow flex flex-col lg:flex-row">
      <div className="aspect-[4/5] w-full lg:w-44 xl:w-48 lg:aspect-auto shrink-0 overflow-hidden bg-[var(--color-primary-soft)]">
        <img
          src={member.image}
          alt={`${member.name} — ${member.role}, J.N.V. Public School`}
          loading="lazy"
          decoding="async"
          style={{ width: '100%', height: '100%' }}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="p-2.5 sm:p-4 lg:p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h3 className="text-[13px] sm:text-base lg:text-xl font-bold text-[var(--color-primary)] leading-snug">
            {member.name}
          </h3>
          <p className="mt-1 text-[12px] sm:text-xs lg:text-sm font-medium text-[var(--color-secondary)] leading-snug">
            {member.role}
          </p>

          <div className="mt-2.5 sm:mt-3 space-y-1 text-[11px] sm:text-xs lg:text-sm text-[var(--color-text-secondary)]">
            {member.qualification && (
              <p className="flex items-start gap-1.5">
                <GraduationCap
                  className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[var(--color-primary)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{member.qualification}</span>
              </p>
            )}
            {member.expertise && (
              <p className="flex items-start gap-1.5">
                <BookOpen
                  className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[var(--color-accent-hover)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{member.expertise}</span>
              </p>
            )}
          </div>
        </div>

        <Link
          to={`/faculty/${member.slug}`}
          className="inline-flex items-center justify-center gap-1.5 w-full lg:w-fit min-h-[44px] px-4 py-2 rounded-[var(--radius-sm)] bg-[var(--color-primary-soft)] hover:bg-[var(--color-primary)] text-[var(--color-primary)] hover:text-white text-xs sm:text-sm font-semibold transition-colors"
        >
          <span>View Profile</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function Faculty() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    document.title = 'Faculty & Educators | J.N.V. Public School, Charthari';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Meet the dedicated educators, school leadership, department heads and teaching faculty of J.N.V. Public School, Charthari.'
      );
    }
  }, []);

  return (
    <MainLayout onOpenEnquiry={() => setEnquiryOpen(true)}>
      <InnerPageHero
        breadcrumbLabel="Faculty"
        sectionLabel="MEET OUR EDUCATORS"
        title="Our Faculty & Leadership"
        supportingTitle="Dedicated Educators Shaping Young Minds."
        description="Meet the Principal, Vice Principal, Faculty Heads and Teachers committed to nurturing curiosity, character and academic growth at J.N.V. Public School, Charthari."
        imageSrc="/images/hero-6.png"
        imageAlt="J.N.V. Public School faculty and students"
      />

      {FACULTY_SECTIONS.map((section, sectionIdx) => {
        const members = FACULTY_MEMBERS.filter((m) => m.section === section.id);
        const bgClass =
          sectionIdx % 2 === 0
            ? 'bg-[var(--color-bg-primary)]'
            : 'bg-[var(--color-bg-secondary)]';

        const widthClass =
          section.id === 'academic-leadership'
            ? 'w-[calc(50%-6px)] sm:w-[calc(50%-10px)] md:w-[calc(33.333%-14px)] xl:w-[calc(20%-20px)]'
            : 'w-[calc(50%-6px)] sm:w-[calc(50%-10px)] md:w-[calc(33.333%-14px)] lg:w-[calc(25%-18px)]';

        return (
          <section key={section.id} className={`py-8 sm:py-12 lg:py-14 ${bgClass}`}>
            <ResponsiveContainer>
              <SectionHeading title={section.title} description={section.subtitle} />

              <div className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-3 sm:gap-5 lg:gap-6">
                {section.id === 'school-leadership'
                  ? members.map((member) => (
                      <LeadershipCard key={member.slug} member={member} />
                    ))
                  : members.map((member) => (
                      <FacultyVerticalCard
                        key={member.slug}
                        member={member}
                        widthClass={widthClass}
                      />
                    ))}
              </div>
            </ResponsiveContainer>
          </section>
        );
      })}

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
