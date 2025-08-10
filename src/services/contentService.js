import { fetchArticleById } from './api';
import DOMPurify from 'dompurify';

const processContentSections = (articleData) => {
  if (!articleData || !articleData.content || !articleData.content.article) {
    return null;
  }

  const { article } = articleData.content;
  
  const section1Content = article["Section 1"] || "";
  const section1Dom = document.createElement('div');
  section1Dom.innerHTML = section1Content;
  
  const introParagraphs = [];
  const paragraphs = section1Dom.querySelectorAll('p');
  if (paragraphs.length > 0) {
    paragraphs.forEach(p => {
      introParagraphs.push(p.innerHTML);
    });
  }

  // Extract sections from content
  const sections = {
    subtitle: "A Culinary Journey: Spices, Traditions, and Innovations",
    items: []
  };

  if (article["Section 2"]) {
    const section2Dom = document.createElement('div');
    section2Dom.innerHTML = article["Section 2"];
    
    const sectionHeadings = section2Dom.querySelectorAll('h2');
    
    sectionHeadings.forEach(heading => {
      const points = [];
      let nextElement = heading.nextElementSibling;
      
      // Find the list items that follow this heading
      while (nextElement && nextElement.tagName !== 'H2') {
        if (nextElement.tagName === 'UL' || nextElement.tagName === 'OL') {
          const listItems = nextElement.querySelectorAll('li');
          listItems.forEach(item => {
            points.push(item.innerHTML);
          });
        }
        nextElement = nextElement.nextElementSibling;
      }
      
      if (points.length > 0) {
        sections.items.push({
          title: heading.innerHTML,
          points
        });
      }
    });
  }

  // Get hotels, attractions, and restaurants data
  const hotels = article.top_rated_hotels || [];
  const attractions = article.top_rated_attractions || [];
  const restaurants = article.top_rated_restaurants || [];

  return {
    title: articleData.title || "Dubai's Culinary Scene",
    introParagraphs,
    sections,
    hotels,
    attractions,
    restaurants
  };
};

/**
 * Fetch and format content for the ContentSection2 component
 * @returns {Promise} - Promise with formatted content data
 */
export const fetchContentData = async (articleId) => {
  if (!articleId) {
    articleId = sessionStorage.getItem('dubaiArticleId');
    if (!articleId) throw new Error('No article ID found.');
  }
  try {
    const { data, error } = await fetchArticleById(articleId);
    
    if (error) {
      return { data: null, error };
    }
    
    const structuredData = processContentSections(data);
    
    return {
      data: structuredData,
      error: null
    };
  } catch (error) {
    console.error('Error in fetchContentData:', error);
    return {
      data: null,
      error: error.message || 'An error occurred while fetching content data'
    };
  }
};

/**
 * Add DOMPurify hooks for styling links
 */
export const setupDOMPurify = () => {
  DOMPurify.addHook('afterSanitizeAttributes', function(node) {
    if (node.nodeName === 'A') {
      node.setAttribute('style', 'color: #003F8A; text-decoration: underline;');
    }
  });
  
  return () => {
    DOMPurify.removeHook('afterSanitizeAttributes');
  };
};
