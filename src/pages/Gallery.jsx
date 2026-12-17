import { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { InnerPageHero } from '../components/common/InnerPageHero';
import { CampusGallery } from '../components/home/CampusGallery';
import { AboutAdmissionCTA } from '../components/about/AboutAdmissionCTA';
import { AdmissionEnquiry } from '../components/home/AdmissionEnquiry';

export function Gallery() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <MainLayout onOpenEnquiry={() => setEnquiryOpen(true)}>
      <InnerPageHero
        breadcrumbLabel="Gallery"
        sectionLabel="PHOTO GALLERY"
        title="Campus Photo Gallery — J.N.V. Public School"
        supportingTitle="Little Moments. Lifelong Memories."
        description="Explore approved photographs of school activities, educational excursions, classrooms and celebrations."
        imageSrc="/images/jnv-public-school-flag-salute.png"
        imageAlt="School assembly flag salute at J.N.V. Public School, Charthari"
      />
      <CampusGallery />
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

