// Knowledge Center section component for the homepage
import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';

export default function KnowledgeCenterSection() {
  const { t } = useTranslation('common');
  // Reference to the scrollable container
  const scrollContainerRef = useRef(null);

  // Function to handle smooth scrolling to target section
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      // Get the section's position
      const rect = section.getBoundingClientRect();
      
      // Calculate the exact center position
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const exactCenter = rect.top + scrollTop - (window.innerHeight / 2) + (rect.height / 2);
      
      // Smooth scroll to the exact center
      window.scrollTo({
        top: exactCenter,
        behavior: 'smooth'
      });
      
      // Apply visual feedback using background color
      const originalBgColor = section.style.backgroundColor;
      const originalTransition = section.style.transition;
      
      
      setTimeout(() => {
        section.style.backgroundColor = originalBgColor;
        setTimeout(() => {
          section.style.transition = originalTransition;
        }, 500);
      }, 1000);
    }
  };

  // Function to scroll left
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const scrollDistance = window.innerWidth < 640 ? -200 : -300; // Less scroll on mobile
      scrollContainerRef.current.scrollBy({
        left: scrollDistance,
        behavior: 'smooth'
      });
    }
  };

  // Function to scroll right
  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const scrollDistance = window.innerWidth < 640 ? 200 : 300; // Less scroll on mobile
      scrollContainerRef.current.scrollBy({
        left: scrollDistance,
        behavior: 'smooth'
      });
    }
  };
  // Array of category items with their icons and titles
  const categories = [
    {
      id: 'attractions',
      title: t('knowledgeCenter.attractions'),
      iconPath: '/images/icons/Top Attractions.svg'
    },
    {
      id: 'thingsToDo',
      title: t('knowledgeCenter.thingsToDo'),
      iconPath: '/images/icons/Things to Do.svg'
    },
    {
      id: 'hotelDeals',
      title: t('knowledgeCenter.hotelDeals'),
      iconPath: '/images/icons/Hotel Deals.svg'
    },
    {
      id: 'restaurant',
      title: t('knowledgeCenter.restaurant'),
      iconPath: '/images/icons/Restaurant.svg'
    },
    {
      id: 'family',
      title: t('knowledgeCenter.family'),
      iconPath: '/images/icons/Family.svg'
    },
    {
      id: 'tipsAndTrick',
      title: t('knowledgeCenter.tipsAndTricks'),
      iconPath: '/images/icons/Tips And Trick.svg'
    },
  ];

  return (
    // Main container for the knowledge center section
    <div className="flex flex-col items-center gap-[24px]  w-full max-w-[1400px] mx-auto ">
      {/* Section Title with different colors */}
      <h2 
        className="text-[32px] md:text-[48px] font-bold text-center w-full"
        style={{ 
          lineHeight: '72px',
          letterSpacing: '1.08px'
        }}
      >
        <span className="text-[#163A8E]">{t('knowledgeCenter.title').split(' ')[0]}</span>{' '}
        <span className="text-[#A126A6]">{t('knowledgeCenter.title').split(' ')[1]}</span>
      </h2>

      {/* Categories Container with Navigation */}
      <div className="relative w-full px-1 sm:px-2 md:px-0 overflow-hidden">
        {/* Navigation Buttons Container - Hidden on tablet and above (md and larger) */}
        <div className="absolute w-full h-full flex md:hidden justify-between items-center z-10">
          {/* Left Navigation Button */}
          <button
            onClick={() => scrollLeft()}
            className="flex justify-center items-center w-10 h-10 sm:w-12 sm:h-12 rounded-full border-none bg-black/10 hover:bg-black/20 backdrop-blur-sm transition-all duration-300 pointer-events-auto cursor-pointer ml-2 sm:ml-0"
            aria-label="Previous"
          >
            <img src="/images/icons/white-arrow.svg" alt="Previous" className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>
          
          {/* Right Navigation Button */}
          <button
            onClick={() => scrollRight()}
            className="flex justify-center items-center w-10 h-10 sm:w-12 sm:h-12 rounded-full border-none bg-black/10 hover:bg-black/20 backdrop-blur-sm transition-all duration-300 pointer-events-auto cursor-pointer mr-2 sm:mr-0"
            aria-label="Next"
          >
            <img className="rotate-180 w-6 h-6 sm:w-8 sm:h-8" src="/images/icons/white-arrow.svg" alt="Next" />
          </button>
        </div>

        {/* Categories List - Horizontal Scrollable */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-8 sm:gap-10 md:gap-12 justify-center items-center w-full overflow-x-auto py-4 scrollbar-hide"
        >
          {categories.map((category) => (
            <div 
              key={category.id} 
              className="flex flex-col justify-center items-center gap-1 min-w-fit cursor-pointer hover:opacity-80 transition-opacity duration-300"
              onClick={() => scrollToSection(category.id)}
              role="button"
              aria-label={`Scroll to ${category.title} section`}
            >
              {/* Category Icon */}
              <div className="w-14 h-14">
                <img 
                  src={category.iconPath} 
                  alt={category.title} 
                  className="w-full h-full object-contain"
                />
              </div>
              
              {/* Category Title */}
              <span 
                className="text-base font-medium text-center text-[rgba(0,0,0,0.88)]"
              >
                {category.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
