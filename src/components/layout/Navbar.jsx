import React, { useState, useEffect } from "react";
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../common/LanguageSwitcher';

export default function Navbar() {
  // Translation hook
  const { t, i18n } = useTranslation('common');
  
  // State to control mobile menu visibility
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };
  
  // Set document direction based on language
  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
  }, [i18n.language]);

  return (
    <header className="bg-white shadow-[0px_2px_2px_rgba(0,0,0,0.15)] w-full sticky top-0 z-50">
      <div className="container mx-auto px-4 lg:px-6 2xl:px-0">
        {/* Main Navigation Bar */}
        <div className="flex justify-between items-center h-[60px] sm:h-[70px] w-full max-w-[1400px] mx-auto">
          {/* Logo */}
          <div className="w-[120px] sm:w-[160px] md:w-[202px] h-auto relative flex-shrink-0">
            <img 
              src="./images/logo/logo.svg" 
              alt="VBooking Logo" 
              className="h-full w-full object-contain" 
            />
          </div>

          {/* Search Container - Hidden on mobile, visible on tablet+ */}
          <div className="hidden md:flex flex-col items-start w-full max-w-[457px] h-[36px] mx-4">
            <div className="flex flex-row items-center p-2 w-full h-full bg-white border border-[#D0D5DD] rounded-[100px]">
              <div className="flex items-center justify-center pr-1 w-[20px]">
                <img 
                  src="/images/icons/search.svg" 
                  alt="Search" 
                  className="w-4 h-4" 
                />
              </div>
              
              <input 
                type="text" 
                placeholder={t('header.searchPlaceholder')}
                className="w-full text-sm font-normal text-[#647187] outline-none border-none"
                style={{ 
                  fontFamily: 'Poppins, sans-serif',
                  lineHeight: '18px'
                }}
              />
            </div>
          </div>

          {/* Mobile Search Icon - Only visible on mobile */}
          <div className="flex md:hidden">
            <button className="p-2">
              <img 
                src="/images/icons/search.svg" 
                alt="Search" 
                className="w-5 h-5" 
              />
            </button>
          </div>

          {/* Navigation Links - Hidden on mobile */}
          <nav className="hidden lg:flex items-center justify-between gap-6 max-w-[460px]">
            <a href="/" className="text-sm font-medium text-[#888888] hover:text-[#A126A6] transition-colors no-underline">{t('header.home')}</a>
            <a href="/home-2" className="text-sm font-medium text-[#888888] hover:text-[#A126A6] transition-colors no-underline">{t('header.home2')}</a>
            <a href="/community" className="text-sm font-medium text-[#888888] hover:text-[#A126A6] transition-colors no-underline">{t('header.about')}</a>
            <a href="/moments" className="text-sm font-medium text-[#888888] hover:text-[#A126A6] transition-colors no-underline">{t('header.hotels')}</a>
            <a href="/travel-experts" className="text-sm font-medium text-[#888888] hover:text-[#A126A6] transition-colors no-underline">{t('header.flights')}</a>
            <a href="/metaverse" className="text-sm font-medium text-[#888888] hover:text-[#A126A6] transition-colors no-underline">{t('header.activities')}</a>
          </nav>

          {/* Right Actions Section */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Language Switcher */}
            <button 
              onClick={() => i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar')}
              className="hidden lg:flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition"
              aria-label="Change language"
            >
              <img 
                src={`/images/icons/language${i18n.language === 'ar' ? '-ar' : ''}.svg`} 
                alt={i18n.language === 'ar' ? 'English' : 'العربية'}
                className="w-6 h-6"
              />
            </button>
            
            {/* Sign in button - Smaller on mobile */}
            <button className="flex justify-center items-center py-1.5 px-3 sm:px-4 bg-[#A126A6] rounded-full">
              <span className="text-xs sm:text-sm font-normal text-white whitespace-nowrap">
                {t('header.login')}
              </span>
            </button>

            {/* Mobile Menu Button - Only visible on tablet and smaller */}
            <button 
              className="flex lg:hidden p-2"
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6 text-[#888888]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6 text-[#888888]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div 
          className={`lg:hidden absolute left-0 w-full bg-white shadow-md transition-all duration-300 overflow-hidden ${mobileMenuOpen ? 'max-h-[400px] py-4 border-t' : 'max-h-0'}`}
          style={{ top: mobileMenuOpen ? '60px' : '59px' }}
        >
          <div className="flex flex-col px-4 pb-4">
            {/* Language Switcher - Mobile */}
            <button 
              onClick={() => i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar')}
              className="flex items-center py-3 border-b border-gray-100"
              aria-label="Change language"
            >
              <img 
                src={`/images/icons/language${i18n.language === 'ar' ? '-ar' : ''}.svg`} 
                className="w-5 h-5 mr-2"
                alt=""
              />
              <span className="text-sm font-medium text-[#888888]">
                {i18n.language === 'ar' ? 'English' : 'العربية'}
              </span>
            </button>
            
            <a href="/" className="py-3 text-sm font-medium text-[#888888] border-b border-gray-100">{t('header.home')}</a>
            <a href="/home-2" className="py-3 text-sm font-medium text-[#888888] border-b border-gray-100">{t('header.home2')}</a>
            <a href="/community" className="py-3 text-sm font-medium text-[#888888] border-b border-gray-100">{t('header.about')}</a>
            <a href="/moments" className="py-3 text-sm font-medium text-[#888888] border-b border-gray-100">{t('header.hotels')}</a>
            <a href="/travel-experts" className="py-3 text-sm font-medium text-[#888888] border-b border-gray-100">{t('header.flights')}</a>
            <a href="/metaverse" className="py-3 text-sm font-medium text-[#888888]">{t('header.activities')}</a>
          </div>
        </div>
      </div>
    </header>
  );
}
