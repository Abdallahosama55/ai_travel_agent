import { fetchArticleById } from './api';


const formatTransportationData = (transportData, t) => {
  if (!transportData) return null;
  
  // Extract section titles and content
  const sections = Object.entries(transportData).map(([key, value]) => ({
    title: key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    content: [value]
  }));
  
  // Create sections for UI display
  return {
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
};

/**
 * Format visit timing data for the TravelInfoSection
 * @param {string} bestTimeData - Raw best time to visit data
 * @param {Function} t - Translation function
 * @returns {Object} - Formatted visit timing data
 */
const formatVisitTimingData = (bestTimeData, t) => {
  if (!bestTimeData) return null;
  
  // Split the text by new lines and filter out empty lines
  const paragraphs = bestTimeData
    .split('\n\n')
    .filter(para => para.trim() !== '');
  
  // Extract main content and bullet points
  const mainContent = [paragraphs[0]];
  
  // Create bullet point sections from the numbered lists
  const bulletPointSections = [{
    title: 'Best Seasons to Visit',
    points: paragraphs.slice(1)
      .map(para => para.replace(/^\d+\.\s/, '').trim())
      .filter(para => para !== '')
  }];
  
  return {
    title: t ? t('travelInfoSection.visitTiming.title', 'Best Time to Visit') : 'Best Time to Visit',
    subtitle: t ? t('travelInfoSection.visitTiming.subtitle', 'Seasonal Guide') : 'Seasonal Guide',
    mainContent: mainContent,
    bulletPointSections: bulletPointSections,
    showTemperatureChart: true,
    ctaButton: {
      text: 'Plan your ideal trip with VBooking'
    }
  };
};

/**
 * Fetch travel info data for the TravelInfoSection component
 * @param {Function} t - Translation function (optional)
 * @returns {Promise} - Promise with formatted travel info data
 */
export const fetchTravelInfoData = async (t = null, articleId) => {
  if (!articleId) {
    articleId = sessionStorage.getItem('dubaiArticleId');
    if (!articleId) throw new Error('No article ID found.');
  }
  try {
    const { data, error } = await fetchArticleById(articleId);
    
    if (error) {
      return { data: null, error };
    }
    
    const transportationData = formatTransportationData(data?.content?.transportation, t);
    const visitTimingData = formatVisitTimingData(data?.content?.best_time_to_visit, t);
    
    return {
      data: {
        transportationData,
        visitTimingData
      },
      error: null
    };
  } catch (error) {
    console.error('Error in fetchTravelInfoData:', error);
    return {
      data: null,
      error: error.message || 'An error occurred while fetching travel info data'
    };
  }
};
