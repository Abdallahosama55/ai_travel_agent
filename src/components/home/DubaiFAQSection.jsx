import React from 'react';
import FAQSection from '../common/FAQSection';
import { useDataContext } from '../../services/useDataContext';

const DubaiFAQSection = ({ articleId }) => {
  // If articleId is provided, store in sessionStorage for global usage
  React.useEffect(() => {
    if (articleId) {
      sessionStorage.setItem('dubaiArticleId', articleId);
    }
  }, [articleId]);
  // Use the data context instead of local state and API call
  const { getFAQsData, loading, error } = useDataContext();
  
  // Get FAQ data from context
  const faqData = getFAQsData();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm text-red-700">Error loading FAQs: {error}</p>
          </div>
        </div>
      </div>
    );
  }
  
  if (!faqData) {
    return (
      <div className="text-center p-6">
        <p>No FAQ data available</p>
      </div>
    );
  }

  return <FAQSection title={faqData.title} faqItems={faqData.questions} />;
};

export default DubaiFAQSection;