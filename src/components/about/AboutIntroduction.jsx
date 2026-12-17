import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { AdaptiveMotion } from '../common/AdaptiveMotion';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { assetUrl } from '../../utils/assetUrl';

export function AboutIntroduction() {
  const details = [
    { label: 'Established', value: SCHOOL_INFO.establishedDisplay },
    { label: 'Recognition Year', value: String(SCHOOL_INFO.recognitionYear) },
    { label: 'UDISE+ Code', value: SCHOOL_INFO.udiseCode },
    { label: 'Location', value: SCHOOL_INFO.location },
    { label: 'Manager', value: SCHOOL_INFO.managerName },
  ];

  return (
    <section className="section-jnv bg-[var(--color-bg-primary)]">
      <ResponsiveContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--grid-gap)] items-center">
          <AdaptiveMotion className="lg:col-span-6">
            <SectionHeading
              label="OUR INSTITUTION"
              title="Building Knowledge. Inspiring Generations."
            />
            <div className="mt-6 space-y-4 text-[var(--color-text-secondary)] leading-relaxed">
              <p>
                {SCHOOL_INFO.brandName}, {SCHOOL_INFO.location}, formally known as{' '}
                {SCHOOL_INFO.fullName}, was established on {SCHOOL_INFO.establishedDisplay} and
                received recognition in {SCHOOL_INFO.recognitionYear}.
              </p>
              <p>
                The institution is committed to education, student development and social welfare.
                We believe that meaningful education extends beyond academic learning and plays an
                important role in developing curiosity, responsibility and character.
              </p>
              <p>
                Through thoughtful educational initiatives and a commitment to supporting students
                and their families, {SCHOOL_INFO.brandName} strives to create an environment where
                children can learn, explore and grow.
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-[var(--color-border)]">
              {details.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-semibold text-[var(--color-primary)]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </AdaptiveMotion>

          <AdaptiveMotion delay={0.1} className="lg:col-span-6">
            <div className="rounded-[var(--radius-lg)] overflow-hidden border border-[var(--color-border)] shadow-[var(--shadow-md)] aspect-[4/3]">
              <img
                src={assetUrl('/images/jnv-public-school-classroom.png')}
                alt="Students learning in a classroom at J.N.V. Public School, Charthari"
                width={1672}
                height={941}
                loading="lazy"
                decoding="async"
                style={{ width: '100%', height: '100%' }}
                className="w-full h-full object-cover"
              />
            </div>
          </AdaptiveMotion>
        </div>
      </ResponsiveContainer>
    </section>
  );
}

