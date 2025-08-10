import React from 'react';
import { useTranslation } from 'react-i18next';

const AIAssistantSection = ({ subtitle, title, description, features, buttonText, isRTL = false }) => {
  // Get translation function for default values if not provided as props
  const { t } = useTranslation('common');
  
  // Use props with fallback to translated content
  const displaySubtitle = subtitle || t('aiAssistant.subtitle');
  const displayTitle = title || t('aiAssistant.title');
  const displayDescription = description || t('aiAssistant.description');
  const displayFeatures = features || t('aiAssistant.features', { returnObjects: true });
  const displayButtonText = buttonText || t('aiAssistant.buttonText');

  return (
    <div className="relative w-full max-w-[1400px] mx-auto" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Animated gradient border */}
      <div className="p-1 sm:p-2 rounded-lg sm:rounded-xl md:rounded-2xl  animate-gradient-border">
        <div 
          className="absolute inset-0 rounded-lg sm:rounded-xl md:rounded-2xl"
          style={{
            background: 'linear-gradient(90deg, #3D6FD5, #C100B2, #3D6FD5)',
            backgroundSize: '200% 200%',
            animation: 'gradient-animation 3s ease infinite',
            zIndex: 0,
          }}
        ></div>

        {/* Main content */}
        <section 
          className="flex flex-col items-start p-6  relative w-full h-auto rounded-lg sm:rounded-xl bg-gradient-to-r from-[#A8DCE1] to-[#CFECEE]"
        >
          <div className="flex flex-col lg:flex-col xl:flex-row justify-between items-center w-full   gap-4 sm:gap-8 md:gap-[8px] h-auto">
            {/* Left Content Container */}
            <div className="flex flex-col items-start gap-3 sm:gap-5 md:gap-[16px] w-full sm:w-full md:w-[785px]">
              {/* Subtitle */}
              <p className="w-full text-sm sm:text-base font-medium text-[#9C25A0] leading-normal">
                {displaySubtitle}
              </p>
              
              {/* Title Container */}
              <div className="flex flex-col items-start gap-1 w-full">
                <h2 className={`w-full text-xl sm:text-3xl md:text-[30px] font-medium text-[#003F8A] leading-tight ${isRTL ? 'text-right font-[Alexandria]' : ''}`}>
                  {displayTitle}
                </h2>
                
                {/* Description */}
                <p className={`w-full text-xs sm:text-base md:text-base text-[#888888] leading-relaxed ${isRTL ? 'text-right font-[Alexandria]' : ''}`}>
                  {displayDescription}
                </p>
              </div>
              
              {/* Features */}
              <div className={`flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 md:gap-[18px] ${isRTL ? 'w-full justify-start' : ''}`}>
                {displayFeatures.map((feature, index) => (
                  <div key={index} className="flex flex-row items-center gap-1 sm:gap-2 md:gap-[8px]">
                    <div className="relative h-4 sm:h-5 md:h-[20px] w-4 sm:w-5 md:w-[20px]">
                      <img src="/images/icons/checkmark.svg" alt="Checkmark" className="w-full h-full" />
                    </div>
                    <span className={`text-xs sm:text-sm font-medium text-[rgba(0,0,0,0.88)] ${isRTL ? 'font-[Alexandria]' : ''}`}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
             
            {/* Right Container with Robot */}
            <div className={`flex flex-col items-center sm:items-center lg:items-center xl:items-end gap-3 w-full sm:w-full md:w-auto ${isRTL ? 'xl:items-start ' : ''}`}>
              {/* Robot Image with animation */}
              <div className={`w-32 sm:w-40 md:w-[125px] lg:w-[125px] h-auto sm:h-auto md:h-[125px] lg:h-[150px] relative sm:mb-2 xl:mr-16 ${isRTL ? 'xl:items-start xl:mr-[40%]' : ''}`}>
                <img 
                  src="/images/icons/robot.svg" 
                  alt="AI Assistant" 
                  className="w-full h-full object-contain transform-origin-bottom" 
                  style={{
                    animation: 'float-and-scale 5s ease-in-out infinite',
                    transformOrigin: 'bottom center',
                  }}
                />
              </div>
              
              {/* Button Container */}
              <div className='flex flex-row sm:flex-row w-auto sm:w-[95%] md:w-auto gap-4 sm:gap-6 md:gap-4'>

             
              <div className="flex flex-row items-center p-2 sm:p-3 w-full sm:flex-1 rounded-[24px] bg-white">
                <a 
                  href="https://vbooking.io/travel-experts" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex flex-row justify-center items-center py-1 sm:py-[6.4px] px-3 sm:px-[15.8px] bg-[#003F8A] rounded-[100px] w-full hover:bg-[#004aad] transition-colors"
                >
                  <div className="flex flex-row items-center gap-1 sm:gap-2 md:gap-[8px]">
                    <div className="w-4 sm:w-5 md:w-[17px] h-4 sm:h-5 md:h-[18px] relative">
                      <img src="/images/icons/ChatsCircle.svg" alt="Record AI" className="w-full h-full" />
                    </div>
                    <span className={`text-center text-xs sm:text-sm md:text-base font-medium text-white text-nowrap ${isRTL ? 'font-[Alexandria]' : ''}`}>
                    {isRTL ? 'ابدأ الدردشة مع خبير' : 'Start Chat With an Expert'}
                    </span>
                  </div>
                </a>
              </div>
              <div className="flex flex-row items-center p-2 sm:p-3 w-full sm:flex-1 rounded-[24px] bg-white">
                <a 
                  href="https://genie.vbooking.io/chat?ask=" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex flex-row justify-center items-center py-1 sm:py-[6.4px] px-3 sm:px-[15.8px] bg-[#C100B2] rounded-[100px] w-full hover:bg-[#990089] transition-colors"
                >
                  <div className="flex flex-row items-center gap-1 sm:gap-2 md:gap-[8px]">
                    <div className="w-4 sm:w-5 md:w-[17px] h-4 sm:h-5 md:h-[18px] relative">
                      <img src="/images/icons/record-ai.svg" alt="Record AI" className="w-full h-full" />
                    </div>
                    <span className={`text-center text-xs sm:text-sm md:text-base font-medium text-white text-nowrap ${isRTL ? 'font-[Alexandria]' : ''}`}>
                      {displayButtonText}
                    </span>
                  </div>
                </a>
              </div>
              </div>
            </div>
            
            {/* Star decoration - fixed position at the top */}
            <div 
              className={`absolute w-24 sm:w-32 md:w-[139px] h-24 sm:h-32 md:h-[139px] -top-[3rem] sm:-top-[3.5rem] md:-top-[4.0rem] ${isRTL ? 'left-[1rem] sm:left-[3rem] md:left-[3rem] lg:left-[15rem] xl:left-[25rem]' : 'right-[1rem] sm:right-[3rem] md:right-[3rem] lg:right-[15rem] xl:right-[25rem]'}`}
              style={{
                zIndex: 20
              }}
            >
              <img src="/images/icons/star-ai.svg" alt="Star" className="w-full h-full" />
            </div>
          </div>
        </section>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes float-and-scale {
          0% { transform: translateY(0) scale(1); }
          25% { transform: translateY(-8px) scale(1.05); }
          50% { transform: translateY(-15px) scale(1.1); }
          75% { transform: translateY(-8px) scale(1.05); }
          100% { transform: translateY(0) scale(1); }
        }
        
        @keyframes gradient-animation {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .animate-gradient-border {
          position: relative;
          z-index: 0;
          border-radius: 0.5rem;
          /* overflow: hidden; */
        }

        @media (min-width: 640px) {
          .animate-gradient-border {
            border-radius: 0.75rem;
          }
        }

        @media (min-width: 768px) {
          .animate-gradient-border {
            border-radius: 1rem;
          }
        }
        
        /* Tablet-specific animation adjustments */
        @media (min-width: 640px) and (max-width: 767px) {
          @keyframes float-and-scale {
            0% { transform: translateY(0) scale(1); }
            25% { transform: translateY(-10px) scale(1.08); }
            50% { transform: translateY(-20px) scale(1.15); }
            75% { transform: translateY(-10px) scale(1.08); }
            100% { transform: translateY(0) scale(1); }
          }
        }
      `}</style>
    </div>
  );
};

export default AIAssistantSection;
