import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { AdaptiveMotion } from '../common/AdaptiveMotion';
import { SCHOOL_INFO, getYearsOfJourney } from '../../data/schoolInfo';

export function InstitutionalHighlights() {
  const yearsOfJourney = getYearsOfJourney();

  const stats = [
    { value: String(SCHOOL_INFO.establishedYear), label: 'Year of Establishment' },
    { value: String(SCHOOL_INFO.recognitionYear), label: 'Year of Recognition' },
    { value: `${yearsOfJourney}+`, label: 'Years of Educational Journey' },
    { value: '05', label: 'Educational & Welfare Initiatives' },
  ];

  return (
    <section
      id="highlights"
      aria-label="Institutional Highlights"
      className="py-14 sm:py-16 bg-gradient-to-r from-[#051675] to-[#031052] text-white"
    >
      <ResponsiveContainer>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {stats.map((stat, idx) => (
            <AdaptiveMotion
              key={stat.label}
              delay={idx * 0.06}
              className="lg:border-r lg:last:border-r-0 lg:border-white/15 lg:pr-6"
            >
              <p className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--color-accent)]">
                {stat.value}
              </p>
              <p className="mt-2 text-sm sm:text-base text-slate-200 font-medium">
                {stat.label}
              </p>
            </AdaptiveMotion>
          ))}
        </div>
      </ResponsiveContainer>
    </section>
  );
}

