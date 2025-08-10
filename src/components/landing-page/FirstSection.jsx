import React from 'react';
import { useTranslation } from 'react-i18next';

const FirstSection = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  return (
    <section className={`first-section py-16 ${isRTL ? 'rtl font-Alexandria' : 'font-Poppins'}`}>
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="md:w-1/2">
            <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${isRTL ? 'text-right' : 'text-left'}`}>
              {t('landing.firstSection.title', 'Welcome to Dubai Booking')}
            </h1>
            <p className={`text-lg mb-6 ${isRTL ? 'text-right' : 'text-left'}`}>
              {t('landing.firstSection.subtitle', 'Your ultimate guide to exploring Dubai')}
            </p>
            <p className={`mb-8 ${isRTL ? 'text-right' : 'text-left'}`}>
              {t('landing.firstSection.description', 'Discover the best attractions, hotels, and restaurants in Dubai with our comprehensive travel guide and booking platform.')}
            </p>
            <div className={`flex ${isRTL ? 'justify-end' : 'justify-start'}`}>
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300">
                {t('landing.firstSection.exploreButton', 'Explore Dubai')}
              </button>
            </div>
          </div>
          <div className="md:w-1/2">
            <div className="relative">
              <img 
                src="/images/dubai-skyline.jpg" 
                alt="Dubai Skyline" 
                className="rounded-lg shadow-lg w-full h-auto"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1740&q=80';
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FirstSection;
