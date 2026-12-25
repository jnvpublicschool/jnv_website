import { CalendarCheck, Bus, FileCheck2, HeartPulse, Compass } from 'lucide-react';
import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { AdaptiveMotion } from '../common/AdaptiveMotion';
import { WELFARE_INITIATIVES } from '../../data/welfareInitiatives';

const ICON_MAP = {
  CalendarCheck,
  Bus,
  FileCheck2,
  HeartPulse,
  Compass,
};

export function WelfareInitiatives() {
  return (
    <section id="welfare-initiatives" className="section-jnv bg-[var(--color-bg-light-orange)]">
      <ResponsiveContainer>
        <SectionHeading
          label="THE JNV DIFFERENCE"
          title="Education with Purpose. Care with Commitment."
          description="Our commitment to education extends beyond academics. Through thoughtful initiatives, we aim to support students, reduce the financial burden on families and create meaningful learning experiences."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {WELFARE_INITIATIVES.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Compass;
            const isFeatured = Boolean(item.featured);
            const colSpanClass = isFeatured
              ? 'md:col-span-2 lg:col-span-3 bg-[var(--color-primary)] text-white border-transparent'
              : idx === 3
              ? 'lg:col-span-3 bg-white border-[var(--color-border)] shadow-[var(--shadow-sm)]'
              : 'lg:col-span-2 bg-white border-[var(--color-border)] shadow-[var(--shadow-sm)]';

            return (
              <AdaptiveMotion
                key={item.id}
                delay={idx * 0.06}
                className={`rounded-[var(--radius-lg)] border p-[var(--card-padding)] flex flex-col justify-between transition-transform duration-[var(--transition-normal)] hover-lift hover:-translate-y-1 ${colSpanClass}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`text-xs font-bold tracking-widest uppercase ${
                      isFeatured ? 'text-[var(--color-accent)]' : 'text-[var(--color-secondary)]'
                    }`}
                  >
                    Initiative {item.number}
                  </span>
                  <div
                    className={`w-11 h-11 rounded-[var(--radius-md)] flex items-center justify-center ${
                      isFeatured
                        ? 'bg-white/10 text-[var(--color-accent)]'
                        : 'bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                </div>

                <div className="mt-8">
                  <p
                    className={`text-3xl sm:text-4xl font-bold tracking-tight ${
                      isFeatured ? 'text-[var(--color-accent)]' : 'text-[var(--color-primary)]'
                    }`}
                  >
                    {item.highlight}
                  </p>
                  <h3
                    className={`mt-2 text-lg font-semibold ${
                      isFeatured ? 'text-white' : 'text-[var(--color-text-primary)]'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2 text-sm sm:text-base leading-relaxed ${
                      isFeatured ? 'text-slate-200' : 'text-[var(--color-text-secondary)]'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </AdaptiveMotion>
            );
          })}
        </div>
      </ResponsiveContainer>
    </section>
  );
}

