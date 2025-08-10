import { fetchArticleById } from './api';

export const fetchFAQData = async (articleId) => {
  if (!articleId) {
    articleId = sessionStorage.getItem('dubaiArticleId');
    if (!articleId) throw new Error('No article ID found.');
  }
  try {
    const { data, error } = await fetchArticleById(articleId);
    
    if (error) {
      return { data: null, error };
    }
    
    const apiData = data?.content?.FAQs || {};
    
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
      data: {
        title: data?.title || "Frequently Asked Questions",
        questions: faqItems.length ? faqItems : null
      },
      error: null
    };
  } catch (error) {
    console.error('Error in fetchFAQData:', error);
    return {
      data: null,
      error: error.message || 'An error occurred while fetching FAQ data'
    };
  }
};
