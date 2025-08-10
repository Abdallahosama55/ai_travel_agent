import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const BookDemoSection = () => {
  const { t ,i18n } = useTranslation('landing');
  const [formData, setFormData] = useState({
    name: '',
    workEmail: '',
    phoneNumber: '',
    companyName: '',
    companySize: '',
    companyWebsite: ''
  });
  
  const [selectedOptions, setSelectedOptions] = useState({
    buildTravelBrand: false,
    manageClientBookings: false,
    automateOperations: false,
    rankOnGoogle: false,
    sellTravelPackages: false,
    growSales: false,
    convertMoreLeads: false
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleOptionToggle = (option) => {
    setSelectedOptions(prevState => ({
      ...prevState,
      [option]: !prevState[option]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formData, selectedOptions);
  };

  return (
    <section id="book-demo" className="bg-transparent pt-10 md:pt-20 px-4 md:px-10 lg:px-16 xl:px-20 relative overflow-hidden pb-20">
      <div className="w-full max-w-[1440px] mx-auto flex flex-col lg:flex-row items-start gap-8 relative">
        {/* Left Column - Options */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6 z-10">
          <div className="flex flex-col gap-4">
            <h2 className="w-[60%] md:w-full text-2xl sm:text-3xl lg:text-4xl xl:text-4xl 2xl:text-4xl  font-semibold bg-gradient-to-b from-[#224A9A] to-[#1C3D80] bg-clip-text text-transparent leading-[1.5]">
              {t('bookDemoSection.title')} <span className="text-[#9c25a0]">{t('bookDemoSection.titleHighlight')}</span>
            </h2>
            <p className="text-gray-600 text-sm sm:text-base lg:text-base ">
              {t('bookDemoSection.subtitle')}
            </p>
          </div>

          <div className="mt-2">
            <h3 className="text-sm sm:text-base lg:text-base  font-medium text-gray-900 mb-4 ">
              {t('bookDemoSection.optionsTitle')}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Option 1 */}
              <div 
                className={`relative bg-[#B5E7EB] rounded-2xl p-6 flex flex-col items-center cursor-pointer transition-all ${selectedOptions.buildTravelBrand ? 'ring-2 ring-[#224A9A]' : ''}`}
                onClick={() => handleOptionToggle('buildTravelBrand')}
              >
                <div className={`w-6 h-6 absolute top-3 left-3 rounded  flex items-center justify-center ${selectedOptions.buildTravelBrand ? 'bg-[#224A9A]' : 'bg-white'}`}>
                  {selectedOptions.buildTravelBrand && (
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <img src="/images/landingpage/company-travel.png" alt="Travel Brand" className="w-16 h-10 mb-2" />
                <span className="text-center font-medium text-gray-900 pt-4">{t('bookDemoSection.options.buildTravelBrand')}</span>
              </div>

              {/* Option 2 */}
              <div 
                className={`relative bg-[#B5E7EB] rounded-2xl p-6 flex flex-col items-center cursor-pointer transition-all ${selectedOptions.manageClientBookings ? 'ring-2 ring-[#224A9A]' : ''}`}
                onClick={() => handleOptionToggle('manageClientBookings')}
              >
                <div className={`w-6 h-6 absolute top-3 left-3 rounded  flex items-center justify-center ${selectedOptions.manageClientBookings ? 'bg-[#224A9A]' : 'bg-white'}`}>
                  {selectedOptions.manageClientBookings && (
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <img src="/images/landingpage/global 1.png" alt="Client Bookings" className="w-10 h-10 mb-2" />
                <span className="text-center font-medium text-gray-900 pt-4">{t('bookDemoSection.options.manageClientBookings')}</span>
              </div>

              {/* Option 3 */}
              <div 
                className={`relative bg-[#B5E7EB] rounded-2xl p-6 flex flex-col items-center cursor-pointer transition-all ${selectedOptions.automateOperations ? 'ring-2 ring-[#224A9A]' : ''}`}
                onClick={() => handleOptionToggle('automateOperations')}
              >
                <div className={`w-6 h-6 absolute top-3 left-3 rounded  flex items-center justify-center ${selectedOptions.automateOperations ? 'bg-[#224A9A]' : 'bg-white'}`}>
                  {selectedOptions.automateOperations && (
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <span className="text-center font-medium text-gray-900 pt-4">{t('bookDemoSection.options.automateOperations')}</span>
              </div>

              {/* Option 4 */}
              <div 
                className={`relative bg-[#B5E7EB] rounded-2xl p-6 flex flex-col items-center cursor-pointer transition-all ${selectedOptions.rankOnGoogle ? 'ring-2 ring-[#224A9A]' : ''}`}
                onClick={() => handleOptionToggle('rankOnGoogle')}
              >
                <div className={`w-6 h-6 absolute top-3 left-3 rounded flex items-center justify-center ${selectedOptions.rankOnGoogle ? 'bg-[#224A9A]' : 'bg-white'}`}>
                  {selectedOptions.rankOnGoogle && (
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <span className="text-center font-medium text-gray-900 pt-4">{t('bookDemoSection.options.rankOnGoogle')}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
              {/* Option 5 */}
              <div 
                className={`relative bg-[#B5E7EB] rounded-2xl p-6 flex flex-col items-center cursor-pointer transition-all ${selectedOptions.sellTravelPackages ? 'ring-2 ring-[#224A9A]' : ''}`}
                onClick={() => handleOptionToggle('sellTravelPackages')}
              >
                <div className={`w-6 h-6 absolute top-3 left-3 rounded flex items-center justify-center ${selectedOptions.sellTravelPackages ? 'bg-[#224A9A]' : 'bg-white'}`}>
                  {selectedOptions.sellTravelPackages && (
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <span className="text-center font-medium text-gray-900 pt-4">{t('bookDemoSection.options.sellTravelPackages')}</span>
              </div>

              {/* Option 6 */}
              <div 
                className={`relative bg-[#B5E7EB] rounded-2xl p-6 flex flex-col items-center cursor-pointer transition-all ${selectedOptions.growSales ? 'ring-2 ring-[#224A9A]' : ''}`}
                onClick={() => handleOptionToggle('growSales')}
              >
                <div className={`w-6 h-6 absolute top-3 left-3 rounded border border-gray-300 flex items-center justify-center ${selectedOptions.growSales ? 'bg-[#224A9A]' : 'bg-white'}`}>
                  {selectedOptions.growSales && (
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <span className="text-center font-medium text-gray-900 pt-4">{t('bookDemoSection.options.growSales')}</span>
              </div>

              {/* Option 7 */}
              <div 
                className={`relative bg-[#B5E7EB] rounded-2xl p-6 flex flex-col items-center cursor-pointer transition-all ${selectedOptions.convertMoreLeads ? 'ring-2 ring-[#224A9A]' : ''}`}
                onClick={() => handleOptionToggle('convertMoreLeads')}
              >
                <div className={`w-6 h-6 absolute top-3 left-3 rounded  flex items-center justify-center ${selectedOptions.convertMoreLeads ? 'bg-[#224A9A]' : 'bg-white'}`}>
                  {selectedOptions.convertMoreLeads && (
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <span className="text-center font-medium text-gray-900 pt-4">{t('bookDemoSection.options.convertMoreLeads')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Contact Form */}
        <div className="w-full lg:w-1/2 z-10">
          <div className="bg-white rounded-2xl p-6 md:p-6">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                {t('bookDemoSection.form.title')}
              </h2>
              <p className="text-gray-600">
                {t('bookDemoSection.form.subtitle')}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="font-medium text-gray-900">{t('bookDemoSection.form.name')}</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder={t('bookDemoSection.form.namePlaceholder')}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#9C25A0] focus:border-transparent"
                  required
                />
              </div>

              {/* Work Email */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="workEmail" className="font-medium text-gray-900">{t('bookDemoSection.form.email')}</label>
                <input
                  type="email"
                  id="workEmail"
                  name="workEmail"
                  value={formData.workEmail}
                  onChange={handleInputChange}
                  placeholder={t('bookDemoSection.form.emailPlaceholder')}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#9C25A0] focus:border-transparent"
                  required
                />
              </div>

              {/* Phone Number */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="phoneNumber" className="font-medium text-gray-900 ">{t('bookDemoSection.form.phone')}</label>
                <div className="flex items-center rounded-xl border border-gray-300 overflow-hidden">
                  
                  <input
                    type="tel"
                    id="phoneNumber"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    placeholder={t('bookDemoSection.form.phonePlaceholder')}
                    className={`flex-1 justify-start  px-4 py-3 ${i18n.language === 'ar' ? 'text-right' : 'text-left'} border-none focus:ring-0`}
                    required
                  />
                </div>
              </div>

              {/* Company Name */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="companyName" className="font-medium text-gray-900">{t('bookDemoSection.form.company')}</label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  placeholder={t('bookDemoSection.form.companyPlaceholder')}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#9C25A0] focus:border-transparent"
                />
              </div>

              {/* Company Size */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="companySize" className="font-medium text-gray-900">{t('bookDemoSection.form.companySize')}</label>
                <div className="relative">
                  <select
                    id="companySize"
                    name="companySize"
                    value={formData.companySize}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#9C25A0] focus:border-transparent appearance-none bg-white pr-12 cursor-pointer"
                  >
                    <option value="" disabled>{t('bookDemoSection.form.companySizePlaceholder')}</option>
                    <option value="1:5">1:5</option>
                    <option value="10:50">10:50</option>
                    <option value="100:1000">100:1000</option>
                  </select>
                  {/* Custom Arrow */}
                  <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                    <svg 
                      className="w-5 h-5 text-[#9C25A0]" 
                      fill="currentColor" 
                      viewBox="0 0 20 20"
                    >
                      <path 
                        fillRule="evenodd" 
                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" 
                        clipRule="evenodd" 
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Company Website */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="companyWebsite" className="font-medium text-gray-900">{t('bookDemoSection.form.companyWebsite')}</label>
                <input
                  type="url"
                  id="companyWebsite"
                  name="companyWebsite"
                  value={formData.companyWebsite}
                  onChange={handleInputChange}
                  placeholder={t('bookDemoSection.form.companyWebsitePlaceholder')}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#9C25A0] focus:border-transparent"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="cursor-pointer w-full bg-[#9C25A0] text-white font-semibold py-3 px-6 rounded-full hover:bg-opacity-90 transition-all"
              >
                {t('bookDemoSection.form.submitButton')}
              </button>

              {/* Contact Details */}
<div className="flex flex-col md:flex-row gap-6 pt-4 text-sm">
 <div className="flex items-center gap-2">
   <img src="/images/landingpage/location.png" alt="Location" className="w-5 h-5" />
   <span className="text-gray-900 whitespace-nowrap">{t('bookDemoSection.contact.address')}</span>
 </div>
 <div className="flex items-center gap-2">
   <img src="/images/landingpage/sms.png" alt="Email" className="w-5 h-5" />
   <span className="text-gray-900 whitespace-nowrap">{t('bookDemoSection.contact.email')}</span>
 </div>
 <div className="flex items-center gap-2">
   <img src="/images/landingpage/call.png" alt="Phone" className="w-5 h-5" />
   <span className="text-gray-900 whitespace-nowrap">{t('bookDemoSection.contact.phone')}</span>
 </div>
</div>
            </form>
          </div>
        </div>

        {/* Decorative Plane */}
        <div className={`absolute left-[30%] -bottom-20 w-[300px] md:w-[400px] lg:w-[532px] opacity-90 transform rotate-[8.79deg] z-0 pointer-events-none hidden lg:block ${i18n.language === 'ar' ? 'scale-x-[-1]' : ''}`}>
          <img src="/images/landingpage/travel-built-plane.png" alt="Decorative Plane" className="w-full h-auto" />
        </div>
      </div>
    </section>
  );
};

export default BookDemoSection;