import React, { createContext, useState, useEffect } from 'react';
import { fetchArticleById } from './api';
import { useLocation } from 'react-router-dom';

const DataContext = createContext();

const DataProvider = ({ children }) => {
  const [articleData, setArticleData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentArticleId, setCurrentArticleId] = useState(null);
  
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.startsWith('/article/')) {
      const urlArticleId = location.pathname.split('/article/')[1];
      if (urlArticleId && urlArticleId !== currentArticleId) {
        setCurrentArticleId(urlArticleId);
      }
    }
  }, [location.pathname, currentArticleId]);

  useEffect(() => {
    if (!currentArticleId) return;
    
    const loadArticleData = async () => {
      setLoading(true);
      
      try {
        console.log(`Fetching article data for ID: ${currentArticleId}`);
        const { data, error: apiError } = await fetchArticleById(currentArticleId);
        
        if (apiError) {
          throw new Error(apiError);
        }
        
        setArticleData(data);
        setError(null);
      } catch (err) {
        console.error('Error loading article data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadArticleData();
  }, [currentArticleId]); 


  const getFAQsData = () => {
    if (!articleData || !articleData.content || !articleData.content.FAQs) {
      return null;
    }

    const apiData = articleData.content.FAQs;
    
    const faqItems = [];
    for (let i = 1; i <= 10; i++) {
      if (apiData[`question ${i}`] && apiData[`answer ${i}`]) {
        faqItems.push({
          question: apiData[`question ${i}`],
          answer: apiData[`answer ${i}`]
        });
      }
    }

    return {
      title: articleData.title || "Frequently Asked Questions",
      questions: faqItems.length ? faqItems : null
    };
  };

 
  const getTravelInfoData = (t = null) => {
    if (!articleData || !articleData.content) {
      return null;
    }

    // Format transportation data
    const transportData = articleData.content.transportation;
    let transportationData = null;

    if (transportData) {
      // Extract section titles and content
      const sections = Object.entries(transportData).map(([key, value]) => {
        let contentValue;
        if (typeof value === 'object' && value !== null) {
          contentValue = Object.entries(value)
            .map(([subKey, subValue]) => `${subKey}: ${subValue}`)
            .join('\n');
        } else {
          contentValue = String(value);
        }
        
        return {
          title: key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
          content: [contentValue]
        };
      });
      
      // Create sections for UI display
      transportationData = {
        title: t ? t('travelInfoSection.transportation.title', 'Transportation') : 'Transportation',
        subtitle: t ? t('travelInfoSection.transportation.subtitle', 'Getting Around Dubai') : 'Getting Around Dubai',
        sections: sections,
        transportIcons: [
          { src: '/images/icons/airplane-icon.svg', alt: 'Plane' },
          { src: '/images/icons/arrow2.svg', alt: 'Arrow' },
          { src: '/images/icons/car-icon.svg', alt: 'Taxi' },
          { src: '/images/icons/arrow2.svg', alt: 'Arrow' },
          { src: '/images/icons/train.svg', alt: 'Metro' },
        ]
      };
    }

    const bestTimeData = articleData.content.best_time_to_visit;
    let visitTimingData = null;

    if (bestTimeData) {
      const paragraphs = bestTimeData
        .split('\n\n')
        .filter(para => para.trim() !== '');
      
      const mainContent = [paragraphs[0]];
      
      const bulletPointSections = [{
        title: 'Best Seasons to Visit',
        points: paragraphs.slice(1)
          .map(para => para.replace(/^\d+\.\s/, '').trim())
          .filter(para => para !== '')
      }];
      
      visitTimingData = {
        title: t ? t('travelInfoSection.visitTiming.title', 'Best Time to Visit') : 'Best Time to Visit',
        subtitle: t ? t('travelInfoSection.visitTiming.subtitle', 'Seasonal Guide') : 'Seasonal Guide',
        mainContent: mainContent,
        bulletPointSections: bulletPointSections,
        showTemperatureChart: true,
        ctaButton: {
          text: 'Plan your ideal trip with VBooking'
        }
      };
    }

    return {
      transportationData,
      visitTimingData
    };
  };


  const getHeroData = () => {
    if (!articleData || !articleData.content) {
      return null;
    }

    return {
      title: articleData.title,
      overview: articleData.content.overview,
      bannerImages: articleData.content.banner_images
    };
  };


  const getContentData = () => {
    if (!articleData || !articleData.content || !articleData.content.article) {
      return null;
    }

    const { article } = articleData.content;
    
    const processedSections = [];
    
    Object.keys(article).forEach(sectionKey => {
      if (!sectionKey.startsWith('section_')) {
        return;
      }
      
      const sectionData = article[sectionKey];
      
      const sectionContent = {};
      
      // Handle the HTML content
      if (sectionData.paragraph) {
        sectionContent.html = sectionData.paragraph;
      }
      
      // Handle tags with the new format (nested tags structure)
      if (sectionData.tags && sectionData.tags.tags && Array.isArray(sectionData.tags.tags)) {
        // Based on the tag title, assign to the appropriate category
        if (sectionData.tags.title === 'top_rated_attractions') {
          sectionContent.attractions = sectionData.tags.tags;
        } else if (sectionData.tags.title === 'top_rated_hotels') {
          sectionContent.hotels = sectionData.tags.tags;
        } else if (sectionData.tags.title === 'top_rated_restaurants') {
          sectionContent.restaurants = sectionData.tags.tags;
        } else {
          // For any other type of tags, store as generic attractions
          sectionContent.attractions = sectionData.tags.tags;
        }
      }
      
      // Also handle legacy format if present
      if (sectionData.top_rated_attractions) {
        sectionContent.attractions = sectionData.top_rated_attractions;
      }
      
      if (sectionData.top_rated_hotels) {
        sectionContent.hotels = sectionData.top_rated_hotels;
      }
      
      if (sectionData.top_rated_restaurants) {
        sectionContent.restaurants = sectionData.top_rated_restaurants;
      }
      
      // Get section number for ordering
      const sectionNum = parseInt(sectionKey.split('_')[1], 10);
      
      processedSections.push({
        id: sectionKey,
        order: sectionNum,
        content: sectionContent
      });
    });
    
    // Sort sections by their order
    processedSections.sort((a, b) => a.order - b.order);
    
    // Return the processed data
    const result = {
      title: articleData.title || "Article Title",
      sections: processedSections
    };
    return result;
  };

  // Create the context value with data and utility functions
  const contextValue = {
    articleData,
    loading,
    error,
    getFAQsData,
    getTravelInfoData,
    getHeroData,
    getContentData,
    refreshData: async () => {
      setLoading(true);
      let articleId = sessionStorage.getItem('dubaiArticleId');
      const { data, error: apiError } = await fetchArticleById(articleId, true);
      if (apiError) {
        setError(apiError);
      } else {
        setArticleData(data);
        setError(null);
      }
      setLoading(false);
    }
  };

  return (
    <DataContext.Provider value={contextValue}>
      {children}
    </DataContext.Provider>
  );
};

// Export the context for the custom hook
export { DataContext };
export default DataProvider;
