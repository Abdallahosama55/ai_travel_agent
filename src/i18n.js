import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Helper function to set document direction and language
const setDirectionForLanguage = (language) => {
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = language;
};

// Helper function to get language from URL path
export const getLanguageFromPath = () => {
  // Check if we're in a browser environment
  if (typeof window === 'undefined') return 'ar';
  
  const path = window.location.pathname;
  const pathSegments = path.split('/');
  
  // Look for language code in the URL
  for (const segment of pathSegments) {
    if (segment === 'ar' || segment === 'en') {
      return segment;
    }
  }
  
  // Default to Arabic 
  return 'ar';
};

// Change URL to include language code
export const changeLanguageInURL = (language) => {
  if (typeof window === 'undefined') return;
  
  const { pathname } = window.location;
  const pathSegments = pathname.split('/');
  
  // Find if we already have a language segment
  const languageIndex = pathSegments.findIndex(segment => segment === 'ar' || segment === 'en');
  
  if (languageIndex !== -1) {
    // Replace existing language code
    pathSegments[languageIndex] = language;
  } else {
    // Add language code after the first segment (which is empty or the base path)
    pathSegments.splice(1, 0, language);
  }
  
  const newPath = pathSegments.join('/');
  window.history.pushState({}, '', newPath);
};

// Import translations
import arCommon from './locales/ar/translations/common.json';
import enCommon from './locales/en/translations/common.json';
import arLanding from './locales/ar/translations/landing.json';
import enLanding from './locales/en/translations/landing.json';

const resources = {
  ar: {
    common: arCommon,
    landing: arLanding
  },
  en: {
    common: enCommon,
    landing: enLanding
  }
};

i18n
  // Detect user language
  .use(LanguageDetector)
  // Pass the i18n instance to react-i18next
  .use(initReactI18next)
  // Init i18next
  .init({
    resources,
    fallbackLng: 'ar',  // Changed default from 'ar' to 'en'
    debug: false,
    defaultNS: 'common',
    ns: ['common', 'landing'],
    interpolation: {
      escapeValue: false // React already safes from xss
    },
    react: {
      useSuspense: true,
    },
    detection: {
      // Add path detector first in the order
      order: ['path', 'localStorage', 'navigator'],
      lookupFromPathIndex: 1, // Language is after the first path segment
      caches: ['localStorage']
    }
  });

// Apply direction immediately on initialization
setDirectionForLanguage(i18n.language);

// Listen for language changes
i18n.on('languageChanged', (lng) => {
  setDirectionForLanguage(lng);
  // Update URL when language changes
  changeLanguageInURL(lng);
});

// Initialize with language from URL if available
const urlLanguage = getLanguageFromPath();
if (urlLanguage) {
  i18n.changeLanguage(urlLanguage);
}

export default i18n;
