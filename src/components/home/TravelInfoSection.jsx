import React from 'react';
import { useTranslation } from 'react-i18next';
import TwoColumnInfoSection from '../common/TwoColumnInfoSection';
import { useDataContext } from '../../services/useDataContext';

const TravelInfoSection = ({ articleId }) => {
  // If articleId is provided, store in sessionStorage for global usage
  React.useEffect(() => {
    if (articleId) {
      sessionStorage.setItem('dubaiArticleId', articleId);
    }
  }, [articleId]);
  const { t, i18n } = useTranslation('common');
  const { language } = i18n;
  
  // Use data context instead of making an API call directly
  const { getTravelInfoData, loading, error } = useDataContext();
  
  // Get the travel info data from context
  const travelData = getTravelInfoData(t);
  
  // All data transformation has been moved to the travelInfoService
  
  // Handle loading state
  if (loading) {
    return <div className="flex justify-center items-center py-12">
      <div className="loader"></div>
    </div>;
  }
  
  // Handle error state
  if (error) {
    return <div className="text-center py-12 text-red-500">
      {t('errors.loadingFailed', 'Failed to load data. Please try again later.')}
    </div>;
  }
  
  // Handle case where travelData is null
  if (!travelData) {
    return <div className="text-center py-12">
      <p>No travel information available for this article.</p>
    </div>;
  }

  // Return the component with data from our context
  return (
    <TwoColumnInfoSection
      leftColumn={travelData.transportationData || {}}
      rightColumn={travelData.visitTimingData || {}}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    />
  );
};

export default TravelInfoSection;