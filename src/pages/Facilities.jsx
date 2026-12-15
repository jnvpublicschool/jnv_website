import { useEffect, useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { InnerPageHero } from '../components/common/InnerPageHero';
import { FacilitiesSection } from '../components/home/FacilitiesSection';
import { WelfareCommitment } from '../components/about/WelfareCommitment';
import { AboutAdmissionCTA } from '../components/about/AboutAdmissionCTA';
import { AdmissionEnquiry } from '../components/home/AdmissionEnquiry';

export function Facilities() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    document.title = 'Facilities | J.N.V. Public School, Charthari';
  }, []);

  return (
    <MainLayout onOpenEnquiry={() => setEnquiryOpen(true)}>
      <InnerPageHero
        breadcrumbLabel="Facilities"
        sectionLabel="STUDENT WELFARE & FACILITIES"
        title="Campus & Facilities"
        supportingTitle="An Environment That Cares."
        description="Documented student welfare services including school transportation, free emergency medical support and annual educational excursions."
        imageSrc="/images/hero-3.png"
        imageAlt="J.N.V. Public School bus fleet"
      />
      <FacilitiesSection />
      <WelfareCommitment />
      <AboutAdmissionCTA onOpenEnquiry={() => setEnquiryOpen(true)} />
      {enquiryOpen && (
        <AdmissionEnquiry
          isModalOpen={enquiryOpen}
          onOpenModal={() => setEnquiryOpen(true)}
          onCloseModal={() => setEnquiryOpen(false)}
        />
      )}
    </MainLayout>
  );
}

