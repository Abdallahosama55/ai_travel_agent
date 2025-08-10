import { fetchArticleById } from './api';


export const fetchHeroData = async (articleId) => {
  if (!articleId) {
    articleId = sessionStorage.getItem('dubaiArticleId');
    if (!articleId) throw new Error('No article ID found.');
  }
  try {
    const { data, error } = await fetchArticleById(articleId);
    
    if (error) {
      return { data: null, error };
    }
    
    const { content } = data;
    const { overview, banner_images, title } = content;
    
    return {
      data: {
        title,
        overview,
        bannerImages: banner_images
      },
      error: null
    };
  } catch (error) {
    console.error('Error in fetchHeroData:', error);
    return {
      data: null,
      error: error.message || 'An error occurred while fetching hero data'
    };
  }
};
