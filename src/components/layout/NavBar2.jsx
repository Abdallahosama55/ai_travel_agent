import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

export default function Navbar2() {
  // Initialize i18n translation hook
  const { t, i18n } = useTranslation('landing');
  
  // State to control mobile menu visibility
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Toggle language function
  const toggleLanguage = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
  };

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };
  
  // Generic scroll function for all sections
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      // Close mobile menu if it's open
      if (mobileMenuOpen) setMobileMenuOpen(false);
      
      // Scroll to the section smoothly
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  // Specific scroll functions for each section
  const scrollToFeatures = () => scrollToSection('features');
  const scrollToTools = () => scrollToSection('tools');
  const scrollToProduct = () => scrollToSection('product');
  const scrollToWhyUs = () => scrollToSection('why-us');

 const navigate = useNavigate();

  const scrollToBookDemo = () => {
    navigate("/contact");
  };
  return (
    <header className="bg-white shadow-[0px_1px_2px_rgba(16,24,40,0.05)] w-full sticky top-0 z-50">
      <div className="w-full max-w-[1440px] mx-auto px-4 lg:px-6 2xl:px-0">
        {/* Main Navigation Bar */}
        <div className="flex justify-between items-center h-[60px] sm:h-[70px] w-full max-w-[1440px]">
          {/* Logo Section */}
          <div className="flex items-center flex-shrink-0">
            {/* VBooking Logo */}
            <div className="flex items-center gap-4">
              {/* V Symbol */}
              <div className="w-[32px] sm:w-[40px] md:w-[50px] h-auto relative flex-shrink-0">
                <img 
                  src="/images/logo/LogoSolid.svg" 
                  alt="Turbo Logo" 
                  className="h-full w-full object-contain" 
                />
              </div>
            </div>
          </div>

          {/* Navigation Links - Centered - Hidden on mobile and tablet */}
          <nav className="hidden xl:flex items-center gap-6 flex-1 justify-center">
            <button onClick={scrollToFeatures} className="text-[#224A9A] font-medium text-base hover:text-[#983995] transition-colors cursor-pointer">
              {t('navbar.navLinks.features')}
            </button>
            <button onClick={scrollToTools} className="text-[#224A9A] font-medium text-base hover:text-[#983995] transition-colors cursor-pointer">
              {t('navbar.navLinks.tools')}
            </button>
            <button onClick={scrollToProduct} className="text-[#224A9A] font-medium text-base hover:text-[#983995] transition-colors cursor-pointer">
              {t('navbar.navLinks.product')}
            </button>
            <button onClick={scrollToWhyUs} className="text-[#224A9A] font-medium text-base hover:text-[#983995] transition-colors cursor-pointer">
              {t('navbar.navLinks.whyUs')}
            </button>
            <button onClick={scrollToBookDemo} className="text-[#224A9A] font-medium text-base hover:text-[#983995] transition-colors cursor-pointer">
              {t('navbar.navLinks.contact')}
            </button>
          </nav>

          {/* Right Actions Section */}
          <div className="flex items-center gap-4 flex-shrink-0">
            {/* Language Selector - Hidden on mobile */}
            <div className="hidden lg:flex items-center gap-4">
              <button 
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F2F4F7] rounded-full hover:bg-gray-200 transition cursor-pointer"
                onClick={toggleLanguage}
              >
                <div className="w-6 h-6 rounded-full overflow-hidden">
                  <img 
                    src={i18n.language === 'ar' ? "/images/icons/language.svg" : "/images/icons/language-ar.svg"} 
                    alt={i18n.language === 'ar' ? "EN" : "AR"} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-[#667085] text-sm font-normal">
                  {i18n.language === 'ar' ? 'EN' : 'AR'}
                </span>
              </button>
            </div>
            
            {/* Get Started Button */}
            <button 
              onClick={scrollToBookDemo}
              className="flex justify-center items-center py-2.5 px-4 lg:px-5 bg-[#9C25A0] rounded-full hover:bg-[#8a2190] transition shadow-[0px_1px_2px_rgba(16,24,40,0.05)] cursor-pointer"
            >
              <span className="text-sm font-medium text-white whitespace-nowrap">
                {t('navbar.getStarted')}
              </span>
            </button>

            {/* Mobile Menu Button - Only visible on tablet and smaller */}
            <button 
              className="flex xl:hidden p-2"
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6 text-[#224A9A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6 text-[#224A9A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div 
          className={`xl:hidden absolute left-0 w-full bg-white shadow-md transition-all duration-300 overflow-hidden ${mobileMenuOpen ? 'max-h-[500px] py-4 border-t' : 'max-h-0'}`}
          style={{ top: mobileMenuOpen ? '80px' : '79px' }}
        >
          <div className="flex flex-col px-4 pb-4">
            {/* Language Selector - Mobile */}
            <div className="py-3 border-b border-gray-100">
              <button 
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F2F4F7] rounded-full hover:bg-gray-200 transition cursor-pointer w-auto"
              >
                <div className="w-6 h-6 rounded-full overflow-hidden">
                  <img 
                    src={i18n.language === 'ar' ? "/images/icons/language.svg" : "/images/icons/language-ar.svg"} 
                    alt={i18n.language === 'ar' ? "EN" : "AR"}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-[#667085] text-sm font-normal">
                  {i18n.language === 'ar' ? 'EN' : 'AR'}
                </span>
              </button>
            </div>
            
            {/* Navigation Links */}
            <button onClick={scrollToFeatures} className="py-3 text-sm font-medium text-[#224A9A] border-b border-gray-100 w-full text-left">
              {t('navbar.navLinks.features')}
            </button>
            <button onClick={scrollToTools} className="py-3 text-sm font-medium text-[#224A9A] border-b border-gray-100 w-full text-left">
              {t('navbar.navLinks.tools')}
            </button>
            <button onClick={scrollToProduct} className="py-3 text-sm font-medium text-[#224A9A] border-b border-gray-100 w-full text-left">
              {t('navbar.navLinks.product')}
            </button>
            <button onClick={scrollToWhyUs} className="py-3 text-sm font-medium text-[#224A9A] border-b border-gray-100 w-full text-left">
              {t('navbar.navLinks.whyUs')}
            </button>
            <button onClick={scrollToBookDemo} className="py-3 text-sm font-medium text-[#224A9A] border-b border-gray-100 w-full text-left">
              {t('navbar.navLinks.contact')}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}