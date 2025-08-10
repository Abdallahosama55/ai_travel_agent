// Hero section component for the homepage
import React, { useState, useEffect } from 'react';
import { useTranslation, Trans } from 'react-i18next';
import { useDataContext } from '../../services/useDataContext';
import { getTextDirection } from '../../utils/textUtils';

export default function HeroSection({ articleId }) {
  // If articleId is provided, store in sessionStorage for global usage
  React.useEffect(() => {
    console.log('HeroSection received articleId:', articleId);
    if (articleId) {
      console.log('Storing articleId in sessionStorage:', articleId);
      sessionStorage.setItem('dubaiArticleId', articleId);
    } else {
      console.log('Using articleId from sessionStorage:', sessionStorage.getItem('dubaiArticleId'));
    }
  }, [articleId]);

  const [currentImage, setCurrentImage] = useState(1);
  const { t, i18n } = useTranslation();
  
  // Get Arabic translation directly
  const getArabicText = (key) => {
    return t(key, { lng: 'ar' });
  };

  // Use data context instead of making API calls directly
  const { getHeroData, loading, error } = useDataContext();
  
  // Get hero data from context
  const heroData = getHeroData();

  // Set up auto-sliding effect for banner images
  useEffect(() => {
    if (!heroData || !heroData.bannerImages) return;
    
    const intervalId = setInterval(() => {
      setCurrentImage(current => {
        const totalImages = heroData.bannerImages.length;
        return current === totalImages ? 1 : current + 1;
      });
    }, 5000);
    
    return () => clearInterval(intervalId);
  }, [heroData]);

  // The automatic slider is already set up in the useEffect above

  // Functions to navigate through images
  const nextImage = () => {
    if (!heroData || !heroData.bannerImages) return;
    const totalImages = heroData.bannerImages.length;
    setCurrentImage(current => current === totalImages ? 1 : current + 1);
  }; 

  const prevImage = () => {
    if (!heroData || !heroData.bannerImages) return;
    const totalImages = heroData.bannerImages.length;
    setCurrentImage(current => current === 1 ? totalImages : current - 1);
  };

  // Show loading state
  if (loading) {
    return (
      <div className="flex justify-center items-center h-[400px] w-full">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#163A8E]"></div>
      </div>
    );
  }

  // Show error state
  if (error || !heroData) {
    return (
      <div className="flex justify-center items-center h-[400px] w-full">
        <p className="text-red-500">Failed to load content. Please try again later.</p>
      </div>
    );
  }

  // Get data from our heroData state
  const { title, overview, bannerImages } = heroData;
  const totalImages = bannerImages.length;
  const heroContent = t('heroSection', { returnObjects: true });
  
  return (
    <div className="flex flex-col justify-center items-center gap-4 sm:gap-6 md:gap-8 w-full mx-auto">
      <h1 
        className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-center text-[#163A8E] w-full sm:w-11/12 md:w-4/5 lg:w-3/4 xl:w-[70%] leading-normal sm:leading-tight md:leading-tight lg:leading-tight px-4 sm:px-0"
      >
        {title || "Dubai's Culinary Scene: A Tasteful Adventure"}
      </h1>

      {/* Hero slider section - using dynamic banner_images */}
      <div className="relative w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-[550px] bg-white rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden shadow-md">
      
        {/* Display banner images from API */}
        {bannerImages.map((img, index) => (
          <img 
            key={index}
            src={img}
            alt={`Dubai Tourism ${index + 1}`}
            className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-700 ${index === currentImage - 1 ? 'opacity-100' : 'opacity-0'}`}
            loading="lazy"
          />
        ))}

        {/* Navigation buttons */}
        <div className="absolute inset-x-2 sm:inset-x-4 md:inset-x-6 top-1/2 -translate-y-1/2 flex justify-between items-center w-[calc(100%-16px)] sm:w-[calc(100%-32px)] md:w-[calc(100%-48px)]">
          <button 
            onClick={prevImage}
            className="flex justify-center items-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 border-none bg-black/10 hover:bg-black/20 rounded-full cursor-pointer transition-all duration-300 z-10"
            aria-label="Previous image"
          >
            <img 
              src="/images/icons/arrow-left.svg" 
              alt="Previous" 
              className={`w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 ${i18n.language === 'ar' ? 'rotate-180' : ''}`}
            />
          </button>

          <button 
            onClick={nextImage}
            className="flex justify-center items-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 border-none bg-black/10 hover:bg-black/20 rounded-full cursor-pointer transition-all duration-300 z-10"
            aria-label="Next image"
          >
            <img 
              src="/images/icons/arrow-left.svg" 
              alt="Next" 
              className={`w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 ${i18n.language === 'ar' ? '' : 'rotate-180'}`}
            />
          </button>
        </div>

        {/* Image counter */}
        <div className="absolute bottom-2 sm:bottom-3 md:bottom-4 right-2 sm:right-3 md:right-4 flex items-center gap-1 sm:gap-2 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-black/50 rounded-full">
          <img src="/images/icons/images.svg" alt="Current" className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-white text-[10px] sm:text-xs font-medium font-['Poppins',sans-serif]">
            {currentImage}/{totalImages}
          </span>
        </div>
      </div>

      {/* Overview section - showing dynamic overview from API */}
      <div className="flex flex-col md:flex-row justify-start md:justify-center items-start md:items-center w-full gap-4 md:gap-8 lg:gap-12 py-4 sm:py-6 px-4 sm:px-0"         dir={getTextDirection(overview)}
      >
        {/* Text Content */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 lg:gap-12 w-full px-4 sm:px-6 md:px-0 ">
          {/* Section Title */}
          <h2 className="text-xl sm:text-2xl font-bold text-[rgba(0,0,0,0.88)] leading-tight w-full text-nowrap md:w-auto text-center md:text-left">
            {getTextDirection(overview) === 'rtl' 
              ? getArabicText('hero.overview')
              : (heroContent.overview || t('hero.overview'))
            }
          </h2>

          {/* Vertical Divider - hidden on mobile */}
          <div className="hidden md:block w-[3px] lg:w-[5px] h-[60px] lg:h-[80px] bg-[#C2C2C2]"></div>

          {/* Dynamic Overview from API */}
          <div className="w-full md:flex-grow">
            <p className="text-sm sm:text-base text-[#888888] leading-relaxed">
              {overview}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}