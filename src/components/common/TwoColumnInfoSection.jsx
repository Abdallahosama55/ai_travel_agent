import React from 'react';

// InfoColumn component for each column (left and right)
const InfoColumn = ({ data, isLeft = false, dir }) => {
  // Handle case when data is undefined
  if (!data) {
    return <div className={`flex flex-col items-start w-full h-full rounded-lg sm:rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8 ${isLeft ? 'bg-[#A8DCE1]' : 'bg-[#9C25A0]'}`}>
      <p className="text-center w-full">No data available</p>
    </div>;
  }
  
  // Extract only what we need to avoid linting errors
  const {
    title, 
    subtitle,
    mainContent = [],
    sections = [],
    bulletPointSections = [],
    bulletPoints = [],
    showTemperatureChart = false,
    ctaButton = null,
    transportIcons = []
  } = data;

  return (
    <div className="w-full md:w-[688px] h-full md:h-[580px] relative flex flex-col">
      {/* Icon Container at top - now responsive */}
      <div className="flex flex-col items-center justify-center mx-auto">
        {/* Icons can be added here if needed */}
      </div>
      
      {/* Main content area - article */}
      <div 
        className={`flex flex-col items-start w-full h-full rounded-lg sm:rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8 overflow-y-auto ${isLeft ? 'bg-[#A8DCE1]' : 'bg-[#9C25A0]'}`}
      >
        {/* Main container */}
        <div className="flex flex-col items-start w-full">
          {/* Article container */}
          <div className="flex flex-col items-start gap-2 sm:gap-3 w-full">
            {/* Article header */}
            <div className="flex flex-col justify-end items-start gap-2 sm:gap-3 w-full">
              {/* Article title */}
              <h2 
                className={`text-lg sm:text-xl md:text-2xl font-semibold leading-tight w-full ${isLeft ? 'text-[#003F8A]' : 'text-white'}`}
              >
                {title}
              </h2>
              
              {/* Article subtitle */}
              {subtitle && (
                <h3 
                  className={`text-base sm:text-lg md:text-xl font-medium leading-tight w-full ${isLeft ? 'text-[#003F8A]' : 'text-white'}`}
                >
                  {subtitle}
                </h3>
              )}
              
              {/* Transportation Icons Row - only show for left column (Transportation section) */}
              {isLeft && transportIcons && (
                <div className="flex flex-row flex-wrap justify-center items-center gap-3 sm:gap-4 md:gap-6 w-full my-4 sm:my-5 md:my-4">
                  {transportIcons.map((icon, index) => (
                    <div key={index} className={`${icon.alt === 'Arrow' ? 'w-4 h-4 sm:w-5 sm:h-5' : 'w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16'} flex items-center justify-center`}>
                      <img 
                        src={icon.src} 
                        alt={icon.alt} 
                        className="w-full h-full object-contain" 
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {/* Temperature Chart for right column */}
            {!isLeft && showTemperatureChart && (
              <div className="flex flex-col items-start gap-3 sm:gap-4 md:gap-6 w-full mt-3 sm:mt-4 mb-4 sm:mb-6 md:mb-8">
                {/* Chart labels container */}
                <div className="flex flex-row justify-between items-start w-full">
                  <div className="flex flex-col justify-between items-start h-[200px] sm:h-[180px] md:h-[200px] lg:h-[230px]">
                    <span className="text-sm sm:text-base font-medium text-white text-nowrap">Best Time</span>
                    <span className="text-sm sm:text-base font-medium text-white text-nowrap">Hot Season</span>
                  </div>
                  
                  {/* Sun icon */}
                  <div>
                    <img src="/images/icons/temp-img.svg" alt="Temperature" className="object-contain" loading="lazy" />
                  </div>
                </div>
              </div>
            )}
            
            {/* Main content paragraphs */}
            <div className="flex flex-col items-start gap-2 sm:gap-3 w-full">
              {mainContent.map((paragraph, idx) => (
                <p 
                  key={idx} 
                  className={`text-sm sm:text-base leading-relaxed mb-2 sm:mb-3 w-full ${isLeft ? 'text-[#8A8A8A]' : 'text-white'}`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          
          {/* Section containers */}      
          {sections.map((section, idx) => (
            <div key={idx} className="flex flex-col items-start gap-2 w-full mb-3 sm:mb-4 md:mb-5">
              {section.title && (
                <h4 
                  className={`text-base sm:text-lg font-medium leading-normal w-full ${isLeft ? 'text-[#003F8A]' : 'text-white'}`}
                >
                  {section.title}
                </h4>
              )}
              {section.content.map((paragraph, pIdx) => (
                <p 
                  key={pIdx}
                  className={`text-sm sm:text-base leading-relaxed w-full ${isLeft ? 'text-[#8A8A8A]' : 'text-white'}`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          ))}

          {/* Bullet points for right column if available */}
          {!isLeft && bulletPoints && (
            <div className="mt-3 sm:mt-4 md:mt-4 w-full">
              {bulletPointSections && bulletPointSections.map((bpSection, idx) => (
                <div key={idx} className="mb-3 sm:mb-4 md:mb-6 w-full">
                  {bpSection.title && (
                    <h4 className="text-base sm:text-lg font-medium text-white mb-2 sm:mb-3 w-full">
                      {bpSection.title}
                    </h4>
                  )}
                  
                  <ul className="flex flex-col gap-2 list-disc pl-4 sm:pl-6 w-full">
                    {bpSection.points.map((point, pointIdx) => (
                      <li 
                        key={pointIdx}
                        className="text-sm sm:text-base leading-relaxed text-white"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
          
          {/* CTA Button if available */}
          {ctaButton && (
            <div className="flex justify-start items-center mt-4 sm:mt-6 md:mt-8 w-full">
              <button
                className="bg-[#A8DCE1] text-[#212121] sm:px-6 md:px-8 py-3 sm:py-4 rounded-lg   sm:min-w-[300px] md:min-w-[350px] transition-all hover:bg-[#97CCD1] flex justify-between items-center gap-2 px-4"
              >
                <span className="text-sm sm:text-base md:text-lg font-medium">
                  {ctaButton.text}
                </span>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className={`h-5 w-5 sm:h-6 sm:w-6 ${dir === 'rtl' ? 'transform rotate-180' : ''}`} 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Main TwoColumnInfoSection component
const TwoColumnInfoSection = ({ leftColumn, rightColumn, dir }) => {
  return (
    <section className="px-4 sm:px-6 md:px-8">
      <div className="flex flex-col md:flex-row justify-center gap-6 sm:gap-8 md:gap-6 lg:gap-8 w-full max-w-[1400px] mx-auto" style={{ minHeight: '100%' }}>
        <InfoColumn data={leftColumn} isLeft={true} dir={dir} />
        <InfoColumn data={rightColumn} isLeft={false} dir={dir} />
      </div>
    </section>
  );
};

export default TwoColumnInfoSection;