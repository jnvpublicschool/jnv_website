import { ArrowRight } from 'lucide-react';
import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';

export function AboutAdmissionCTA({ onOpenEnquiry }) {
  return (
    <section className="section-jnv bg-gradient-to-br from-[var(--color-secondary)] to-[#5e141b] text-white">
      <ResponsiveContainer className="text-center">
        <SectionHeading
          align="center"
          inverse
          label="BEGIN YOUR JOURNEY"
          title="A Meaningful Beginning. A Brighter Tomorrow."
          description="Discover an educational journey rooted in knowledge, values, care and meaningful opportunities at J.N.V. Public School."
        />

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Button variant="accent" onClick={onOpenEnquiry}>
            <span>Enquire About Admissions</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
          <Button variant="outline-inverse" href="/contact-us">
            <span>Contact Our School</span>
          </Button>
        </div>
      </ResponsiveContainer>
    </section>
  );
}

