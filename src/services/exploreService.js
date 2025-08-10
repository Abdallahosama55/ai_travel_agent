import { apiClient } from './api';

const exploreCache = {
  data: null,
  timestamp: 0,
  CACHE_DURATION: 5 * 60 * 1000, // 5 
  
  isCacheValid() {
    return this.data && (Date.now() - this.timestamp < this.CACHE_DURATION);
  },
  
  setCacheData(data) {
    this.data = data;
    this.timestamp = Date.now();
  },
  
  clearCache() {
    this.data = null;
    this.timestamp = 0;
  }
};


export const fetchExploreData = async (forceRefresh = false) => {
  try {
    if (!forceRefresh && exploreCache.isCacheValid()) {
      console.log('Using cached explore data');
      return {
        data: exploreCache.data,
        error: null
      };
    }
    
    console.log('Fetching explore data from API');
    const response = await apiClient.get('/api/v1/explore');
    
    exploreCache.setCacheData(response.data);
    
    return {
      data: response.data,
      error: null
    };
  } catch (error) {
    console.error('Error fetching explore data:', error);
    return {
      data: null,
      error: error.message || 'An error occurred while fetching explore data'
    };
  }
};


const findSectionByTag = (data, tag) => {
  if (!data || !data.results || !Array.isArray(data.results)) {
    return null;
  }
  
  return data.results.find(section => section.tag === tag) || null;
};

export const fetchDestinationsData = async (forceRefresh = false) => {
  try {
    const { data, error } = await fetchExploreData(forceRefresh);
    
    if (error) {
      throw new Error(error);
    }
    
    const destinationsSection = findSectionByTag(data, 'Destinations');
    
    return {
      data: destinationsSection,
      error: null
    };
  } catch (error) {
    console.error('Error fetching destinations data:', error);
    return {
      data: null,
      error: error.message || 'An error occurred while fetching destinations data'
    };
  }
};


export const fetchFoodCultureData = async (forceRefresh = false) => {
  try {
    const { data, error } = await fetchExploreData(forceRefresh);
    
    if (error) {
      throw new Error(error);
    }
    
    const foodCultureSection = findSectionByTag(data, 'Food & Culture');
    
    return {
      data: foodCultureSection,
      error: null
    };
  } catch (error) {
    console.error('Error fetching food & culture data:', error);
    return {
      data: null,
      error: error.message || 'An error occurred while fetching food & culture data'
    };
  }
};


export const fetchHotelGuidesData = async (forceRefresh = false) => {
  try {
    const { data, error } = await fetchExploreData(forceRefresh);
    
    if (error) {
      throw new Error(error);
    }
    
    const hotelGuidesSection = findSectionByTag(data, 'Hotel Guides');
    
    return {
      data: hotelGuidesSection,
      error: null
    };
  } catch (error) {
    console.error('Error fetching hotel guides data:', error);
    return {
      data: null,
      error: error.message || 'An error occurred while fetching hotel guides data'
    };
  }
};


export const fetchEventsData = async (forceRefresh = false) => {
  try {
    const { data, error } = await fetchExploreData(forceRefresh);
    
    if (error) {
      throw new Error(error);
    }
    
    const eventsSection = findSectionByTag(data, 'Events');
    
    return {
      data: eventsSection,
      error: null
    };
  } catch (error) {
    console.error('Error fetching events data:', error);
    return {
      data: null,
      error: error.message || 'An error occurred while fetching events data'
    };
  }
};

export const fetchTravelTipsData = async (forceRefresh = false) => {
  try {
    const { data, error } = await fetchExploreData(forceRefresh);
    
    if (error) {
      throw new Error(error);
    }
    
    const travelTipsSection = findSectionByTag(data, 'Travel Tips');
    
    return {
      data: travelTipsSection,
      error: null
    };
  } catch (error) {
    console.error('Error fetching travel tips data:', error);
    return {
      data: null,
      error: error.message || 'An error occurred while fetching travel tips data'
    };
  }
};


export const fetchItinerariesData = async (forceRefresh = false) => {
  try {
    const { data, error } = await fetchExploreData(forceRefresh);
    
    if (error) {
      throw new Error(error);
    }
    
    const itinerariesSection = findSectionByTag(data, 'Itineraries');
    
    return {
      data: itinerariesSection,
      error: null
    };
  } catch (error) {
    console.error('Error fetching itineraries data:', error);
    return {
      data: null,
      error: error.message || 'An error occurred while fetching itineraries data'
    };
  }
};


export const fetchExperiencesData = async (forceRefresh = false) => {
  try {
    const { data, error } = await fetchExploreData(forceRefresh);
    
    if (error) {
      throw new Error(error);
    }
    
    const experiencesSection = findSectionByTag(data, 'Experiences');
    
    return {
      data: experiencesSection,
      error: null
    };
  } catch (error) {
    console.error('Error fetching experiences data:', error);
    return {
      data: null,
      error: error.message || 'An error occurred while fetching experiences data'
    };
  }
};


export const fetchTravelNewsData = async (forceRefresh = false) => {
  try {
    const { data, error } = await fetchExploreData(forceRefresh);
    
    if (error) {
      throw new Error(error);
    }
    
    const travelNewsSection = findSectionByTag(data, 'Travel News');
    
    return {
      data: travelNewsSection,
      error: null
    };
  } catch (error) {
    console.error('Error fetching travel news data:', error);
    return {
      data: null,
      error: error.message || 'An error occurred while fetching travel news data'
    };
  }
};


export const getArticleByResponseId = async (responseId) => {
  try {
    const { data } = await fetchExploreData();
    
    if (!data || !data.results) {
      throw new Error('Data format is invalid');
    }
    
    for (const section of data.results) {
      if (section.articles) {
        const article = section.articles.find(a => a.response_id === responseId);
        if (article) {
          return {
            data: article,
            error: null
          };
        }
      }
    }
    
    return {
      data: null,
      error: 'Article not found'
    };
  } catch (error) {
    console.error('Error fetching article by response ID:', error);
    return {
      data: null,
      error: error.message || 'An error occurred while fetching article'
    };
  }
};
