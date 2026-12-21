import {
  BookOpen,
  ShieldCheck,
  HeartHandshake,
  CheckCircle2,
  Users,
  Globe2,
} from 'lucide-react';
import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { AdaptiveMotion } from '../common/AdaptiveMotion';
import { CORE_VALUES } from '../../data/aboutContent';

const ICON_MAP = {
  BookOpen,
  ShieldCheck,
  HeartHandshake,
  CheckCircle2,
  Users,
  Globe2,
};

export function CoreValues() {
  return (
    <section className="section-jnv bg-[var(--color-bg-primary)]">
      <ResponsiveContainer>
        <SectionHeading
          label="WHAT WE BELIEVE IN"
          title="Values That Shape Every Journey."
        />

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[var(--grid-gap)]">
          {CORE_VALUES.map((val, idx) => {
            const Icon = ICON_MAP[val.icon] || BookOpen;
            return (
              <AdaptiveMotion
                key={val.id}
                delay={idx * 0.05}
                className="p-[var(--card-padding)] rounded-[var(--radius-lg)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)]"
              >
                <div className="w-10 h-10 rounded-[var(--radius-sm)] bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[var(--color-primary)]">{val.title}</h3>
                <p className="mt-2 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  {val.description}
                </p>
              </AdaptiveMotion>
            );
          })}
        </div>
      </ResponsiveContainer>
    </section>
  );
}

