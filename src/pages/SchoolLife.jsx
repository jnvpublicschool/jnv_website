import { useEffect, useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { InnerPageHero } from '../components/common/InnerPageHero';
import { ExcursionSection } from '../components/home/ExcursionSection';
import { NewsAndEvents } from '../components/home/NewsAndEvents';
import { AboutAdmissionCTA } from '../components/about/AboutAdmissionCTA';
import { AdmissionEnquiry } from '../components/home/AdmissionEnquiry';

export function SchoolLife() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    document.title = 'School Life | J.N.V. Public School, Charthari';
  }, []);

  return (
    <MainLayout onOpenEnquiry={() => setEnquiryOpen(true)}>
      <InnerPageHero
        breadcrumbLabel="School Life"
        sectionLabel="CAMPUS LIFE"
        title="Life at J.N.V."
        supportingTitle="Little Moments. Lifelong Memories."
        description="Morning assemblies, national celebrations, annual educational excursions and meaningful student experiences."
        imageSrc="/images/hero-2.png"
        imageAlt="School assembly with tricolor flags at J.N.V. Public School"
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

