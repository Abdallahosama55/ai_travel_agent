import React, { useState, useEffect, lazy, Suspense } from 'react';
import './GrowthSection.css';
// Import tab components


import DynamicQuotationTab from './DynamicQuotationTab';
import ItineraryCreatorTab from './ItineraryCreatorTab';
import TurboTravelCRMTab from './TurboTravelCRMTab';
import OperatorAppTab from './OperatorAppTab';
import VirtualBookingDeskTab from './VirtualBookingDeskTab';
import WebBuilderTab from './WebBuilderTab';
// Import translation
import { useTranslation } from 'react-i18next';

const GrowthSection = () => {
  // Initialize translation
  const { t, i18n } = useTranslation(['landing']);
  
  // Get tabs from translation file
  const tabTranslations = t('growthSection.tabs', { returnObjects: true }) || [];
  
  // State for active tab
  const [activeTab, setActiveTab] = useState('turbo-booking-engine');
  
  // State for document direction
  // eslint-disable-next-line no-unused-vars
  const [dir, setDir] = useState(document.documentElement.dir || 'ltr');
  
  // Update direction when language changes
  useEffect(() => {
    setDir(document.documentElement.dir || 'ltr');
  }, [i18n.language]);
  
  // Define the tab options with icons
  const tabs = [
    { 
      id: 'turbo-booking-engine', 
      name: tabTranslations[0]?.name || 'Turbo Booking Engine',
      icon: "/images/landingpage/1q.svg",
      alt: tabTranslations[0]?.alt || 'Turbo Booking Engine Icon'
    },
    // { 
    //   id: 'itinerary-creator', 
    //   name: tabTranslations[1]?.name || 'Itinerary Creator',
    //   icon: "/images/landingpage/Itinerary Creator.png",
    //   alt: tabTranslations[1]?.alt || 'Itinerary Creator Icon'
    // },
    { 
      id: 'turbo-travel-crm', 
      name: tabTranslations[2]?.name || 'Turbo Travel CRM',
     icon: "/images/landingpage/2q.svg",
      alt: tabTranslations[2]?.alt || 'Turbo Travel CRM Icon'
    },
    { 
      id: 'AI-Travel-Agent', 
      name: tabTranslations[3]?.name || 'AI Travel Agent',
      icon: "/images/landingpage/Itinerary Creator.png",
      alt: tabTranslations[3]?.alt || 'AI Travel Agent Icon'
    },
    { 
      id: 'virtual-booking-desk', 
      name: tabTranslations[4]?.name || 'Virtual Booking Desk',
      icon: " /images/landingpage/Turbo Travel CRM.png",
      alt: tabTranslations[4]?.alt || 'Virtual Booking Desk Icon'
    },
    { 
      id: 'web-builder', 
      name: tabTranslations[5]?.name || 'Web Builder',
      icon: "/images/landingpage/AI Travel Agent.png ",
      alt: tabTranslations[5]?.alt || 'Web Builder Icon'
    },
     { 
      id: 'web-builderx', 
      name: tabTranslations[6]?.name || 'Web Builder',
      icon: "/images/landingpage/Live Booking Desk.png",
      alt: tabTranslations[6]?.alt || 'Web Builder Icon'
    },
  ];
 
  // Simple tab change handler
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

// Lazy load all tab components
const DynamicQuotationTab = lazy(() => import('./DynamicQuotationTab'));
const ItineraryCreatorTab = lazy(() => import('./ItineraryCreatorTab'));
const TurboTravelCRMTab = lazy(() => import('./TurboTravelCRMTab'));
const OperatorAppTab = lazy(() => import('./OperatorAppTab'));
const VirtualBookingDeskTab = lazy(() => import('./VirtualBookingDeskTab'));
const WebBuilderTab = lazy(() => import('./WebBuilderTab'));
const LoadingFallback = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] text-center space-y-4 animate-fade-in">
     <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#163A8E]"></div>
      <p className="text-lg font-medium text-gray-700">
        Loading your experience...
      </p>
    </div>
  );
};
  return (
    <section id="product" className="relative pb-10 md:pb-20 bg-[#D7EFF1] overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="px-4 md:px-0  flex flex-col items-center mb-10">
          <h2 className="w-[90%] md:w-full text-2xl sm:text-3xl lg:text-4xl xl:text-4xl 2xl:text-4xl font-semibold text-center mb-2 bg-gradient-to-b from-[#224A9A] to-[#1C3D80] bg-clip-text text-transparent leading-[1.5]">
            {t('growthSection.title')} <span className="text-[#9C25A0]">{t('growthSection.titleHighlight')}</span>
          </h2>
          <p className="text-gray-600 text-center max-w-3xl text-sm sm:text-base lg:text-base leading-[2]">
            {t('growthSection.subtitle')}
          </p>
        </div>
        
        {/* Content Container */}
        <div className="flex flex-col items-center">
          {/* Tab Navigation - Full Width Container */}
          <div className="w-screen relative">
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[#D2D2D2]"></div>
            <div className="w-full max-w-[1440px] mx-auto flex justify-center">
              {/* Tabs Row - Responsive con scroll */}
              <div className="flex flex-row items-center justify-start sm:justify-center gap-3 md:gap-6 lg:gap-6 relative overflow-x-auto scrollbar-hide px-4 sm:px-0 w-full">
                {tabs.map((tab) => (
                  <div 
                    key={tab.id} 
                    className="flex flex-col items-center justify-center py-2 sm:py-3 md:py-5 lg:py-7  cursor-pointer relative shrink-0"
                    style={{ 
                      width: 'calc(130px + 4vw)', 
                      maxWidth: '195px', 
                      height: 'calc(85px + 2vw)', 
                      maxHeight: '128px', 
                      filter: activeTab === tab.id ? 'drop-shadow(0px 1px 2px rgba(16, 24, 40, 0.05))' : 'none'
                    }}
                    onClick={() => handleTabChange(tab.id)}
                  >
                    {activeTab === tab.id && (
                      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#9C25A0]"></div>
                    )}
                    {/* Icon - Responsive size */}
                    <div className="mb-2 sm:mb-3 md:mb-4 flex items-center justify-center">
                      <img 
                        src={tab.icon} 
                        alt={tab.alt} 
                        className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 object-contain" 
                        style={{ maxWidth: '48px', maxHeight: '48px' }}
                      />
                    </div>
                    
                    {/* Text - Using Montserrat font with responsive size */}
                    <span className={` w-full font-semibold text-center text-xs sm:text-sm md:text-base ${activeTab === tab.id ? 'text-[rgba(0,0,0,0.88)]' : 'text-gray-600'}`}>
                      {tab.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>


          
          
          {/* Tab content */}
          <div className="w-full mt-10 flex justify-center px-5 md:px-0">
       <Suspense fallback={<LoadingFallback />}>
        {activeTab === 'turbo-booking-engine' && <DynamicQuotationTab />}
        {activeTab === 'itinerary-creator' && <ItineraryCreatorTab />}
        {activeTab === 'turbo-travel-crm' && <TurboTravelCRMTab />}
        {activeTab === 'AI-Travel-Agent' && <OperatorAppTab />}
        {activeTab === 'virtual-booking-desk' && <VirtualBookingDeskTab />}
        {activeTab === 'web-builder' && <WebBuilderTab />}
      </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GrowthSection;