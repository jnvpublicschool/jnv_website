import { Quote, User } from 'lucide-react';
import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { AdaptiveMotion } from '../common/AdaptiveMotion';
import { SCHOOL_INFO } from '../../data/schoolInfo';

export function ManagerMessage() {
  return (
    <section id="manager-message" className="section-jnv bg-[var(--color-bg-secondary)]">
      <ResponsiveContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <AdaptiveMotion className="lg:col-span-5">
            <div className="aspect-[4/5] max-w-md mx-auto lg:mx-0 rounded-[var(--radius-lg)] bg-[var(--color-primary-soft)] border border-[var(--color-border)] flex flex-col items-center justify-center p-8 text-center">
              <div className="w-20 h-20 rounded-full bg-white text-[var(--color-primary)] flex items-center justify-center shadow-[var(--shadow-sm)] mb-4">
                <User className="w-9 h-9" aria-hidden="true" />
              </div>
              <p className="text-lg font-bold text-[var(--color-primary)]">
                {SCHOOL_INFO.managerName}
              </p>
              <p className="text-sm text-[var(--color-text-muted)]">
                {SCHOOL_INFO.managerDesignation}
              </p>
              <p className="mt-4 text-xs text-[var(--color-text-muted)]">
                Official portrait photograph pending confirmation.
              </p>
            </div>
          </AdaptiveMotion>

          <AdaptiveMotion delay={0.1} className="lg:col-span-7">
            <SectionHeading label="LEADERSHIP" title="A Message from Our Manager" />

            <div className="mt-8 relative pl-6 sm:pl-8 border-l-4 border-[var(--color-accent)]">
              <Quote
                className="w-8 h-8 text-[var(--color-accent)]/60 mb-3"
                aria-hidden="true"
              />
              <p className="text-base sm:text-lg text-[var(--color-text-secondary)] leading-relaxed italic">
                Official message from {SCHOOL_INFO.managerName} ({SCHOOL_INFO.managerDesignation})
                is pending approval for publication.
              </p>
              <div className="mt-6">
                <p className="text-lg font-bold text-[var(--color-primary)]">
                  {SCHOOL_INFO.managerName}
                </p>
                <p className="text-sm text-[var(--color-text-muted)]">
                  {SCHOOL_INFO.managerDesignation}
                </p>
              </div>
            </div>
          </AdaptiveMotion>
        </div>
      </ResponsiveContainer>
    </section>
  );
}

