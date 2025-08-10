import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const ComparisonSection = () => {
  // Initialize translation
  const { t, i18n } = useTranslation(['landing']);

  // Update effect when language changes
  useEffect(() => {
    // We track language changes but don't need additional state
    // as we're using the translations directly
  }, [i18n.language]);

  // Get features from translations
  const features = t('comparisonSection.features', { returnObjects: true }) || [
    {
      name: 'AI Travel Itinerary Creator',
      vbooking: { text: 'Auto-create perfect trips in seconds', value: true },
      traditionalCRM: { text: 'Manual input & limited templates', value: false },
      manualTools: { text: 'Not available, slow, error-prone', value: false }
    },
    {
      name: 'Virtual Booking Desk',
      vbooking: { text: 'Instant client booking calls & calendars', value: true },
      traditionalCRM: { text: 'No live interaction tools', value: false },
      manualTools: { text: 'Zero real-time contact', value: false }
    },
    {
      name: 'Dynamic Quotation Builder',
      vbooking: { text: 'Instant branded quotes with tracking', value: true },
      traditionalCRM: { text: 'Static PDFs, no analytics', value: false },
      manualTools: { text: 'Not available', value: false }
    },
    {
      name: 'B2C Website + Branding',
      vbooking: { text: 'Full white-label booking website with CTAs', value: true },
      traditionalCRM: { text: 'Generic & outdated UI', value: false },
      manualTools: { text: 'Requires external devs', value: false }
    },
    {
      name: 'CRM Built for Travel',
      vbooking: { text: 'Lead tracking, trip history, preferences', value: true },
      traditionalCRM: { text: 'Generic lead fields only', value: false },
      manualTools: { text: 'No client tracking', value: false }
    },
    {
      name: 'Marketing Suite',
      vbooking: { text: 'AI content writer, WhatsApp, social media', value: true },
      traditionalCRM: { text: 'Email only', value: false },
      manualTools: { text: 'No marketing tools', value: false }
    },
    {
      name: 'Global Inventory Integration',
      vbooking: { text: 'flights, hotels, tour, live', value: true },
      traditionalCRM: { text: 'Limited or extra cost', value: false },
      manualTools: { text: 'No access', value: false }
    },
    {
      name: 'Real-Time Insights & Analytics',
      vbooking: { text: 'Live dashboards & client behavior', value: true },
      traditionalCRM: { text: 'Delayed reports', value: false },
      manualTools: { text: 'No insights', value: false }
    },
    {
      name: 'Collaboration Tools',
      vbooking: { text: 'assign tasks & leads', value: true },
      traditionalCRM: { text: 'Only 1 admin user', value: false },
      manualTools: { text: 'No collaboration', value: false }
    },
    {
      name: 'Custom APIs & Supplier Portal',
      vbooking: { text: 'Connect any supplier instantly', value: true },
      traditionalCRM: { text: 'Needs dev teams', value: false },
      manualTools: { text: 'Impossible', value: false }
    },
    {
      name: 'Finance & Pricing Tools',
      vbooking: { text: 'Profit tracking, price markup, and billing', value: true },
      traditionalCRM: { text: 'External software needed', value: false },
      manualTools: { text: 'Manual Excel entry', value: false }
    },
    {
      name: 'AI SEO Article Builder',
      vbooking: { text: 'Rank higher in Google with 1 click', value: true },
      traditionalCRM: { text: 'Not available', value: false },
      manualTools: { text: 'Not available', value: false }
    },
    {
      name: 'Social Media Post Generator',
      vbooking: { text: 'Destination-based visual posts', value: true },
      traditionalCRM: { text: 'No automation', value: false },
      manualTools: { text: 'Manual design work', value: false }
    },
    {
      name: 'ChatGPT-Style Client AI',
      vbooking: { text: 'Smart replies, availability checks', value: true },
      traditionalCRM: { text: 'None', value: false },
      manualTools: { text: 'Not available', value: false }
    }
  ];

  // Build dynamic data for comparison table
  const mappedFeatures = features.map(feature => ({
    name: feature.name,
    vbooking: { 
      text: feature.vbooking, 
      value: true 
    },
    traditionalCRM: { 
      text: feature.traditionalCRM, 
      value: false 
    },
    manualTools: { 
      text: feature.manualTools, 
      value: false 
    }
  }));

  return (
    <section id="why-us" className="bg-[#224A9A] py-12 sm:py-16 md:py-20 px-4 md:px-10 lg:px-20 relative">
      <div className=" w-full max-w-[1440px] mx-auto flex flex-col items-center gap-6 sm:gap-8 md:gap-10">
        {/* Section Header */}
        <div className="flex flex-col items-center gap-2">
        <h2 className={`text-2xl sm:text-3xl lg:text-4xl xl:text-4xl 2xl:text-4xl font-semibold text-white text-center ${i18n.language === 'ar' ? 'rtl' : 'ltr'}`}>
            {i18n.language === 'ar' ? (
              <>
                <span className="mx-3  text-2xl sm:text-3xl lg:text-4xl xl:text-4xl 2xl:text-4xl font-semibold">{t('comparisonSection.vs')}</span>
                <span>{t('comparisonSection.titlePart1')}</span>
                <span>{t('comparisonSection.titlePart2')}</span>
              </>
            ) : (
              <>
                <span>{t('comparisonSection.titlePart1')}</span>
                <span className="mx-3  text-2xl sm:text-3xl lg:text-4xl xl:text-4xl 2xl:text-4xl font-semibold">{t('comparisonSection.vs')}</span>
                <span>{t('comparisonSection.titlePart2')}</span>
              </>
            )}
          </h2>
          <p className="text-white/70 text-center max-w-3xl text-sm sm:text-base lg:text-base leading-[2]">
            {t('comparisonSection.subtitle')}
          </p>
        </div>

        {/* Comparison Table */}
        <div className="w-full overflow-x-auto rounded-xl sm:rounded-2xl bg-white shadow-lg">
          {/* Desktop View */}
          <div className="hidden lg:block">
            {/* Table Header */}
            <div className="flex border-b border-gray-200 rounded-t-2xl">
              <div className="flex-1 pl-12 p-4 bg-blue-50/50 font-semibold text-gray-900 text-start">
                {t('comparisonSection.headers.feature')}
              </div>
              <div className="flex-1 p-4 bg-blue-50/50 text-sm sm:text-base lg:text-xl font-semibold text-gray-900 text-start">
                {t('comparisonSection.headers.turbo')}
              </div>
              <div className="flex-1 p-4 bg-blue-50/50 text-sm sm:text-base lg:text-xl font-semibold text-gray-900 text-start">
                {t('comparisonSection.headers.traditionalCRM')}
              </div>
              
            </div>

            {/* Table Rows */}
            <div className="bg-white rounded-b-2xl">
              {mappedFeatures.map((feature, index) => (
                <div key={index} className="flex border-b border-gray-200 last:border-b-0 hover:bg-gray-50/50 transition-colors">
                  {/* Feature Name */}
                  <div className="flex-1 pl-12 p-6 text-[#4264AA] font-bold">
                    {feature.name}
                  </div>
                  
                  {/* VBooking */}
                  <div className="flex-1 flex justify-start items-center p-4">
                    {typeof feature.vbooking === 'boolean' ? (
                      <img 
                        src={feature.vbooking ? "/images/landingpage/true-green.svg" : "/images/landingpage/false-red.svg"} 
                        alt={feature.vbooking ? "Yes" : "No"} 
                        className="w-6 h-6"
                      />
                    ) : (
                      <div className="flex flex-row gap-3 items-center">
                        <img 
                          src={feature.vbooking.value ? "/images/landingpage/true-green.svg" : "/images/landingpage/false-red.svg"} 
                          alt={feature.vbooking.value ? "Yes" : "No"} 
                          className="w-6 h-6 mb-1"
                        />
                        <span className="text-sm sm:text-base lg:text-base  font-semibold text-black/90 text-start">{feature.vbooking.text}</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Traditional CRM */}
                  <div className="flex-1 flex justify-start items-center p-4">
                    {typeof feature.traditionalCRM === 'boolean' ? (
                      <img 
                        src={feature.traditionalCRM ? "/images/landingpage/true-green.svg" : "/images/landingpage/false-red.svg"} 
                        alt={feature.traditionalCRM ? "Yes" : "No"} 
                        className="w-6 h-6"
                      />
                    ) : (
                      <div className="flex flex-row gap-3 items-center">
                        <img 
                          src={feature.traditionalCRM.value ? "/images/landingpage/true-green.svg" : "/images/landingpage/false-red.svg"} 
                          alt={feature.traditionalCRM.value ? "Yes" : "No"} 
                          className="w-6 h-6 mb-1"
                        />
                        <span className="text-sm sm:text-base lg:text-base font-semibold text-black/90 text-start">{feature.traditionalCRM.text}</span>
                      </div>
                    )}
                  </div>
                  
           
                </div>
              ))}
            </div>
          </div>

          {/* Mobile & Tablet View - Restructured */}
          <div className="lg:hidden">
            {mappedFeatures.map((feature, index) => (
              <div key={index} className=" bg-white">
                {/* Feature Name */}
                <div className="bg-blue-50/50 p-4 border-b-2 border-blue-200">
                  <h3 className="text-[#4264AA] font-bold text-sm sm:text-base text-start">
                    {feature.name}
                  </h3>
                </div>
                
                {/* VBooking Row */}
                <div className="p-4 border-b border-gray-200 bg-green-50/30">
                  <div className="flex justify-between items-center">
                    <div className="text-sm sm:text-base font-semibold text-gray-700 flex-1 max-w-[150px] md:max-w-[280px]">
                      {t('comparisonSection.headers.turbo')}
                    </div>
                    <div className="flex items-center gap-2 flex-1 justify-start">
                      {typeof feature.vbooking === 'boolean' ? (
                        <img 
                          src={feature.vbooking ? "/images/landingpage/true-green.svg" : "/images/landingpage/false-red.svg"} 
                          alt={feature.vbooking ? "Yes" : "No"} 
                          className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0"
                        />
                      ) : (
                        <>
                          <img 
                            src={feature.vbooking.value ? "/images/landingpage/true-green.svg" : "/images/landingpage/false-red.svg"} 
                            alt={feature.vbooking.value ? "Yes" : "No"} 
                            className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0"
                          />
                          <span className="text-xs sm:text-sm font-semibold text-black/90 text-start">{feature.vbooking.text}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Traditional CRM Row */}
                <div className="p-4 border-b border-gray-200 bg-red-50/30">
                  <div className="flex justify-between items-center">
                    <div className="text-sm sm:text-base font-semibold text-gray-700 flex-1 max-w-[150px] md:max-w-[280px]">
                      {t('comparisonSection.headers.traditionalCRM')}
                    </div>
                    <div className="flex items-center gap-2 flex-1 justify-start">
                      {typeof feature.traditionalCRM === 'boolean' ? (
                        <img 
                          src={feature.traditionalCRM ? "/images/landingpage/true-green.svg" : "/images/landingpage/false-red.svg"} 
                          alt={feature.traditionalCRM ? "Yes" : "No"} 
                          className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0"
                        />
                      ) : (
                        <>
                          <img 
                            src={feature.traditionalCRM.value ? "/images/landingpage/true-green.svg" : "/images/landingpage/false-red.svg"} 
                            alt={feature.traditionalCRM.value ? "Yes" : "No"} 
                            className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0"
                          />
                          <span className="text-xs sm:text-sm font-semibold text-black/90 text-start">{feature.traditionalCRM.text}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

              
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;