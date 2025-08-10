import React, { useState, useEffect, useRef, useCallback } from 'react';
import Flag from 'react-world-flags';
import { fetchFilteredCountries, getCountryCode } from '../../utils/countryUtils';
import { debounce } from 'lodash';


const CountryDropdown = ({ value, onChange, placeholder, autoFetch = true }) => {
  const [inputValue, setInputValue] = useState(value || '');
  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(autoFetch);
  const [availableCountries, setAvailableCountries] = useState([]);
  const dropdownRef = useRef(null);
  
  useEffect(() => {
    if (!autoFetch) return;
    setIsLoading(false);
  }, [autoFetch]);
  
  useEffect(() => {
    setInputValue(value || '');
  }, [value]);
  
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  useEffect(() => {
    if (!availableCountries || availableCountries.length === 0) {
      setSuggestions([]);
      return;
    }
    
    if (!inputValue.trim()) {
      setSuggestions([]);
      return;
    }
    
    const query = inputValue.toLowerCase().trim();
    
    const matchingCountries = availableCountries
      .filter(country => country.name.toLowerCase().includes(query))
      .map(country => ({ 
        type: 'country',
        name: country.name,
        code: country.code || getCountryCode(country.name),
        originalName: country.originalName || country.name
      }));
    
    const matchingCities = [];
    availableCountries.forEach(country => {
      if (country.cities && country.cities.length) {
        const filteredCities = country.cities.filter(city => 
          city.toLowerCase().includes(query)
        );
        
        filteredCities.forEach(city => {
          // Get country code for this city's country
          const countryCode = country.code || getCountryCode(country.name);
          
          matchingCities.push({
            type: 'city',
            name: city,
            country: country.name,
            countryCode: countryCode,
            originalName: city
          });
        });
      }
    });
    
    const uniqueSuggestions = new Map();
    
    matchingCountries.forEach(country => {
      const key = `country-${country.name}`;
      uniqueSuggestions.set(key, country);
    });
    
    matchingCities.forEach(city => {
      const key = `${city.type}-${city.name}-${city.country}`;
      uniqueSuggestions.set(key, city);
    });
    
    const allSuggestions = Array.from(uniqueSuggestions.values())
      .sort((a, b) => {
        if (a.name.toLowerCase() === query) return -1;
        if (b.name.toLowerCase() === query) return 1;
        
        // Countries first, then cities
        if (a.type === 'country' && b.type === 'city') return -1;
        if (a.type === 'city' && b.type === 'country') return 1;
        
        if (a.name.toLowerCase().startsWith(query) && !b.name.toLowerCase().startsWith(query)) return -1;
        if (!a.name.toLowerCase().startsWith(query) && b.name.toLowerCase().startsWith(query)) return 1;
        
        return a.name.localeCompare(b.name);
      })
      .slice(0, 15); 
    
    setSuggestions(allSuggestions);
  }, [inputValue, availableCountries]);

  const handleInputChange = (e) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    
    if (!isOpen && newValue.trim() !== '') {
      setIsOpen(true);
    }
    
    if (newValue.trim().length >= 1) {
      debouncedLoadCountriesData(newValue.trim());
    } else if (newValue.trim() === '') {
      loadCountriesData("");
    }
    
    if (onChange) {
      onChange(newValue);
    }
  };

  const loadCountriesData = useCallback(async (query = "") => {
    if (isLoading) return;
    
    setIsLoading(true);
    try {
      const apiCountries = await fetchFilteredCountries(query, true);
      if (apiCountries && apiCountries.length > 0) {
        setAvailableCountries(apiCountries);
      } else {
        setAvailableCountries([]);
      }
    } catch (error) {
      console.error('Error loading countries data:', error);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);
  
  const debouncedLoadCountriesData = useCallback((query) => {
    const handler = debounce((q) => {
      loadCountriesData(q);
    }, 300);
    
    handler(query);
    
    return handler;
  }, [loadCountriesData]);
  
  useEffect(() => {
    return () => {
      if (debouncedLoadCountriesData && debouncedLoadCountriesData.cancel) {
        debouncedLoadCountriesData.cancel();
      }
    };
  }, [debouncedLoadCountriesData]);

  const handleSuggestionClick = (suggestion) => {
    const displayName = suggestion.originalName || suggestion.name;
    
    setInputValue(displayName);
    setIsOpen(false);
    
    if (onChange) {
      onChange(displayName);
    }
  };

  return (
    <div className="relative w-full" ref={dropdownRef}>
      {/* Input field */}
      <div className="flex flex-row items-center px-4 py-3 gap-2 w-full bg-white rounded-lg border border-[rgba(0,0,0,0.1)] focus-within:border-[#A126A6]">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z" stroke="rgba(0,0,0,0.4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M22 22L20 20" stroke="rgba(0,0,0,0.4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        
        <input
          type="text"
          className="flex-1 text-base text-[rgba(0,0,0,0.88)] outline-none"
          placeholder={placeholder || "Enter country or city"}
          value={inputValue}
          onChange={handleInputChange}
          onFocus={() => setIsOpen(true)}
        />
        
        {isLoading ? (
          <div className="w-5 h-5 border-t-2 border-b-2 border-gray-500 rounded-full animate-spin"></div>
        ) : inputValue ? (
          <button 
            onClick={() => {
              setInputValue('');
              onChange('');
              setIsOpen(false);
            }}
            className="text-[rgba(0,0,0,0.4)] hover:text-[rgba(0,0,0,0.6)]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        ) : null}
      </div>
      
      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white rounded-lg shadow-lg border border-[rgba(0,0,0,0.1)] max-h-60 overflow-y-auto">
              {isLoading ? (
            <div className="flex items-center justify-center p-4">
              <div className="w-6 h-6 border-t-2 border-b-2 border-[#163A8E] rounded-full animate-spin mr-2"></div>
              <span className="text-gray-500">Loading...</span>
            </div>
          ) : suggestions.length > 0 ? (
            suggestions.map((suggestion, index) => (
              <div 
                key={`${suggestion.type}-${suggestion.name}-${index}`}
                className="flex items-center px-4 py-2 hover:bg-[rgba(22,58,142,0.05)] cursor-pointer border-b border-[rgba(0,0,0,0.05)] last:border-0"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                
                {suggestion.type === 'city' && (
                  <div className="flex items-center">
                    <div className="w-6 h-4 mr-3 overflow-hidden">
                      <Flag code={suggestion.countryCode} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex flex-col">
                      <span>{suggestion.name}</span>
                      <span className="text-xs text-gray-500">{suggestion.country}</span>
                    </div>
                  </div>
                )}
                
                {suggestion.type === 'country' && (
                  <div className="flex items-center">
                    <div className="w-6 h-4 mr-3 overflow-hidden">
                      <Flag code={suggestion.code} className="h-full w-full object-cover" />
                    </div>
                    <span>{suggestion.name}</span>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="p-4 text-center text-gray-500">
              No matching countries or cities found
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CountryDropdown;
