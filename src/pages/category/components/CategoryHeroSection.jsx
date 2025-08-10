import React, { useState } from 'react';

const CategoryHeroSection = ({ title, description, backgroundImage }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="w-screen min-h-[400px] sm:min-h-[500px] md:min-h-[550px] relative overflow-hidden">
      <img
        src={backgroundImage || "/images/explore-imgs/explore-hero.svg"}
        alt={`${title} Background`}
        className="w-full h-full object-cover absolute inset-0"
      />
      
      <div className="w-full h-full relative z-10 flex flex-col items-center pt-8 sm:pt-12 md:pt-12 lg:pt-16 pb-16 sm:pb-20 md:pb-24 lg:pb-32 px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="flex flex-col items-center w-full max-w-[1350px] gap-4 sm:gap-5 md:gap-6 lg:gap-8 ">
          <div className="flex flex-col items-center gap-2 sm:gap-3 md:gap-4 text-center w-full">
            <h1 className="w-full text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight tracking-tight">
              {title}
            </h1>
            
            <p className="text-sm sm:text-base md:text-base font-medium text-white max-w-full sm:max-w-[500px] md:max-w-[600px] lg:max-w-[700px] text-center px-2">
              {description}
            </p>
          </div>
          
          <div className="flex flex-row items-center px-3 sm:px-4 py-1 sm:py-1 gap-2 w-full max-w-[90%] sm:max-w-[80%] md:max-w-[70%] lg:max-w-[500px] bg-white rounded-lg">
            <img
              src="/images/icons/search.svg"
              alt="Search Icon"
              className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0"
            />
            
            <input
              type="text"
              placeholder={`Search in ${title}...`}
              className="flex-1 text-sm sm:text-base text-[rgba(0,0,0,0.88)] outline-none py-2"
              value={searchQuery}
              onChange={handleSearchChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryHeroSection;
