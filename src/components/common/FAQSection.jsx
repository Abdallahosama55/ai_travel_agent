import React, { useState } from 'react';
import { getTextDirection } from '../../utils/textUtils';

const FAQSection = ({ faqItems }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (!faqItems || faqItems.length === 0) {
    return (
      <section className="flex flex-col items-center w-full mx-auto h-auto max-w-[1400px] px-4 sm:px-8 md:px-10 lg:px-12 py-6 lg:py-16 bg-[#003f8a] shadow-md rounded-lg sm:rounded-xl md:rounded-2xl">
        <h2 className="w-full text-center font-bold text-white mb-6 sm:mb-8 md:mb-10 text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight tracking-wide">
          Frequently Asked Questions
        </h2>
        <p className="text-white">No FAQs available at the moment.</p>
      </section>
    );
  }

  return (
    <section className="flex flex-col items-center w-full mx-auto h-100% max-w-[1400px] px-4 sm:px-8 md:px-10 lg:px-12 py-6 lg:py-16 bg-[#003f8a] shadow-md rounded-lg sm:rounded-xl md:rounded-2xl">
      {/* Title */}
      <h2 className="w-full text-center font-bold text-white mb-6 sm:mb-8 md:mb-10 text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight tracking-wide">
        Frequently Asked Questions
      </h2>
     
      {/* FAQ Container */}
      <div className="flex flex-col w-full self-stretch space-y-4 sm:space-y-5 md:space-y-6">
        {faqItems.map((item, index) => (
          <div
            key={index}
            className={`flex flex-col sm:flex-row justify-between items-start bg-white rounded-lg sm:rounded-xl w-full cursor-pointer p-4 sm:p-5 md:p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 ease-in-out ${openIndex === index ? 'shadow-md' : ''}`}
            onClick={() => toggleFAQ(index)}
            dir={getTextDirection(item.question)}

          >
            {/* Question and Answer Container */}
            <div className="flex flex-col w-full ">
              {/* Question */}
              <div className="flex justify-between items-center w-full">
                <h3 className="font-semibold text-sm sm:text-base md:text-lg text-black leading-tight sm:leading-snug">
                  {item.question}
                </h3>
                {/* Plus/Minus Icon for Mobile */}
                <div className="flex sm:hidden justify-center items-center w-6 h-6 flex-shrink-0 ml-2 transition-transform duration-300 ease-in-out">
                  <svg
                    className={`transform transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect x="3" y="11" width="18" height="2" rx="1" fill="#000000" />
                    {openIndex !== index && (
                      <rect x="11" y="3" width="2" height="18" rx="1" fill="#000000" />
                    )}
                  </svg>
                </div>
              </div>
             
              {/* Answer with smooth height transition */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 mt-3 sm:mt-4' : 'max-h-0'}`}
              >
                <p className="text-xs sm:text-sm md:text-base font-normal text-gray-600 leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
           
            {/* Plus/Minus Icon for Desktop */}
            <div className="hidden sm:flex justify-center items-center w-6 h-6 flex-shrink-0 transition-transform duration-300 ease-in-out">
              <svg
                className={`transform transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="3" y="11" width="18" height="2" rx="1" fill="#000000" />
                {openIndex !== index && (
                  <rect x="11" y="3" width="2" height="18" rx="1" fill="#000000" />
                )}
              </svg>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;