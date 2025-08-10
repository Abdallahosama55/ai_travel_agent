import React, { useRef, useEffect, useState } from "react";
import { useTranslation } from 'react-i18next';

// Card component for displaying individual items in the content section
const Card = ({ image, title, description }) => {
  return (
    <article className="flex flex-col items-start gap-2 sm:gap-[16px] w-[80%] sm:w-[85%] md:w-auto max-w-[435px] min-w-[260px] sm:min-w-[290px] md:min-w-[320px] flex-shrink-0 transition-transform duration-300 hover:scale-[1.02]">
      {/* Card Image */}
      <div className="w-full h-auto aspect-square sm:aspect-auto sm:h-[280px] md:h-[350px] lg:h-[435px] rounded-[12px] sm:rounded-[16px] overflow-hidden shadow-md">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
          loading="lazy"
        />
      </div>
     
      {/* Card Content */}
      <div className="flex flex-col items-start gap-1 sm:gap-2 w-full pt-2">
        <h3
          className="text-lg sm:text-xl md:text-2xl font-semibold text-[#003F8A] line-clamp-2"
          style={{ lineHeight: '1.3' }}
        >
          {title}
        </h3>
        <p
          className="text-sm sm:text-base text-[#888888] line-clamp-3 sm:line-clamp-none"
          style={{ lineHeight: '1.5' }}
        >
          {description}
        </p>
      </div>
    </article>
  );
};

