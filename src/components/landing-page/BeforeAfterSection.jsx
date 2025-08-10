import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

const BeforeAfterSection = () => {
  const { t ,i18n } = useTranslation(['landing']);
  const containerRef = useRef(null);
  const sliderRef = useRef(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  // Using translations array from i18n
  const features = t('beforeAfterSection.features', { returnObjects: true });

  // Function to scroll to Book Demo section
  const scrollToBookDemo = () => {
    const bookDemoSection = document.getElementById('book-demo');
    if (bookDemoSection) {
      bookDemoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handle slider input change
  const handleSliderChange = (e) => {
    const newPosition = parseInt(e.target.value);
    setPosition(newPosition);
    if (containerRef.current) {
      containerRef.current.style.setProperty('--position', `${newPosition}%`);
    }
  };

  // Handle touch/mouse events for better mobile interaction
  const getPositionFromEvent = (e, rect) => {
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const relativeX = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (relativeX / rect.width) * 100));
    return Math.round(percentage);
  };

  const handleStart = (e) => {
    e.preventDefault();
    setIsDragging(true);
    const rect = containerRef.current.getBoundingClientRect();
    const newPosition = getPositionFromEvent(e, rect);
    setPosition(newPosition);
    if (containerRef.current) {
      containerRef.current.style.setProperty('--position', `${newPosition}%`);
    }
  };

  const handleMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const rect = containerRef.current.getBoundingClientRect();
    const newPosition = getPositionFromEvent(e, rect);
    setPosition(newPosition);
    if (containerRef.current) {
      containerRef.current.style.setProperty('--position', `${newPosition}%`);
    }
  };

  const handleEnd = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    const container = containerRef.current;
    const slider = sliderRef.current;
    
    if (!container || !slider) return;
    
    // Initial position
    container.style.setProperty('--position', `${position}%`);
    
    // Mouse events
    const handleMouseDown = (e) => handleStart(e);
    const handleMouseMove = (e) => handleMove(e);
    const handleMouseUp = () => handleEnd();
    
    // Touch events
    const handleTouchStart = (e) => handleStart(e);
    const handleTouchMove = (e) => handleMove(e);
    const handleTouchEnd = () => handleEnd();
    
    // Add event listeners
    container.addEventListener('mousedown', handleMouseDown);
    container.addEventListener('touchstart', handleTouchStart, { passive: false });
    
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd);
    
    // Slider input event
    slider.addEventListener('input', handleSliderChange);
    
    return () => {
      container.removeEventListener('mousedown', handleMouseDown);
      container.removeEventListener('touchstart', handleTouchStart);
      
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
      
      slider.removeEventListener('input', handleSliderChange);
    };
  }, [isDragging, position]);

  return (
    <section id="features" className="relative py-8 sm:py-12 md:py-16 bg-gradient-to-b from-[#F7FCFC] to-[#D7EFF1]">
      <div className=" flex flex-col justify-center items-center mx-auto px-4 md:px-4 max-w-[1440px]">
        {/* Header */}
        <div className="flex flex-col items-center mb-6 sm:mb-8 md:mb-10">
        <h2 className=" w-3/4 md:w-full text-2xl sm:text-3xl lg:text-4xl xl:text-4xl 2xl:text-4xl font-semibold text-center mb-2 bg-gradient-to-b from-[#224A9A] to-[#1C3D80] bg-clip-text text-transparent max-w-6xl lg:leading-[1.5]">
  {t('beforeAfterSection.title')} <span className='text-[#9c25a0]'>{t('beforeAfterSection.highlightedTitle')}</span>
</h2>
          <p className="text-gray-500 text-center max-w-2xl lg:max-w-2xl xl:max-w-2xl 2xl:max-w-3xl  text-sm sm:text-base lg:text-base leading-[2]">
            {t('beforeAfterSection.subtitle')}
          </p>
        </div>

        {/* Content */}
        <div className="flex flex-col lg:flex-row items-center  gap-8 sm:gap-10 lg:gap-14 xl:gap-16 2xl:gap-20 w-full  ">
          {/* Left side - Text */}
          <div className={`w-full ${i18n.language === 'ar' ? 'lg:w-[65%]' : 'lg:w-1/2'} flex flex-col gap-4 sm:gap-6`}>
            <h3 className="text-xl sm:text-2xl lg:text-2xl xl:text-2xl 2xl:text-2xl font-semibold text-gray-900">
              {t('beforeAfterSection.heading')}
            </h3>
            
            {/* Feature List */}
            <div className="flex flex-col gap-6 sm:gap-8 lg:gap-10">
              <div className="flex flex-col gap-4 sm:gap-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3 sm:gap-4">
                    <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-[rgba(34,74,154,0.1)] flex items-center justify-center">
                      <img 
                        src="/images/landingpage/checkmark blue.svg" 
                        alt={t('beforeAfterSection.altCheck')} 
                        className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6"
                        onError={(e) => {
                          e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M16.6 5L7.5 14.1L3.4 10" stroke="%23224A9A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
                        }}
                      />
                    </div>
                    <p className={`text-sm sm:text-base lg:text-base leading-[2] font-medium text-gray-800 ${i18n.language === 'ar' ? 'leading-8' : 'leading-relaxed'}`}>{feature}</p>
                  </div>
                ))}
              </div>
              
              {/* Button */}
              <button 
                onClick={scrollToBookDemo}
                className="w-full sm:w-auto py-3 sm:py-3.5 lg:py-4 px-4 sm:px-4.5 lg:px-6 bg-[#9C25A0] text-white font-semibold rounded-full shadow-sm hover:bg-[#8a2090] transition duration-300 flex justify-center items-center sm:self-start cursor-pointer"
              >
                <span className=" text-sm sm:text-base lg:text-sm">{t('beforeAfterSection.buttonText')}</span>
              </button>
            </div>
          </div>
          
          {/* Right side - Before/After Slider */}
          <div className="w-full lg:w-1/2 lg:h-[588px] flex justify-center">
        <img src={"/images/landingpage/iPhone.webp"} alt='features vbooking'/>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        /* Container responsive breakpoints */
        @media (min-width: 1920px) {
          .container {
            max-width: 1400px;
          }
        }
        
        @media (min-width: 1440px) and (max-width: 1919px) {
          .container {
            max-width: 1200px;
          }
        }
        
        @media (min-width: 1024px) and (max-width: 1439px) {
          .container {
            max-width: 1000px;
          }
        }
        
        .slider-input::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 1px;
          height: 100%;
          background: transparent;
          cursor: pointer;
        }
        
        .slider-input::-moz-range-thumb {
          width: 1px;
          height: 100%;
          background: transparent;
          cursor: pointer;
          border: none;
        }
        
        .slider-input:focus-visible + .slider-line {
          box-shadow: 0 0 0 3px #224A9A;
        }
        
        @supports (-webkit-touch-callout: none) {
          .slider-input {
            z-index: 10;
          }
        }
      `}</style>
    </section>
  );
};

export default BeforeAfterSection;