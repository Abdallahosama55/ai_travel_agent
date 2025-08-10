import React from "react";
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation('common');
  const footerContent = t('footer', { returnObjects: true });

  return (
    <footer className="bg-[#004AAD] text-white pt-6 sm:pt-8 mt-12 sm:mt-16 md:mt-20">
      {/* Main Footer Content */}
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-32 max-w-[1400px] mx-auto">
        {/* Logo - Left aligned on mobile, desktop */}
        <div className="flex justify-start mb-8">
          <img 
            src="/images/logo/LOGO.png" 
            alt="VBooking Logo" 
            className="h-8 sm:h-10"
          />
        </div>
        
        {/* Navigation Sections - Grid for responsive layout */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-4 mb-10">

          {/* Column 1: Resources */}
          <div className="col-span-1">
            <h3 className="font-medium text-base mb-3">{footerContent.resources}</h3>
            <ul className="flex flex-col gap-2">
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.resourcesBlog}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.resourcesFAQs}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.resourcesPress}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.resourcesPrivacyPolicy}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.resourcesCaseStudy}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.resourcesTermsOfUse}</a></li>
            </ul>
          </div>

          {/* Column 2: Explore */}
          <div className="col-span-1">
            <h3 className="font-medium text-base mb-3">{footerContent.explore}</h3>
            <ul className="flex flex-col gap-2">
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.exploreDestinations}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.exploreHotels}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.exploreHolidayPackage}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.exploreRestaurants}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.exploreHomeRental}</a></li>
              <li className="hidden sm:block"><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.exploreTravelDeal}</a></li>
              <li className="hidden sm:block"><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.exploreToursAttraction}</a></li>
              <li className="hidden sm:block"><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.exploreCarRental}</a></li>
            </ul>
          </div>

          {/* Column 3: Do Business */}
          <div className="col-span-1">
            <h3 className="font-medium text-base mb-3">{footerContent.business}</h3>
            <ul className="flex flex-col gap-2">
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.businessListYourProperty}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.businessClaimYourBusiness}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.businessVB2BTravelSuite}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.businessTravelExpertProgram}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.businessAgentPortalLogin}</a></li>
            </ul>
          </div>

          {/* Column 4: Our Community */}
          <div className="col-span-1 hidden md:block">
            <h3 className="font-medium text-base mb-3">{footerContent.community}</h3>
            <ul className="flex flex-col gap-2">
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.communityJoinAsTraveler}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.communityAcademy}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.communityMoments}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.communityVBookingHub}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.communityFindTravelExpert}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.communityMemberset}</a></li>
            </ul>
          </div>

          {/* Column 5: Contact */}
          <div className="col-span-1 hidden md:block">
            <h3 className="font-medium text-base mb-3">{footerContent.contact}</h3>
            <ul className="flex flex-col gap-2">
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.contactAboutUs}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.contactContactUs}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.contactEnquiries}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.contactInvestorRelations}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.contactPartnerWithUs}</a></li>
              <li><a href="#" className="text-white hover:opacity-80 text-sm no-underline">{footerContent.contactEmail}</a></li>
            </ul>
          </div>
        </div>

        {/* Connect with us section */}
        <div className="flex flex-col sm:flex-row justify-center sm:justify-end items-center gap-4 mb-8">
          <p className="text-sm">{footerContent.connect}</p>
          {/* Social Icons */}
          <div className="flex space-x-4 justify-center">
            <a href="#" className="text-white hover:opacity-80">
              <img src="/images/icons/linkedin.svg" alt="LinkedIn" className="w-5 sm:w-6" />
            </a>
            <a href="#" className="text-white hover:opacity-80">
              <img src="/images/icons/facebook.svg" alt="Facebook" className="w-5 sm:w-6" />
            </a>
            <a href="#" className="text-white hover:opacity-80">
              <img src="/images/icons/instagram.svg" alt="Instagram" className="w-5 sm:w-6" />
            </a>
            <a href="#" className="text-white hover:opacity-80">
              <img src="/images/icons/x.svg" alt="X" className="w-5 sm:w-6" />
            </a>
          </div>
          {/* USD Currency Selector */}
          <div>
            <button className="bg-white text-gray-700 rounded-md py-1 px-3 text-xs sm:text-sm flex items-center">
              <span>$ USD</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="currentColor" className="ml-1" viewBox="0 0 16 16">
                <path fillRule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#003A89] py-4">
        <div className="container mx-auto px-4 sm:px-8">
          <div className="flex flex-col items-center gap-4">
            {/* Awards, Trust and Payments */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6 items-center justify-center text-center">
              <div className="text-xs sm:text-sm text-white">
                {footerContent.awards}
              </div>

              <div className="text-xs sm:text-sm text-white">
                {footerContent.trusted}
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-2">
                <span className="text-xs sm:text-sm text-white">{footerContent.payments}</span>
                {/* Payment Icons */}
                <div className="flex space-x-3">
                  <img src="/images/icons/mastercard.svg" alt="Mastercard" className="h-5 sm:h-6" />
                  <img src="/images/icons/visa.svg" alt="Visa" className="h-5 sm:h-6" />
                  <img src="/images/icons/paypal.svg" alt="PayPal" className="h-5 sm:h-6" />
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="text-[10px] sm:text-xs text-white text-center">
              {footerContent.copyright}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
