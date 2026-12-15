import { CalendarCheck, Bus, FileCheck2, HeartPulse, Compass } from 'lucide-react';
import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { AdaptiveMotion } from '../common/AdaptiveMotion';
import { WELFARE_INITIATIVES } from '../../data/welfareInitiatives';

const ICON_MAP = { CalendarCheck, Bus, FileCheck2, HeartPulse, Compass };

export function WelfareCommitment() {
  return (
    <section className="section-jnv bg-[var(--color-bg-secondary)]">
      <ResponsiveContainer>
        <SectionHeading
          label="EDUCATION WITH RESPONSIBILITY"
          title="More Than Education. A Commitment to Every Child."
          description="At J.N.V. Public School, our commitment extends beyond classroom learning. Our educational and welfare initiatives are designed to support students and their families throughout their educational journey."
        />

        <div className="mt-10 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {WELFARE_INITIATIVES.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Compass;
            return (
              <AdaptiveMotion
                key={item.id}
                delay={idx * 0.05}
                className="py-6 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
              >
                <div className="md:col-span-2 flex items-center gap-3">
                  <span className="text-2xl sm:text-3xl font-bold text-[var(--color-secondary)]">
                    {item.number}
                  </span>
                  <div className="w-9 h-9 rounded-[var(--radius-sm)] bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>

                <div className="md:col-span-4">
                  <h3 className="text-lg sm:text-xl font-bold text-[var(--color-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-hover)]">
                    {item.highlight}
                  </p>
                </div>

                <p className="md:col-span-6 text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
                  {item.description}
                </p>
              </AdaptiveMotion>
            );
          })}
        </div>
      </ResponsiveContainer>
    </section>
  );
}

