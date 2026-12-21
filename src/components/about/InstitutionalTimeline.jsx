import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { AdaptiveMotion } from '../common/AdaptiveMotion';
import { ABOUT_TIMELINE } from '../../data/aboutContent';

export function InstitutionalTimeline() {
  return (
    <section className="section-jnv bg-[var(--color-bg-primary)]">
      <ResponsiveContainer>
        <SectionHeading
          label="OUR JOURNEY"
          title="From Our Roots to Tomorrow."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--grid-gap)]">
          {ABOUT_TIMELINE.map((item, idx) => (
            <AdaptiveMotion
              key={item.year}
              delay={idx * 0.08}
              className="relative p-[var(--card-padding)] rounded-[var(--radius-lg)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)] flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-[var(--color-secondary)]">
                  0{idx + 1}
                </span>
                <p className="mt-2 text-2xl sm:text-3xl font-bold text-[var(--color-primary)] tracking-tight">
                  {item.year}
                </p>
                <h3 className="mt-3 text-base sm:text-lg font-semibold text-[var(--color-text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </AdaptiveMotion>
          ))}
        </div>
      </ResponsiveContainer>
    </section>
  );
}

