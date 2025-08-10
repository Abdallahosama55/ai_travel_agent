import axios from 'axios';

const CACHE_DURATION = 5 * 60 * 1000; // 5
let searchCache = {
  queries: {},
  timestamp: null
};


export const searchDestinations = async (query, forceRefresh = false) => {
  if (!query || query.trim().length < 2) {
    return { data: [], error: null };
  }
  
  const normalizedQuery = query.trim().toLowerCase();
  
  const now = new Date().getTime();
  if (
    !forceRefresh &&
    searchCache.timestamp &&
    now - searchCache.timestamp < CACHE_DURATION &&
    searchCache.queries[normalizedQuery]
  ) {
    console.log('Returning search results from cache for:', normalizedQuery);
    return searchCache.queries[normalizedQuery];
  }
  
  try {
    const response = await axios.get(`https://elastic.vbooking.io/api/v7/common/search?search=${encodeURIComponent(normalizedQuery)}`, {
      timeout: 8000 
    });
    
    const results = processSearchResults(response.data);
    
    if (!searchCache.timestamp) {
      searchCache = {
        queries: {},
        timestamp: now
      };
    }
    
    searchCache.queries[normalizedQuery] = { 
      data: results, 
      error: null 
    };
    
    return { data: results, error: null };
  } catch (error) {
    console.error('Error searching destinations:', error);
    return {
      data: [],
      error: error.message || 'An error occurred while searching'
    };
  }
};


const processSearchResults = (rawData) => {
  try {
    if (!rawData || !rawData.response || !rawData.response.hits || !rawData.response.hits.hits) {
      console.warn('Unexpected API response structure:', rawData);
      return [];
    }
    
    const hits = rawData.response.hits.hits;
    if (!Array.isArray(hits) || hits.length === 0) return [];
    
    return hits.map(hit => {
      const source = hit._source;
      
      if (!source) return null;
      
      const type = getItemTypeFromApiResult(source, hit._index);
      const id = source.id || hit._id;
      const innerKey = source.innerKey || '';
      const destinationUrl = generateDestinationUrl(type, id, innerKey, hit._index);
      
      return {
        id: id,
        responseId: id,
        innerKey: innerKey,
        name: source.name || 'Unknown',
        type: type,
        location: getLocationFromApiResult(source),
        rating: source.rating || 0,
        image: source.picture || '/images/explore-imgs/placeholder.jpg',
        destinationUrl: destinationUrl,
        _index: hit._index
      };
    }).filter(item => item !== null);
  } catch (error) {
    console.error('Error processing search results:', error);
    return [];
  }
};

const getItemTypeFromApiResult = (source, indexType) => {
  if (source.type) return formatItemType(source.type);
  
  switch (indexType) {
    case 'attraction':
      return 'Attraction';
    case 'hotel':
      return 'Hotel';
    case 'restaurant':
      return 'Restaurant';
    case 'destination':
      return 'Destination';
    default:
      if (indexType.includes('hotel') || source.stars || source.rooms) return 'Hotel';
      if (indexType.includes('food') || indexType.includes('restaurant')) return 'Restaurant';
      if (indexType.includes('tour') || indexType.includes('attraction')) return 'Attraction';
      return 'Article';
  }
};

const formatItemType = (type) => {
  if (!type) return 'Destination';
  
  type = type.toLowerCase();
  if (type === 'tour' || type === 'daytrip' || type === 'outdoor') return 'Attraction';
  
  return type.charAt(0).toUpperCase() + type.slice(1);
};


const getLocationFromApiResult = (source) => {
  if (!source) return '';
  
  if (source.city && source.country) {
    return `${source.city}, ${source.country}`;
  }
  
  if (source.city) return source.city;
  if (source.country) return source.country;
  
  return '';
};


const generateDestinationUrl = (type, id, innerKey, indexType) => {
  if (!id) return '#';
  
  const baseUrl = 'https://vbooking.io';
  
  if (indexType === 'destination' || type === 'Destination') {
    return `${baseUrl}/${id}/destination`;
  }
  
  let urlType = '';
  
  switch (type) {
    case 'Hotel':
      urlType = 'hotel';
      break;
    case 'Restaurant':
      urlType = 'restaurant';
      break;
    case 'Attraction':
      urlType = 'attraction';
      break;
    default:
      if (indexType) {
        urlType = indexType.toLowerCase();
      } else {
        urlType = 'attraction'; 
      }
  }
  
  if (innerKey) {
    return `${baseUrl}/${urlType}/${innerKey}?id=${id}`;
  }
  
  return `${baseUrl}/${urlType}/${id}`;
};

export const clearSearchCache = () => {
  searchCache = {
    queries: {},
    timestamp: null
  };
  console.log('Search cache cleared');
};
