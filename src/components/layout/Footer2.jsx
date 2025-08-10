import React from 'react';
import { useTranslation } from 'react-i18next';

const Footer2 = () => {
  const { t } = useTranslation('landing');
  return (
    <footer className="relative w-full">
      {/* Main footer section (blue gradient) */}
      <div className="flex flex-col items-start py-10 md:py-16 gap-8 w-full bg-gradient-to-b from-[#224A9A] to-[#1C3D80]">
        <div className="w-full max-w-[1440px] mx-auto px-4 ">
          {/* Logo Section */}
          <div className="flex flex-row items-center gap-4 ">
            {/* Logo - Left aligned on mobile, desktop */}
        <div className="flex justify-start mb-8">
          <img 
            src="/images/logo/whiteLogo.svg" 
            alt={t('footer.logoAlt')} 
            className="h-8 sm:h-[50px] sm:w-[50px]"
          />
        </div>
           
          </div>

          {/* Footer Columns */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-8">
            {/* Column 1: Our Technology */}
            <div className="flex flex-col items-start">
              <h3 className="text-white font-bold text-base mb-4">{t('footer.columns.technology.title')}</h3>
              <ul className="flex flex-col gap-2">
                {t('footer.columns.technology.links', { returnObjects: true }).map((link, index) => (
                  <li key={`tech-${index}`}>
                    <a href="#" className="text-white text-sm hover:opacity-80">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Our Product */}
            <div className="flex flex-col items-start">
              <h3 className="text-white font-bold text-base mb-4">{t('footer.columns.product.title')}</h3>
              <ul className="flex flex-col gap-2">
                {t('footer.columns.product.links', { returnObjects: true }).map((link, index) => (
                  <li key={`product-${index}`}>
                    <a href="#" className="text-white text-sm hover:opacity-80">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Our community */}
            <div className="flex flex-col items-start">
              <h3 className="text-white font-bold text-base mb-4">{t('footer.columns.community.title')}</h3>
              <ul className="flex flex-col gap-2">
                {t('footer.columns.community.links', { returnObjects: true }).map((link, index) => (
                  <li key={`community-${index}`}>
                    <a href="#" className="text-white text-sm hover:opacity-80">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Business with us */}
            <div className="flex flex-col items-start">
              <h3 className="text-white font-bold text-base mb-4">{t('footer.columns.business1.title')}</h3>
              <ul className="flex flex-col gap-2">
                {t('footer.columns.business1.links', { returnObjects: true }).map((link, index) => (
                  <li key={`business1-${index}`}>
                    <a href="#" className="text-white text-sm hover:opacity-80">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 5: Business with us (second) */}
            <div className="flex flex-col items-start">
              <h3 className="text-white font-bold text-base mb-4">{t('footer.columns.business2.title')}</h3>
              <ul className="flex flex-col gap-2">
                {t('footer.columns.business2.links', { returnObjects: true }).map((link, index) => (
                  <li key={`business2-${index}`}>
                    <a href="#" className="text-white text-sm hover:opacity-80">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 6: Business with us (third) */}
            <div className="flex flex-col items-start">
              <h3 className="text-white font-bold text-base mb-4">{t('footer.columns.business3.title')}</h3>
              <ul className="flex flex-col gap-2">
                {t('footer.columns.business3.links', { returnObjects: true }).map((link, index) => (
                  <li key={`business3-${index}`}>
                    <a href="#" className="text-white text-sm hover:opacity-80">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Connect with us & Social media */}
          <div className="flex flex-col md:flex-row gap-4 justify-end items-center">
            <div className="flex items-center gap-4 mb-4 md:mb-0">
              <span className="text-white">{t('footer.social.connectText')}</span>
              <div className="flex gap-2">
               
                <a href="https://www.facebook.com/profile.php?id=61577249168018" target="_blank" className="text-white hover:opacity-80">
                  <img src="/images/icons/facebook.svg" alt={t('footer.social.facebook')} className="w-6 h-6" />
                </a>
                <a href="https://www.instagram.com/turbobookingengine/" target="_blank" className="text-white hover:opacity-80">
                  <img src="/images/icons/instagram.svg" alt={t('footer.social.instagram')} className="w-6 h-6" />
                </a>
                <a href="https://www.tiktok.com/@turbobookingengine?lang=en" target="_blank" className="text-white hover:opacity-80">
                  <img src="/images/icons/tiktok-white.svg" alt={t('footer.social.tiktok')} className="w-6 h-6" />
                </a>
                
              </div>
            </div>

          
          </div>
        </div>
      </div>

      {/* Footer Bottom Section */}
      <div className="flex flex-col items-start py-6 bg-[#1C3D80]">
        <div className="w-full max-w-[1440px] mx-auto px-4 ">
          {/* Awards and Trust */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-4">
            <span className="text-white text-sm">{t('footer.bottom.awards')}</span>
            <div className="hidden md:block h-[18px] w-px bg-white/20"></div>
            <span className="text-white text-sm">{t('footer.bottom.trusted')}</span>
            <div className="hidden md:block h-[18px] w-px bg-white/20"></div>
            <span className="text-white text-sm">{t('footer.bottom.payments')}</span>
            <div className="flex items-center gap-2">
              <div className="bg-white rounded p-1 h-6">
                <img src="/images/icons/mastercard.svg" alt={t('footer.bottom.mastercard')} className="h-full" />
              </div>
              <div className="bg-white rounded p-1 h-6">
                <img src="/images/icons/visa.svg" alt={t('footer.bottom.visa')} className="h-full" />
              </div>
              <div className="bg-white rounded p-1 h-6">
                <img src="/images/icons/paypal.svg" alt={t('footer.bottom.paypal')} className="h-full" />
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-4">
            <span className="text-white text-sm">{t('footer.bottom.copyright')}</span>
            <div className="hidden md:block h-[18px] w-px bg-white/20"></div>
            <span className="text-white text-sm">{t('footer.bottom.poweredBy')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer2;
