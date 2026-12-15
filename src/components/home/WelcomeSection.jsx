import { ArrowRight, BookOpen } from 'lucide-react';
import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import { AdaptiveMotion } from '../common/AdaptiveMotion';
import { SCHOOL_INFO } from '../../data/schoolInfo';

export function WelcomeSection() {
  return (
    <section id="about" className="section-jnv bg-[var(--color-bg-primary)]">
      <ResponsiveContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <AdaptiveMotion className="lg:col-span-6">
            <SectionHeading
              label="WELCOME TO J.N.V."
              title="Building Knowledge. Inspiring Character."
            />
            <div className="mt-6 space-y-4 text-[var(--color-text-secondary)] leading-relaxed">
              <p>
                Established on {SCHOOL_INFO.establishedDisplay} and recognised in{' '}
                {SCHOOL_INFO.recognitionYear}, {SCHOOL_INFO.brandName}, {SCHOOL_INFO.location}, is
                committed to {SCHOOL_INFO.philosophy.toLowerCase()}.
              </p>
              <p>
                Our institution believes in creating meaningful learning opportunities while
                nurturing knowledge, values, curiosity and responsibility among young learners.
              </p>
              <p>
                Through thoughtful educational initiatives and a commitment to student welfare, we
                strive to support children and their families throughout their educational journey.
              </p>
            </div>
            <div className="mt-8">
              <Button variant="outline" href="#heritage">
                <span>Know More About Us</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </AdaptiveMotion>

          <AdaptiveMotion delay={0.1} className="lg:col-span-6">
            <div className="relative rounded-[var(--radius-lg)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)] p-8 sm:p-12 aspect-[4/3] flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-secondary)]">
                  {SCHOOL_INFO.fullName}
                </span>
                <BookOpen className="w-6 h-6 text-[var(--color-accent)]" aria-hidden="true" />
              </div>

              <div className="my-auto py-6">
                <p className="text-2xl sm:text-3xl font-bold text-[var(--color-primary)] leading-snug">
                  “{SCHOOL_INFO.philosophy}”
                </p>
                <p className="mt-3 text-sm text-[var(--color-text-muted)]">
                  Authentic campus photograph will be placed here once approved by school
                  administration.
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--color-border)] flex flex-wrap gap-6 text-xs text-[var(--color-text-muted)]">
                <span>Est. {SCHOOL_INFO.establishedDisplay}</span>
                <span>Recognised {SCHOOL_INFO.recognitionYear}</span>
                <span>UDISE+ {SCHOOL_INFO.udiseCode}</span>
              </div>
            </div>
          </AdaptiveMotion>
        </div>
      </ResponsiveContainer>
    </section>
  );
}

