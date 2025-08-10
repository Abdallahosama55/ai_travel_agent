import React, { useState, useEffect, useRef } from 'react';
import { searchDestinations } from '../../../services/exploresearchservice';
import SearchDropdown from './SearchDropdown';
import { useNavigate } from 'react-router-dom';
import { getTextDirection, getDirectionalClasses } from '../../../utils/textUtils';

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const searchRef = useRef(null);
  const navigate = useNavigate();
  const searchTimerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (searchTimerRef.current) {
      clearTimeout(searchTimerRef.current);
    }

    if (!searchQuery.trim()) {
      setSearchResults([]);
      setShowDropdown(false);
      return;
    }

    searchTimerRef.current = setTimeout(async () => {
      try {
        setIsLoading(true);
        const { data, error } = await searchDestinations(searchQuery);
        
        if (error) {
          console.error('Error searching:', error);
          setErrorMessage('An error occurred during search');
        } else {
          setSearchResults(data);
          setShowDropdown(true);
        }
      } catch (err) {
        console.error('Error during search:', err);
        setErrorMessage('Unexpected error during search');
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => {
      if (searchTimerRef.current) {
        clearTimeout(searchTimerRef.current);
      }
    };
  }, [searchQuery]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    if (e.target.value.trim()) {
      setShowDropdown(true);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    
    if (searchResults.length > 0 && showDropdown) {
      navigate(`/article/${searchResults[0].responseId}`);
      setShowDropdown(false);
    }
  };

  return (
    <div className="w-screen min-h-[500px] sm:min-h-[600px] md:min-h-[700px] lg:min-h-[800px] relative overflow-hidden">
      <img
        src="/images/explore-imgs/explore-hero.svg"
        alt="Travel Exploration Background"
        className="w-full h-full object-cover absolute inset-0"
      />
      
      <div className="w-full h-full relative z-10 flex flex-col items-center pt-8 sm:pt-12 md:pt-12 lg:pt-16 pb-16 sm:pb-20 md:pb-24 lg:pb-32 px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="flex flex-col items-center w-full max-w-[1350px] gap-4 sm:gap-5 md:gap-6 lg:gap-8 ">
          <div className="flex flex-col items-center gap-2 sm:gap-3 md:gap-4 text-center w-full">
            <h1 
              className="w-full text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight tracking-tight"
              dir={getTextDirection("Discover Travel Guides, Tips & Experiences")}
            >
              Discover Travel Guides, Tips & Experiences
            </h1>
            
            <p 
              className="text-sm sm:text-base md:text-base font-medium text-white max-w-full sm:max-w-[500px] md:max-w-[600px] lg:max-w-[700px] text-center px-2"
              dir={getTextDirection("Curated articles to inspire your next journey")}
            >
              Curated articles to inspire your next journey - whether you're exploring Hidden Gems in Europe, Bustling Cities in Asia, Serene Landscapes in Africa, or Cultural Treasures in the Arab world and beyond
            </p>
          </div>
          
          <div ref={searchRef} className="relative w-full max-w-[90%] sm:max-w-[80%] md:max-w-[70%] lg:max-w-[500px]">
            <form onSubmit={handleSearchSubmit} className="flex flex-row items-center px-3 sm:px-4 py-1 sm:py-1 gap-2 w-full bg-white rounded-lg">
              <img
                src="/images/icons/search.svg"
                alt="Search Icon"
                className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0"
              />
              
              <input
                dir="auto"
                type="text"
                placeholder="Search destinations, experiences, or tips..."
                className={getDirectionalClasses(
                  "flex-1 text-sm sm:text-base text-[rgba(0,0,0,0.88)] outline-none py-2", 
                  searchQuery, 
                  "text-right")}
                value={searchQuery}
                onChange={handleSearchChange}
                onClick={() => searchQuery.trim() && setShowDropdown(true)}
              />
              
              {isLoading && (
                <div className="w-5 h-5 border-t-2 border-b-2 border-gray-900 rounded-full animate-spin"></div>
              )}
              
              {errorMessage && !isLoading && (
                <div className="text-xs text-red-500 ml-2">{errorMessage}</div>
              )}
            </form>
            
            <SearchDropdown 
              results={searchResults} 
              isVisible={showDropdown && searchQuery.trim().length > 0}
              maxHeight={400}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
