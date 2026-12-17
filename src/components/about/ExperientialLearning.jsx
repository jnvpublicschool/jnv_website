import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { AdaptiveMotion } from '../common/AdaptiveMotion';
import { assetUrl } from '../../utils/assetUrl';

export function ExperientialLearning() {
  return (
    <section className="section-jnv bg-[var(--color-bg-secondary)]">
      <ResponsiveContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--grid-gap)] items-center">
          <AdaptiveMotion className="lg:col-span-6">
            <SectionHeading
              label="BEYOND ACADEMICS"
              title="Learning Through Experience."
            />
            <div className="mt-6 space-y-4 text-[var(--color-text-secondary)] leading-relaxed">
              <p>
                Education is not limited to textbooks and classrooms. J.N.V. Public School
                organises annual educational excursions that encourage students to explore, discover
                and connect knowledge with real-world experiences.
              </p>
              <p>
                These excursions are planned according to students’ respective grade levels,
                knowledge and curiosity, creating opportunities for experiential learning.
              </p>
            </div>
          </AdaptiveMotion>

          <AdaptiveMotion delay={0.08} className="lg:col-span-6">
            <div className="rounded-[var(--radius-lg)] overflow-hidden border border-[var(--color-border)] shadow-[var(--shadow-md)] aspect-[16/10]">
              <img
                src={assetUrl('/images/jnv-public-school-bus-fleet.png')}
                alt="J.N.V. Public School, Charthari bus fleet for student transport and excursions"
                width={1671}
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