// Main ContentSection component
const ContentSection = ({
  sectionNumber,
  title,
  description,
  bgColor,
  cards
}) => {
  const { i18n } = useTranslation();
  const dir = i18n.dir();
  const scrollContainerRef = useRef(null);
  const [autoScroll, setAutoScroll] = useState(true);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [scrollDirection, setScrollDirection] = useState(() => dir === 'rtl' ? 'left' : 'right');

  // Set initial scroll position for RTL
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container && dir === 'rtl') {
      const maxScroll = container.scrollWidth - container.clientWidth;
      container.scrollLeft = maxScroll;
      setScrollPosition(maxScroll);
    }
  }, [dir]);

  // Add custom CSS to hide scrollbars while keeping scroll functionality
  useEffect(() => {
    // Create style element
    const styleElement = document.createElement('style');
    styleElement.innerHTML = `
      .scrollbar-hide {
        -ms-overflow-style: none !important; /* IE and Edge */
        scrollbar-width: none !important; /* Firefox */
      }
      .scrollbar-hide::-webkit-scrollbar {
        display: none !important; /* Chrome, Safari and Opera */
      }
      
      @keyframes gentle-sway {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-3px); }
      }
    `;
    
    // Add style to head
    document.head.appendChild(styleElement);
    
    // Automatic scrolling functionality
    const container = scrollContainerRef.current;
    if (container && autoScroll) {
      const scrollInterval = setInterval(() => {
        if (!container) return;
        
        const scrollWidth = container.scrollWidth;
        const containerWidth = container.clientWidth;
        const maxScroll = scrollWidth - containerWidth;
        
        // Change direction when reaching the ends
        if (scrollPosition >= maxScroll && scrollDirection === 'right') {
          setScrollDirection('left');
        } else if (scrollPosition <= 0 && scrollDirection === 'left') {
          setScrollDirection('right');
        }
        
        // Calculate new scroll position
        const scrollAmount = 1; // Small amount for smooth scrolling
        const newPosition = scrollDirection === 'right' 
          ? scrollPosition + scrollAmount 
          : scrollPosition - scrollAmount;
        
        setScrollPosition(newPosition);
        container.scrollLeft = newPosition;
      }, 30); // Scroll every 30ms for smooth animation
      
      return () => {
        clearInterval(scrollInterval);
        document.head.removeChild(styleElement);
      };
    }
    
    return () => {
      document.head.removeChild(styleElement);
    };
  }, [autoScroll, scrollPosition, scrollDirection, dir]);

  // Scroll function for the next/right navigation button
  const scrollRight = () => {
    setAutoScroll(false); // Pause auto-scroll when manually navigating
    if (scrollContainerRef.current) {
      const newPosition = scrollPosition + 450;
      setScrollPosition(newPosition);
      scrollContainerRef.current.scrollTo({ left: newPosition, behavior: 'smooth' });
      
      // Resume auto-scrolling after user interaction
      setTimeout(() => setAutoScroll(true), 4000);
    }
  };
  
  // Scroll function for the previous/left navigation button
  const scrollLeft = () => {
    setAutoScroll(false); // Pause auto-scroll when manually navigating
    if (scrollContainerRef.current) {
      const newPosition = Math.max(0, scrollPosition - 450);
      setScrollPosition(newPosition);
      scrollContainerRef.current.scrollTo({ left: newPosition, behavior: 'smooth' });
      
      // Resume auto-scrolling after user interaction
      setTimeout(() => setAutoScroll(true), 4000);
    }
  };
  
  // Handle mouse enter/leave to pause/resume auto-scroll
  const handleMouseEnter = () => {
    setAutoScroll(false);
  };
  
  const handleMouseLeave = () => {
    setAutoScroll(true);
  };
  
  return (
    <section
      dir={dir}
      className="flex flex-col justify-center items-center p-0 sm:p-4 md:p-5 lg:p-6 gap-3 sm:gap-4 md:gap-5 rounded-[8px] sm:rounded-[10px] md:rounded-[12px] w-[91%] sm:w-[96%] md:w-[100%] lg:w-[1400px] xl:w-[1400px] mx-auto transition-all duration-300"
      style={{ background: bgColor }}
    >
      {/* Section Header */}
      <div className="flex flex-col items-start gap-1 sm:gap-2 w-full px-1 sm:px-2 md:px-3">
        <h2
          className="text-lg sm:text-xl md:text-2xl font-semibold tracking-wider uppercase text-[#003F8A]"
          style={{  letterSpacing: '0.5px', lineHeight: '1.3' }}
        >
          {sectionNumber} / {title}
        </h2>
        <p
          className="text-xs sm:text-sm md:text-base font-normal text-[rgba(0,0,0,0.88)] max-w-full sm:max-w-[95%] md:max-w-[90%] lg:max-w-[85%]"
          style={{  lineHeight: '1.5', letterSpacing: '0.5px' }}
        >
          {description}
        </p>
      </div>
     
      {/* Cards Container with Navigation */}
      <div className="relative w-full px-1 sm:px-2 md:px-0 overflow-hidden">
        {/* Navigation Buttons Container */}
        <div className="absolute w-full h-full flex justify-between items-center z-10">
          {/* Left Navigation Button */}
          <button
            onClick={dir === 'ltr' ? scrollLeft : scrollRight}
            className="flex justify-center items-center w-10 h-10 sm:w-12 md:w-14 sm:h-12 md:h-14 rounded-full border-none bg-black/10 hover:bg-black/20 backdrop-blur-sm transition-all duration-300 pointer-events-auto cursor-pointer -ml-4 sm:ml-0"
            aria-label={dir === 'ltr' ? 'Previous' : 'Next'}
          >
            <img src="/images/icons/white-arrow.svg" alt={dir === 'ltr' ? 'Previous' : 'Next'} className={`w-6 h-6 sm:w-8 sm:h-8 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
          </button>
          
          {/* Right Navigation Button */}
          <button
            onClick={dir === 'ltr' ? scrollRight : scrollLeft}
            className="flex justify-center items-center w-10 h-10 sm:w-12 md:w-14 sm:h-12 md:h-14 rounded-full border-none bg-black/10 hover:bg-black/20 backdrop-blur-sm transition-all duration-300 pointer-events-auto cursor-pointer mr-4 sm:mr-0"
            aria-label={dir === 'ltr' ? 'Next' : 'Previous'}
          >
            <img src="/images/icons/white-arrow.svg" alt={dir === 'ltr' ? 'Next' : 'Previous'} className={`w-6 h-6 sm:w-8 sm:h-8 ${dir === 'ltr' ? 'rotate-180' : ''}`} />
          </button>
        </div>
        
        {/* Scrollable Cards */}
        <div
          ref={scrollContainerRef}
          className={`flex ${dir === 'rtl' ? 'flex-row-reverse' : 'flex-row'} gap-2 sm:gap-3 md:gap-4 lg:gap-5 w-full overflow-x-auto py-2 scrollbar-hide snap-x snap-mandatory`}
          style={{ scrollBehavior: 'smooth' }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleMouseEnter}
          onTouchEnd={handleMouseLeave}
        >
          {cards.map((card, index) => (
            <Card
              key={index}
              image={card.image}
              title={card.title}
              description={card.description}
              // Keep the animation effect directly on the card
              style={{ 
                animation: 'gentle-sway 3s ease-in-out infinite',
                animationDelay: `${index * 0.2}s` 
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContentSection;