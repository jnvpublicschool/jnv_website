import { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { InnerPageHero } from '../components/common/InnerPageHero';
import { AcademicsSection } from '../components/home/AcademicsSection';
import { ExcursionSection } from '../components/home/ExcursionSection';
import { AboutAdmissionCTA } from '../components/about/AboutAdmissionCTA';
import { AdmissionEnquiry } from '../components/home/AdmissionEnquiry';

export function Academics() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <MainLayout onOpenEnquiry={() => setEnquiryOpen(true)}>
      <InnerPageHero
        breadcrumbLabel="Academics"
        sectionLabel="ACADEMICS & LEARNING"
        title="Academics at J.N.V. Public School"
        supportingTitle="Learning That Shapes the Future."
        description="Encouraging curiosity, developing understanding and nurturing the confidence to learn and grow at J.N.V. Public School, Charthari."
        imageSrc="/images/jnv-public-school-classroom.png"
        imageAlt="Classroom learning at J.N.V. Public School, Charthari"
      />
      <AcademicsSection />
      <ExcursionSection />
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

