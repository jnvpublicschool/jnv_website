import { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { InnerPageHero } from '../components/common/InnerPageHero';
import { WelfareInitiatives } from '../components/home/WelfareInitiatives';
import { AdmissionEnquiry } from '../components/home/AdmissionEnquiry';

export function Admissions() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <MainLayout onOpenEnquiry={() => setEnquiryOpen(true)}>
      <InnerPageHero
        breadcrumbLabel="Admissions"
        sectionLabel="ADMISSIONS"
        title="Admissions & Fee Welfare — J.N.V. Public School"
        supportingTitle="A Brighter Tomorrow Begins Here."
        description="Discover an educational journey built on knowledge, values, care and meaningful opportunities in Charthari, Bansi, Siddharthnagar."
        imageSrc="/images/jnv-public-school-charthari-assembly.webp"
        imageAlt="Students at J.N.V. Public School, Charthari"
      />
      <WelfareInitiatives />
      <AdmissionEnquiry
        isModalOpen={enquiryOpen}
        onOpenModal={() => setEnquiryOpen(true)}
        onCloseModal={() => setEnquiryOpen(false)}
      />
    </MainLayout>
  );
}

