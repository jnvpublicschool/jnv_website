import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { AdaptiveMotion } from '../common/AdaptiveMotion';
import { SCHOOL_INFO, getYearsOfJourney } from '../../data/schoolInfo';

export function AboutHighlights() {
  const years = getYearsOfJourney();
  const stats = [
    { value: String(SCHOOL_INFO.establishedYear), label: 'Established' },
    { value: String(SCHOOL_INFO.recognitionYear), label: 'Recognised' },
    { value: `${years}+`, label: 'Completed Years' },
    { value: '05', label: 'Educational & Welfare Initiatives' },
  ];

  return (
    <section className="section-jnv bg-[var(--color-primary)] text-white">
      <ResponsiveContainer>
        <SectionHeading
          inverse
          label="OUR JOURNEY IN NUMBERS"
          title="A Foundation Built on Commitment."
        />

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-[var(--grid-gap)]">
          {stats.map((stat, idx) => (
            <AdaptiveMotion
              key={stat.label}
              delay={idx * 0.06}
              className="lg:border-r lg:last:border-r-0 lg:border-white/15 lg:pr-6"
            >
              <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--color-accent)]">
                {stat.value}
              </p>
              <p className="mt-2 text-sm sm:text-base text-slate-200 font-medium">{stat.label}</p>
            </AdaptiveMotion>
          ))}
        </div>
      </ResponsiveContainer>
    </section>
  );
}

