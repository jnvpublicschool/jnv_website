import { GraduationCap } from 'lucide-react';
import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { EmptyState } from '../common/EmptyState';
import { ACADEMIC_PROGRAMMES } from '../../data/academics';

export function AcademicsSection() {
  return (
    <section id="academics" className="section-jnv bg-[var(--color-bg-primary)]">
      <ResponsiveContainer>
        <SectionHeading
          label="ACADEMICS"
          title="Learning That Shapes the Future."
          description="Encouraging curiosity, developing understanding and nurturing the confidence to learn and grow."
        />

        <div className="mt-10">
          {ACADEMIC_PROGRAMMES.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ACADEMIC_PROGRAMMES.map((prog) => (
                <div
                  key={prog.id}
                  className="p-6 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)]"
                >
                  <h3 className="text-lg font-bold text-[var(--color-primary)]">{prog.title}</h3>
                  <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                    {prog.description}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={GraduationCap}
              title="Academic Programme Details Pending Confirmation"
              description="Verified class levels, curriculum framework and subject details will be published here once confirmed by school administration."
            />
          )}
        </div>
      </ResponsiveContainer>
    </section>
  );
}

