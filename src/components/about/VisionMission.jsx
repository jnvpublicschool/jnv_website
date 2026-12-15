import { Eye, Target } from 'lucide-react';
import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { AdaptiveMotion } from '../common/AdaptiveMotion';
import { VISION_MISSION } from '../../data/aboutContent';

export function VisionMission() {
  return (
    <section id="vision-mission" className="section-jnv bg-[var(--color-bg-secondary)]">
      <ResponsiveContainer>
        <SectionHeading
          label="OUR PURPOSE"
          title="Guided by Values. Driven by Purpose."
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-[var(--grid-gap)]">
          <AdaptiveMotion className="p-[var(--card-padding)] rounded-[var(--radius-lg)] bg-[var(--color-primary)] text-white">
            <div className="w-11 h-11 rounded-[var(--radius-md)] bg-white/10 text-[var(--color-accent)] flex items-center justify-center mb-5">
              <Eye className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold">{VISION_MISSION.vision.title}</h3>
            <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
              {VISION_MISSION.vision.statement}
            </p>
          </AdaptiveMotion>

          <AdaptiveMotion
            delay={0.08}
            className="p-[var(--card-padding)] rounded-[var(--radius-lg)] bg-[var(--color-surface)] border border-[var(--color-border)]"
          >
            <div className="w-11 h-11 rounded-[var(--radius-md)] bg-[var(--color-secondary-soft)] text-[var(--color-secondary)] flex items-center justify-center mb-5">
              <Target className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-primary)]">
              {VISION_MISSION.mission.title}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
              {VISION_MISSION.mission.statement}
            </p>
          </AdaptiveMotion>
        </div>
      </ResponsiveContainer>
    </section>
  );
}

