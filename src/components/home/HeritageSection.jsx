import { ArrowRight } from 'lucide-react';
import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import { AdaptiveMotion } from '../common/AdaptiveMotion';
import { SCHOOL_INFO } from '../../data/schoolInfo';

const TIMELINE = [
  {
    period: 'Historical Legacy',
    title: SCHOOL_INFO.historicalPersonality,
    detail:
      'Landlord of Charthari and a renowned Vaidya with knowledge of Ayurvedic medicine, surgery, the Vedas and Shastras.',
  },
  {
    period: SCHOOL_INFO.establishedDisplay,
    title: 'School Established',
    detail: `${SCHOOL_INFO.brandName} (${SCHOOL_INFO.fullName}) was founded in ${SCHOOL_INFO.location}.`,
  },
  {
    period: String(SCHOOL_INFO.recognitionYear),
    title: 'Official Recognition',
    detail: 'The institution received formal recognition in 2014.',
  },
  {
    period: 'Present Day',
    title: 'Continuing the Educational Journey',
    detail:
      'Committed to education and social welfare through student-centred initiatives.',
  },
];

export function HeritageSection() {
  return (
    <section id="heritage" className="section-jnv bg-[var(--color-bg-secondary)]">
      <ResponsiveContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <AdaptiveMotion className="lg:col-span-5">
            <SectionHeading
              label="OUR HERITAGE"
              title="A Legacy of Knowledge. A Commitment to Education."
            />
            <div className="mt-6 space-y-4 text-[var(--color-text-secondary)] leading-relaxed">
              <p>
                {SCHOOL_INFO.historicalPersonality} was a landlord of {SCHOOL_INFO.location} and a
                renowned Vaidya, known for his knowledge of Ayurvedic medicine and surgery.
              </p>
              <p>
                His understanding of the Vedas and Shastras reflected a deep connection with
                traditional knowledge and wisdom.
              </p>
              <p>
                {SCHOOL_INFO.brandName} draws inspiration from this heritage, bringing together the
                values of knowledge, education and service to society.
              </p>
            </div>
            <div className="mt-8">
              <Button variant="primary" href="#welfare-initiatives">
                <span>Discover Our Heritage</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </AdaptiveMotion>

          <div className="lg:col-span-7">
            <div className="relative pl-6 sm:pl-8 border-l-2 border-[var(--color-border-strong)] space-y-8">
              {TIMELINE.map((item, idx) => (
                <AdaptiveMotion key={item.title} delay={idx * 0.08} className="relative">
                  <span
                    className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-[var(--color-secondary)] ring-4 ring-[var(--color-bg-secondary)]"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-secondary)]">
                    {item.period}
                  </p>
                  <h3 className="mt-1 text-lg sm:text-xl font-bold text-[var(--color-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
                    {item.detail}
                  </p>
                </AdaptiveMotion>
              ))}
            </div>
          </div>
        </div>
      </ResponsiveContainer>
    </section>
  );
}

