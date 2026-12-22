import { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { HeroSection } from '../components/home/HeroSection';
import { AnnouncementBar } from '../components/home/AnnouncementBar';
import { WelcomeSection } from '../components/home/WelcomeSection';
import { InstitutionalHighlights } from '../components/home/InstitutionalHighlights';
import { HeritageSection } from '../components/home/HeritageSection';
import { WelfareInitiatives } from '../components/home/WelfareInitiatives';
import { ManagerMessage } from '../components/home/ManagerMessage';
import { FacultyPreview } from '../components/home/FacultyPreview';
import { AcademicsSection } from '../components/home/AcademicsSection';
import { ExcursionSection } from '../components/home/ExcursionSection';
import { FacilitiesSection } from '../components/home/FacilitiesSection';
import { CampusGallery } from '../components/home/CampusGallery';
import { NewsAndEvents } from '../components/home/NewsAndEvents';
import { AdmissionEnquiry } from '../components/home/AdmissionEnquiry';

export function Home() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <MainLayout onOpenEnquiry={() => setEnquiryOpen(true)}>
      <HeroSection onOpenEnquiry={() => setEnquiryOpen(true)} />
      <AnnouncementBar />
      <WelcomeSection />
      <InstitutionalHighlights />
      <HeritageSection />
      <WelfareInitiatives />
      <ManagerMessage />
      <FacultyPreview />
      <AdmissionEnquiry
        isModalOpen={enquiryOpen}
        onOpenModal={() => setEnquiryOpen(true)}
        onCloseModal={() => setEnquiryOpen(false)}
      />
      <AcademicsSection />
      <ExcursionSection />
      <FacilitiesSection />
      <NewsAndEvents />
      <CampusGallery preview />
    </MainLayout>
  );
}

