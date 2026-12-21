import { Bus, HeartPulse, Compass } from 'lucide-react';
import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { AdaptiveMotion } from '../common/AdaptiveMotion';
import { DOCUMENTED_FACILITIES } from '../../data/facilities';

const ICON_MAP = { Bus, HeartPulse, Compass };

export function FacilitiesSection() {
  return (
    <section id="facilities" className="section-jnv bg-[var(--color-bg-secondary)]">
      <ResponsiveContainer>
        <SectionHeading
          label="STUDENT WELFARE"
          title="An Environment That Cares."
          description="Documented student welfare facilities and support services available at J.N.V. Public School, Charthari."
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {DOCUMENTED_FACILITIES.map((facility, idx) => {
            const Icon = ICON_MAP[facility.icon] || Compass;
            return (
              <AdaptiveMotion
                key={facility.id}
                delay={idx * 0.08}
                className="p-[var(--card-padding)] rounded-[var(--radius-lg)] bg-[var(--color-surface)] border border-[var(--color-border)] shadow-[var(--shadow-sm)]"
              >
                <div className="w-12 h-12 rounded-[var(--radius-md)] bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-[var(--color-primary)]">{facility.title}</h3>
                <p className="mt-2.5 text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
                  {facility.summary}
                </p>
              </AdaptiveMotion>
            );
          })}
        </div>
      </ResponsiveContainer>
    </section>
  );
}

