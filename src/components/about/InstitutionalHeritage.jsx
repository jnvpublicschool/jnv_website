import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { AdaptiveMotion } from '../common/AdaptiveMotion';
import { SCHOOL_INFO } from '../../data/schoolInfo';

export function InstitutionalHeritage() {
  return (
    <section id="heritage" className="section-jnv bg-[var(--color-bg-secondary)]">
      <ResponsiveContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--grid-gap)] items-start">
          <AdaptiveMotion className="lg:col-span-5">
            <div className="rounded-[var(--radius-lg)] bg-[var(--color-primary)] text-white p-[var(--card-padding)] border border-white/10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                INSPIRATION & LEGACY
              </p>
              <p className="mt-4 text-2xl sm:text-3xl font-bold leading-snug">
                {SCHOOL_INFO.historicalPersonality}
              </p>
              <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                Landlord of {SCHOOL_INFO.location} • Renowned Vaidya • Scholar of Ayurveda, Vedas
                &amp; Shastras
              </p>
              <div className="mt-6 pt-5 border-t border-white/15 text-xs text-slate-300">
                {SCHOOL_INFO.fullName}
              </div>
            </div>
          </AdaptiveMotion>

          <AdaptiveMotion delay={0.08} className="lg:col-span-7">
            <SectionHeading
              label="OUR ROOTS"
              title="A Heritage of Wisdom. A Commitment to Education."
            />
            <div className="mt-6 space-y-4 text-[var(--color-text-secondary)] leading-relaxed">
              <p>
                The identity of {SCHOOL_INFO.brandName} is deeply connected with the heritage of{' '}
                {SCHOOL_INFO.historicalPersonality}.
              </p>
              <p>
                A landlord of {SCHOOL_INFO.location} and a renowned Vaidya,{' '}
                {SCHOOL_INFO.historicalPersonality} possessed knowledge of Ayurvedic medicine and
                surgery. His understanding of the Vedas and Shastras reflected a deep connection
                with traditional knowledge and wisdom.
              </p>
              <p>
                {SCHOOL_INFO.brandName} draws inspiration from this heritage, carrying forward the
                importance of knowledge, education and service to society.
              </p>
              <p>
                The institution represents a commitment to preserving meaningful values while
                creating educational opportunities for future generations.
              </p>
            </div>
          </AdaptiveMotion>
        </div>
      </ResponsiveContainer>
    </section>
  );
}

