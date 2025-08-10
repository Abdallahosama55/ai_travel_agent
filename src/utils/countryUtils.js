import axios from 'axios';
import { COUNTRY_NAME_TO_CODE } from '../data/countryCodesData';


let apiCountriesCache = {
  countries: null,
  timestamp: null,
  query: null
};


export const getCountryCode = (countryName) => {
  if (!countryName) return 'UNKNOWN';
  
  const code = COUNTRY_NAME_TO_CODE[countryName];
  if (code) return code;
  
  const greekRegions = [
    'Crete', 'Attica', 'Peloponnese', 'Dodecanese', 'Ionian Islands', 
    'Thessaly', 'Macedonia', 'Epirus', 'Thrace', 'Aegean Islands'
  ];
  
  if (greekRegions.includes(countryName)) {
    return 'GR';
  }
  
  const countryNameLower = countryName.toLowerCase();
  for (const [name, code] of Object.entries(COUNTRY_NAME_TO_CODE)) {
    if (name.toLowerCase().includes(countryNameLower) || 
        countryNameLower.includes(name.toLowerCase())) {
      return code;
    }
  }
  
  return 'UN';
};


const extractCountriesAndCities = (apiResponse) => {
  try {
    if (!apiResponse || !apiResponse.response || !apiResponse.response.hits || !apiResponse.response.hits.hits) {
      return { countries: new Set(), cities: new Map() };
    }

    const hits = apiResponse.response.hits.hits;
    const uniqueCountries = new Set();
    const citiesMap = new Map();

    hits.forEach(hit => {
      const source = hit._source;
      if (!source) return;

      if (source.country) {
        uniqueCountries.add(source.country);
      }
      
      if (source.innerKey) {
        const parts = source.innerKey.split(',');
        if (parts.length === 2) {
          const cityName = parts[0];
          const countryName = parts[1];
          
          uniqueCountries.add(countryName);
          
          if (!citiesMap.has(countryName)) {
            citiesMap.set(countryName, new Set());
          }
          citiesMap.get(countryName).add(cityName);
        }
      }
      
      if (source.name) {
        
        if (source.country && source.name !== source.country) {
          if (!citiesMap.has(source.country)) {
            citiesMap.set(source.country, new Set());
          }
          citiesMap.get(source.country).add(source.name);
        }
      }
    });

    return {
      countries: uniqueCountries,
      cities: citiesMap
    };
  } catch (error) {
    console.error('Error extracting countries and cities:', error);
    return { countries: new Set(), cities: new Map() };
  }
};




export const fetchFilteredCountries = async (query = "", forceRefresh = false) => {
  const now = Date.now();
  if (
    !forceRefresh && 
    apiCountriesCache.countries && 
    apiCountriesCache.timestamp && 
    now - apiCountriesCache.timestamp < 3600000 &&
    apiCountriesCache.query === query
  ) {
    return apiCountriesCache.countries;
  }
  
  try {
    const response = await axios.get(`https://elastic.vbooking.io/api/v7/common/search?indexName=destination&search=${encodeURIComponent(query)}`, {
      timeout: 8000
    });
    
    const { countries, cities } = extractCountriesAndCities(response.data);
    
    const apiCountries = [];
    
    countries.forEach(countryName => {
      const countryCode = getCountryCode(countryName);
      
      const apiCities = cities.get(countryName) || new Set();
      const citiesList = Array.from(apiCities).sort();
      
      apiCountries.push({
        name: countryName,
        code: countryCode,
        cities: citiesList,
        originalName: countryName 
      });
    });
    
    apiCountriesCache = {
      countries: apiCountries,
      timestamp: now,
      query
    };
    
    return apiCountries;
  } catch (error) {
    console.error('Error fetching filtered countries:', error);
    return [];
  }
};



export const clearCountriesCache = () => {
  apiCountriesCache = {
    countries: null,
    timestamp: null,
    query: null
  };
};
