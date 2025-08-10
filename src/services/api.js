import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE ;
const API_KEY = import.meta.env.VITE_API_KEY ;


export const apiClient = axios.create({
  baseURL: API_BASE,
  headers: {
    Authorization: API_KEY,
    'Content-Type': 'application/json',
  }
});

const apiCache = {
  articles: {}, 
  getArticle: function(articleId) {
    return this.articles[articleId];
  },
  setArticle: function(articleId, data) {
    this.articles[articleId] = {
      data: data,
      timestamp: Date.now()
    };
  },
  clearCache: function() {
    this.articles = {};
  },
  isCacheValid: function(articleId) {
    const cache = this.articles[articleId];
    if (!cache) return false;
    
    const now = Date.now();
    const cacheTime = 5 * 60 * 1000; // 5 minutes in milliseconds
    return (now - cache.timestamp) < cacheTime;
  }
};


const fetchArticleById = async (articleId, forceRefresh = false) => {
  if (!forceRefresh && apiCache.isCacheValid(articleId)) {
    console.log(`Using cached data for article ${articleId}`);
    return {
      data: apiCache.getArticle(articleId).data,
      error: null,
      fromCache: true
    };
  }
  
  try {
    console.log(`Fetching article ${articleId} from API`);
    const response = await apiClient.get(`/api/v1/article/${articleId}/`);
    
    if (response.data.status === "success") {
      apiCache.setArticle(articleId, response.data.data);
      
      return {
        data: response.data.data,
        error: null,
        fromCache: false
      };
    } else {
      throw new Error("API returned unsuccessful status");
    }
  } catch (error) {
    console.error("Error fetching article data:", error);
    return {
      data: null,
      error: error.message || "An error occurred while fetching the article",
      fromCache: false
    };
  }
};

const fetchArticlesByCategory = async (category = null, limit = 10, offset = 0) => {
  try {
    const params = { limit, offset };
    
    if (category) {
      params.tag = category;
    }
    
    console.log(`Fetching articles with params:`, params);
    const response = await apiClient.get('/api/v1/my-articles', { params });
    
    if (response.data && response.data.results) {
      return {
        data: response.data,
        error: null
      };
    } else {
      throw new Error("API did not return expected data structure");
    }
  } catch (error) {
    console.error("Error fetching articles:", error);
    return {
      data: null,
      error: error.message || "An error occurred while fetching articles"
    };
  }
};

export {
  API_BASE,
  API_KEY,
  fetchArticleById,
  fetchArticlesByCategory
};
