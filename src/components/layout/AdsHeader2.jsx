import React from 'react';
import { useTranslation } from 'react-i18next';

const AdsHeader2 = () => {
  const { t } = useTranslation('landing');
  return (
<div className="relative w-full bg-[#224A9A] px-4 py-3 sm:py-0">
    <div className="flex flex-row items-center justify-center gap-2 w-full max-w-screen-xl mx-auto min-h-[2.5rem] sm:min-h-[3rem]">        {/* Gift Icon - Hidden on mobile, shown on larger screens */}
        <div className="hidden sm:flex w-6 h-6 flex-none">
          <img
            src="/images/landingpage/gift-icon.svg"
            alt={t('adsHeader.altGiftIcon')}
            className="w-full h-full animate-bounce"
          />
        </div>
       
        {/* Promotion Text */}
        <div className="text-center text-white font-poppins text-sm sm:text-base lg:text-lg leading-5 sm:leading-6">
          {/* Mobile Layout - Icon next to "Don't Miss Out" */}
          <div className="flex sm:hidden items-center justify-center gap-2">
            <div className="w-5 h-5 flex-none">
              <img
                src="/images/landingpage/gift-icon.svg"
                alt={t('adsHeader.altGiftIcon')}
                className="w-full h-full"
              />
            </div>
            <span className='font-bold'>{t('adsHeader.dontMissOut')}</span>
          </div>
          <div className="block sm:hidden mt-1">
            {t('adsHeader.promotion')}
          </div>
          
          {/* Desktop Layout - Original layout */}
          <div className="hidden sm:block">
            <span className='text-sm sm:text-base lg:text-base font-bold'>{t('adsHeader.dontMissOut')}</span>
            <span> — </span>
            <span className='text-sm sm:text-base lg:text-base'>{t('adsHeader.promotion')}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdsHeader2;