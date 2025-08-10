import React from 'react';
import FirstSection from '../../components/landing-page/FirstSection';
import ProductsSection from '../../components/landing-page/ProductsSection';
import BeforeAfterSection from '../../components/landing-page/BeforeAfterSection';
import TravelAgencyProblemsSection from '../../components/landing-page/TravelAgencyProblemsSection';
import GrowthSection from '../../components/landing-page/GrowthSection';
import CommunitySection from '../../components/landing-page/CommunitySection';
import ComparisonSection from '../../components/landing-page/ComparisonSection';
import BookDemoSection from '../../components/landing-page/BookDemoSection';
import HeroSection from '../../components/landing-page/HeroSection';
import WhatsAppButton from '../../components/common/WhatsAppButton';
const LandingPage = () => {
  return (
    <div className="landing-page w-screen">
      <HeroSection />
      <BeforeAfterSection />
      <ProductsSection />
      <TravelAgencyProblemsSection />
      <GrowthSection />
      {/* <CommunitySection /> */}
      <ComparisonSection />
      <BookDemoSection />
      
      {/* WhatsApp flotante */}
      <WhatsAppButton />
    </div>
  );
};

export default LandingPage;
