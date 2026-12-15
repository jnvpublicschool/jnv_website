import { useEffect, useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { InnerPageHero } from '../components/common/InnerPageHero';
import { AboutIntroduction } from '../components/about/AboutIntroduction';
import { InstitutionalHeritage } from '../components/about/InstitutionalHeritage';
import { InstitutionalTimeline } from '../components/about/InstitutionalTimeline';
import { VisionMission } from '../components/about/VisionMission';
import { CoreValues } from '../components/about/CoreValues';
import { WelfareCommitment } from '../components/about/WelfareCommitment';
import { LeadershipSection } from '../components/about/LeadershipSection';
import { AboutHighlights } from '../components/about/AboutHighlights';
import { ExperientialLearning } from '../components/about/ExperientialLearning';
import { AboutAdmissionCTA } from '../components/about/AboutAdmissionCTA';
import { AdmissionEnquiry } from '../components/home/AdmissionEnquiry';

export function About() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    document.title = 'About Us | J.N.V. Public School, Charthari';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Discover the history, institutional heritage, educational philosophy, leadership and student welfare initiatives of J.N.V. Public School, Charthari, established in 2011.'
      );
    }
  }, []);

  return (
    <MainLayout onOpenEnquiry={() => setEnquiryOpen(true)}>
      <InnerPageHero
        breadcrumbLabel="About Us"
        sectionLabel="DISCOVER OUR SCHOOL"
        title="About J.N.V. Public School"
        supportingTitle="A Legacy of Knowledge. A Future of Possibilities."
        description="Rooted in knowledge, values and a commitment to social welfare, J.N.V. Public School continues its educational journey with a vision of creating meaningful opportunities for every child."
        imageSrc="/images/hero-5.png"
        imageAlt="J.N.V. Public School, Charthari campus courtyard"
      />
      <AboutIntroduction />
      <InstitutionalHeritage />
      <InstitutionalTimeline />
      <VisionMission />
      <CoreValues />
      <WelfareCommitment />
      <LeadershipSection />
      <AboutHighlights />
      <ExperientialLearning />
      <AboutAdmissionCTA onOpenEnquiry={() => setEnquiryOpen(true)} />
      {/* Reuse existing AdmissionEnquiry modal without duplicating form logic */}
      <div className="sr-only" aria-hidden="true" />
      <AdmissionEnquiryModalOnly
        isModalOpen={enquiryOpen}
        onOpenModal={() => setEnquiryOpen(true)}
        onCloseModal={() => setEnquiryOpen(false)}
      />
    </MainLayout>
  );
}

function AdmissionEnquiryModalOnly({ isModalOpen, onOpenModal, onCloseModal }) {
  if (!isModalOpen) return null;
  return (
    <AdmissionEnquiry
      isModalOpen={isModalOpen}
      onOpenModal={onOpenModal}
      onCloseModal={onCloseModal}
    />
  );
}

