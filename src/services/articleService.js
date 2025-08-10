import { apiClient } from './api';
import axios from 'axios';

export const generateArticle = async (headings, language, tagType, country) => {
  try {
    const source = axios.CancelToken.source();
    
    const timeoutId = setTimeout(() => {
      source.cancel('Request took too long to complete');
    }, 15000);
    
    console.log('Generating article with params:', { 
      headings, 
      language, 
      tag_type: tagType,
      country
    });
    
    // Make the API call with the cancel token
    const response = await apiClient.post('/api/v1/generate-article/', {
      headings,
      language,
      tag_type: tagType,
      country
    }, {
      timeout: 15000,
      cancelToken: source.token
    });
    
    // Clear the timeout since the request completed
    clearTimeout(timeoutId);

    if (response.status === 200 || response.status === 202) { // 202 for accepted but processing
      return {
        data: response.data,
        error: null
      };
    } else {
      throw new Error('Failed to generate article');
    }
  } catch (error) {
    console.error('Error generating article:', error);
    
    // More specific error messages
    let errorMessage = 'An error occurred while generating the article';
    
    if (axios.isCancel(error)) {
      errorMessage = 'Request cancelled due to timeout';
    } else if (error.code === 'ECONNABORTED') {
      errorMessage = 'Request timed out. Please try again later.';
    } else if (error.message === 'Network Error') {
      errorMessage = 'Network error. Please check your connection.';
    } else if (error.response) {
      errorMessage = `Server error: ${error.response.status} ${error.response.statusText}`;
    } else if (error.message) {
      errorMessage = error.message;
    }
    
    return {
      data: null,
      error: errorMessage
    };
  }
};
