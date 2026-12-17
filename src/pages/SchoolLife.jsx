import { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { InnerPageHero } from '../components/common/InnerPageHero';
import { ExcursionSection } from '../components/home/ExcursionSection';
import { NewsAndEvents } from '../components/home/NewsAndEvents';
import { AboutAdmissionCTA } from '../components/about/AboutAdmissionCTA';
import { AdmissionEnquiry } from '../components/home/AdmissionEnquiry';

export function SchoolLife() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <MainLayout onOpenEnquiry={() => setEnquiryOpen(true)}>
      <InnerPageHero
        breadcrumbLabel="School Life"
        sectionLabel="CAMPUS LIFE"
        title="Student Life at J.N.V. Public School"
        supportingTitle="Little Moments. Lifelong Memories."
        description="Morning assemblies, national celebrations, annual educational excursions and meaningful student experiences."
        imageSrc="/images/jnv-public-school-tricolor-assembly.png"
        imageAlt="School assembly with tricolor flags at J.N.V. Public School, Charthari"
      />
      <ExcursionSection />
      <NewsAndEvents />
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

