import { Quote } from 'lucide-react';
import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { SectionHeading } from '../common/SectionHeading';
import { AdaptiveMotion } from '../common/AdaptiveMotion';
import { SCHOOL_INFO } from '../../data/schoolInfo';

export function ManagerMessage() {
  return (
    <section id="manager-message" className="py-10 sm:py-14 lg:py-20 bg-[var(--color-bg-secondary)]">
      <ResponsiveContainer>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
          {/* Portrait (~38% on desktop) */}
          <AdaptiveMotion className="md:col-span-5 lg:col-span-4">
            <div className="aspect-[4/5] max-w-[240px] sm:max-w-[280px] md:max-w-full mx-auto rounded-[var(--radius-lg)] overflow-hidden border border-[var(--color-border)] shadow-[var(--shadow-sm)] bg-[var(--color-primary-soft)]">
              <img
                src="/images/leadership/jnv-public-school-management.jpg"
                alt={`${SCHOOL_INFO.managerName} — ${SCHOOL_INFO.managerDesignation}`}
                loading="lazy"
                style={{ width: '100%', height: '100%' }}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </AdaptiveMotion>

          {/* Message (~62% on desktop) */}
          <AdaptiveMotion delay={0.08} className="md:col-span-7 lg:col-span-8">
            <SectionHeading label="LEADERSHIP" title="A Message from Our Manager" />

            <div className="mt-5 sm:mt-6 relative pl-4 sm:pl-6 border-l-4 border-[var(--color-accent)] space-y-5">
              <Quote
                className="w-6 h-6 sm:w-8 sm:h-8 text-[var(--color-accent)]"
                aria-hidden="true"
              />

              {/* English Message */}
              <div className="space-y-3 text-sm sm:text-base lg:text-lg text-[var(--color-text-primary)] leading-relaxed">
                <p>
                  “For us, education is not only about academic success; it is about nurturing
                  character, confidence, curiosity, and values that prepare every child for life.
                </p>
                <p>
                  We are committed to helping each student learn, grow, and move forward with
                  purpose.”
                </p>
              </div>

              {/* Subtle Divider */}
              <div className="w-16 h-[1px] bg-[var(--color-border-strong)]" aria-hidden="true" />

              {/* Hindi Message */}
              <div
                lang="hi"
                className="space-y-2.5 text-sm sm:text-base lg:text-lg text-[var(--color-text-secondary)] leading-relaxed"
              >
                <p>
                  “हमारे लिए शिक्षा केवल अंकों तक सीमित नहीं है, बल्कि यह हर बच्चे के चरित्र,
                  आत्मविश्वास, जिज्ञासा और मूल्यों को विकसित करने की यात्रा है।
                </p>
                <p>
                  हम चाहते हैं कि हर विद्यार्थी सीखे, बढ़े और अपने जीवन में उद्देश्य के साथ आगे
                  बढ़े।”
                </p>
                <p className="pt-2 font-medium text-[var(--color-primary)]">
                  “शिक्षा सभी देते हैं किन्तु शिक्षक वही होते हैं जो विद्या को आदर, विद्यालय को समर्पण
                  और विद्यार्थी को प्रेम भाव से स्वीकार करते हैं।”
                </p>
              </div>

              {/* Attribution */}
              <div className="pt-2">
                <p className="text-base sm:text-lg font-bold text-[var(--color-primary)]">
                  {SCHOOL_INFO.managerName}
                </p>
                <p className="text-xs sm:text-sm font-medium text-[var(--color-secondary)]">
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
