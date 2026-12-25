import { Compass } from 'lucide-react';
import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { AdaptiveMotion } from '../common/AdaptiveMotion';

export function ExcursionSection() {
  return (
    <section id="excursions" className="section-jnv bg-gradient-to-br from-[#051675] to-[#031052] text-white">
      <ResponsiveContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <AdaptiveMotion className="lg:col-span-6">
            <SectionHeading
              inverse
              label="EXPERIENTIAL LEARNING"
              title="The World Is Our Classroom."
              description="Learning extends beyond textbooks. Our annual educational excursions encourage students to explore new environments, discover new perspectives and connect classroom knowledge with real-world experiences."
            />
          </AdaptiveMotion>

          <AdaptiveMotion delay={0.1} className="lg:col-span-6">
            <div className="rounded-[var(--radius-lg)] bg-white/5 border border-white/15 p-8 sm:p-10 flex flex-col items-start gap-4">
              <div className="w-12 h-12 rounded-[var(--radius-md)] bg-white/10 text-[var(--color-accent)] flex items-center justify-center">
                <Compass className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-white">Annual Educational Excursions</h3>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                Organised every year according to students’ respective grade levels, knowledge and
                curiosity. Authentic excursion photographs will be showcased here once approved.
              </p>
            </div>
          </AdaptiveMotion>
        </div>
      </ResponsiveContainer>
    </section>
  );
}

