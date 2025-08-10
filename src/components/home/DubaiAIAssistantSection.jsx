import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import AIAssistantSection from './AIAssistantSection';
import { containsArabic } from '../../utils/textUtils';
import { useDataContext } from '../../services/useDataContext';

const DubaiAIAssistantSection = ({ articleId }) => {
  const { t, i18n } = useTranslation('common');
  const [isRTL, setIsRTL] = useState(false);
  const { getContentData } = useDataContext();
  
  // If articleId is provided, store in sessionStorage for global usage
  useEffect(() => {
    if (articleId) {
      sessionStorage.setItem('dubaiArticleId', articleId);
    }
  }, [articleId]);
  
  // Check if we should use RTL based on content language from ContentSection2
  useEffect(() => {
    const checkContentDirection = () => {
      const contentData = getContentData();
      
      // Check if we have content sections to analyze
      if (contentData && contentData.sections && contentData.sections.length > 0) {
        // Check the title first
        if (containsArabic(contentData.title)) {
          setIsRTL(true);
          // Switch to Arabic locale when Arabic content is detected
          i18n.changeLanguage('ar');
          return;
        }
        
        // If title isn't Arabic, check the content of sections
        for (const section of contentData.sections) {
          if (section.content && section.content.html) {
            if (containsArabic(section.content.html)) {
              setIsRTL(true);
              // Switch to Arabic locale when Arabic content is detected
              i18n.changeLanguage('ar');
              return;
            }
          }
        }
        
        // No Arabic content found, use English
        setIsRTL(false);
        i18n.changeLanguage('en');
      }
    };
    
    // Check content direction when component mounts or content changes
    checkContentDirection();
  }, [getContentData, i18n]);
  
  // For debugging
  useEffect(() => {
    console.log("DubaiAIAssistantSection RTL mode:", isRTL);
  }, [isRTL]);
  
  return (
    <AIAssistantSection
      subtitle={t('aiAssistant.subtitle')}
      title={t('aiAssistant.title')}
      description={t('aiAssistant.description')}
      features={t('aiAssistant.features', { returnObjects: true })}
      buttonText={t('aiAssistant.buttonText')}
      isRTL={isRTL}
    />
  );
};

export default DubaiAIAssistantSection;
