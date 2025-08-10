import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language;

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    // Set HTML dir attribute for RTL/LTR support
    document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
    // Store language preference
    localStorage.setItem('i18nextLng', lng);
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => changeLanguage('ar')}
        className={`px-2 py-1 rounded-md text-sm font-medium transition-all duration-300 ${
          currentLang === 'ar'
            ? 'bg-primary text-white'
            : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
        }`}
        aria-label="Switch to Arabic"
      >
        العربية
      </button>
      <button
        onClick={() => changeLanguage('en')}
        className={`px-2 py-1 rounded-md text-sm font-medium transition-all duration-300 ${
          currentLang === 'en'
            ? 'bg-primary text-white'
            : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
        }`}
        aria-label="Switch to English"
      >
        English
      </button>
    </div>
  );
};

export default LanguageSwitcher;
