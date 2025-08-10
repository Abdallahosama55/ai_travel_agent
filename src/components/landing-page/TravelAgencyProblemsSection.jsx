import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const TravelAgencyProblemsSection = () => {
  const { t, i18n } = useTranslation(['landing']);
  // متغير dir هو لتحديد اتجاه العرض (LTR/RTL) حسب اللغة المختارة
  // eslint-disable-next-line no-unused-vars
  const [dir, setDir] = useState(document.documentElement.dir || 'ltr');
  
  useEffect(() => {
    // Update direction when language changes
    setDir(document.documentElement.dir || 'ltr');
  }, [i18n.language]);

  // Get problems from i18n
  const problemTitles = t('travelAgencyProblemsSection.problems', { returnObjects: true }) || [];
  
  // Create the agency problems array with ids
  // Use fallback data if translation is not available as array
  const agencyProblems = Array.isArray(problemTitles) ? problemTitles.map((title, index) => ({
    id: index + 1,
    title: title
  })) : [
    {
      id: 1,
      title: "Manual Booking Processes - Time-consuming & inefficient"
    },
    {
      id: 2,
      title: "Limited Customization - Difficult to create personalized travel quotes"
    },
    {
      id: 3,
      title: "Loss of Commissions - Clients booking directly with suppliers"
    },
    {
      id: 4,
      title: "Complicated Trip Modifications - Every change requires agent involvement"
    },
    {
      id: 5,
      title: "Slow Response Time - Losing clients to faster online competitors"
    }
  ];

  return (
    <section className="flex flex-col justify-center items-center bg-[#D7EFF1] relative py-8 md:py-20 overflow-hidden">
      <div className="w-full max-w-[1440px] px-4">
        {/* Header */}
        <div className="flex flex-col items-center mb-6 md:mb-10">
          <h2 className=" w-3/4 md:w-full text-2xl sm:text-3xl lg:text-4xl xl:text-4xl 2xl:text-4xl font-semibold text-center mb-2 bg-gradient-to-b from-[#224A9A] to-[#1C3D80] bg-clip-text text-transparent md:leading-15">
            {t('travelAgencyProblemsSection.title')} <span className="text-[#9C25A0]">{t('travelAgencyProblemsSection.titleHighlight')}</span>
          </h2>
          <p className="text-gray-600 text-center max-w-3xl text-sm sm:text-base lg:text-base leading-[2] px-2">
            {t('travelAgencyProblemsSection.subtitle')}
          </p>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row justify-center items-center gap-8 md:gap-20 ">
          {/* Left Column - Problems Container */}
          <div className="w-full max-w-[620px] flex justify-center">
            <div className="w-full md:w-auto h-auto flex flex-col gap-4">
              {/* Mobile: Stack all problems vertically */}
              <div className="block md:hidden space-y-4">
                {agencyProblems.map((problem) => (
                  <div 
                    key={problem.id} 
                    className="w-full max-w-[350px] mx-auto h-[140px] bg-white p-4 rounded-2xl flex flex-col items-center justify-center"
                  >
                    <div className="w-10 h-10 rounded-full bg-[rgba(255,2,2,0.1)] flex items-center justify-center mb-3">
                      <img 
                        src="/images/landingpage/error 1.svg" 
                        alt={t('travelAgencyProblemsSection.altError')} 
                        className="w-6 h-6"
                      />
                    </div>
                    <p className="text-center text-sm font-semibold text-black/90 leading-tight">
                      {problem.title}
                    </p>
                  </div>
                ))}
              </div>

              {/* Desktop/Tablet: Original 2x2 + 1 layout */}
              <div className="hidden md:block">
                {/* 2x2 Grid of Problems */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  {agencyProblems.slice(0, 4).map((problem) => (
                    <div 
                      key={problem.id} 
                      className="w-[302px] h-[175px] bg-white p-4 rounded-2xl flex flex-col items-center justify-center"
                    >
                      <div className="w-10 h-10 rounded-full bg-[rgba(255,2,2,0.1)] flex items-center justify-center mb-4">
                        <img 
                          src="/images/landingpage/error 1.svg" 
                          alt={t('travelAgencyProblemsSection.altError')} 
                          className="w-6 h-6"
                        />
                      </div>
                      <p className="text-center text-sm sm:text-base lg:text-base leading-[2] font-semibold text-black/90 ">
                        {problem.title}
                      </p>
                    </div>
                  ))}
                </div>
                
                {/* Last Problem - Full Width */}
                <div className="w-[620px] h-[117px] bg-white p-4 rounded-2xl flex flex-col gap-4 items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-[rgba(255,2,2,0.1)] flex items-center justify-center">
                    <img 
                      src="/images/landingpage/error 1.svg" 
                      alt="Error" 
                      className="w-6 h-6"
                    />
                  </div>
                  <p className="text-left font-semibold text-black/90">
                    {agencyProblems[4].title}
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Video */}
          <div className="w-full max-w-[740px] md:w-[740px] md:h-[499px]">
            <div className="relative rounded-2xl w-full h-full overflow-hidden bg-white shadow-lg aspect-video">
              <iframe 
                className="w-full h-full"
                src="https://www.youtube.com/embed/YkkS1wpTIRM?controls=1&rel=0"
                title={t('travelAgencyProblemsSection.videoTitle')}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen>
              </iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TravelAgencyProblemsSection;