import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { FACULTY_MEMBERS } from '../../data/faculty';

const FEATURED_SLUGS = [
  'nityanand-dwivedi',
  'anjani-kumar',
  'mohammad-anas',
  'prinshika-shukla',
];

export function FacultyPreview() {
  const featured = FEATURED_SLUGS.map((slug) =>
    FACULTY_MEMBERS.find((m) => m.slug === slug)
  ).filter(Boolean);

  return (
    <section id="faculty-preview" className="py-10 sm:py-14 lg:py-16 bg-[var(--color-bg-soft-orange)]">
      <ResponsiveContainer>
        <SectionHeading
          label="MEET OUR EDUCATORS"
          title="Our Academic Leadership"
          description="Experienced educators and faculty heads guiding students at J.N.V. Public School, Charthari."
        />

        <div className="mt-6 sm:mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {featured.map((member) => (
            <Link
              key={member.slug}
              to={`/faculty/${member.slug}`}
              className="group rounded-[var(--radius-md)] sm:rounded-[var(--radius-lg)] bg-[var(--color-surface)] border border-[var(--color-border)] overflow-hidden shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-shadow flex flex-col"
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

              <div className="p-2.5 sm:p-4 lg:p-5 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <h3 className="text-[13px] sm:text-base lg:text-lg font-bold text-[var(--color-primary)] leading-snug">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-[12px] sm:text-xs lg:text-sm font-medium text-[var(--color-secondary)] leading-snug">
                    {member.role}
                  </p>
                </div>

                {member.qualification && (
                  <p className="flex items-start gap-1.5 text-[11px] sm:text-xs text-[var(--color-text-secondary)] pt-1">
                    <GraduationCap
                      className="w-3.5 h-3.5 text-[var(--color-primary)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{member.qualification}</span>
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            to="/faculty"
            className="inline-flex items-center justify-center gap-2 min-h-[var(--button-height)] px-[var(--button-padding-x)] py-2.5 rounded-[var(--radius-sm)] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-[length:var(--font-button)] font-medium transition-colors shadow-[var(--shadow-sm)]"
          >
            <span>View All Faculty</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </ResponsiveContainer>
    </section>
  );
}

