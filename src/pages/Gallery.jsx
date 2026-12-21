import { useEffect, useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { InnerPageHero } from '../components/common/InnerPageHero';
import { CampusGallery } from '../components/home/CampusGallery';
import { AboutAdmissionCTA } from '../components/about/AboutAdmissionCTA';
import { AdmissionEnquiry } from '../components/home/AdmissionEnquiry';

export function Gallery() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    document.title = 'Gallery | J.N.V. Public School, Charthari';
  }, []);

  return (
    <MainLayout onOpenEnquiry={() => setEnquiryOpen(true)}>
      <InnerPageHero
        breadcrumbLabel="Gallery"
        sectionLabel="PHOTO GALLERY"
        title="Life at JNV Public School"
        description="A glimpse into our classrooms, celebrations, achievements, and the everyday moments that make our school a vibrant community."
        imageSrc="/images/hero-4.png"
        imageAlt="School assembly at J.N.V. Public School"
      />
      <CampusGallery showHeading={false} />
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

