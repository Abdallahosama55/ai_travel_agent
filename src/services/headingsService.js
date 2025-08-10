import { apiClient } from './api';
import axios from 'axios';


export const generateHeadings = async (topic, language = 'ar', numHeadings = 5, tagType) => {
  try {
    // Create a cancel token for timeout handling
    const source = axios.CancelToken.source();
    
    const timeoutId = setTimeout(() => {
      source.cancel('Request took too long to complete');
    }, 10000);
    
    console.log('Sending request with params:', { topic, language, numHeadings, tagType });
    
    const response = await apiClient.post('/api/v1/generate-headings/', {
      topic,
      language,
      num_headings: numHeadings,
      tag_type: tagType
    }, {
      timeout: 10000,
      cancelToken: source.token
    });
    
    clearTimeout(timeoutId);

    if (response.status === 200) {

      
      return {
        data: response.data,
        error: null
      };
    } else {
      throw new Error('Failed to generate headings');
    }
  } catch (error) {
    console.error('Error generating headings:', error);
    
    // More specific error messages
    let errorMessage = 'An error occurred while generating headings';
    
    if (axios.isCancel(error)) {
      errorMessage = 'Request cancelled due to timeout';
    } else if (error.code === 'ECONNABORTED') {
      errorMessage = 'Request timed out. Please try again later.';
    } else if (error.message === 'Network Error') {
      errorMessage = 'Network error. Please check your connection.';
    } else if (error.response) {
      // Server responded with an error status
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
