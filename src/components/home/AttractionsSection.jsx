import React from "react";
import ContentSection from "../common/ContentSection";
import { useTranslation } from 'react-i18next';

const AttractionsSection = () => {
  const { t } = useTranslation('common');
 
  // Create attractions data based on translations
  const attractionsData = {
    sectionNumber: "01",
    title: t('contentSections.attractions.title'),
    description: t('contentSections.attractions.description'),
    bgColor: "rgba(22, 58, 142, 0.1)",
    cards: [
      {
        image: "/images/travles/Burj Khalifa.svg",
        title: t('contentSections.attractions.cards.0.title'),
        description: t('contentSections.attractions.cards.0.description')
      },
      {
        image: "/images/travles/Palm Jumeirah.svg",
        title: t('contentSections.attractions.cards.1.title'),
        description: t('contentSections.attractions.cards.1.description')
      },
      {
        image: "/images/travles/Dubai Marina.svg",
        title: t('contentSections.attractions.cards.2.title'),
        description: t('contentSections.attractions.cards.2.description')
      },
      {
        image: "/images/travles/Al Fahidi Historical District.svg",
        title: t('contentSections.attractions.cards.3.title'),
        description: t('contentSections.attractions.cards.3.description')
      },
      {
        image: "/images/travles/Dubai Creek.svg",
        title: t('contentSections.attractions.cards.4.title'),
        description: t('contentSections.attractions.cards.4.description')
      }
    ]
  };
  
  return <ContentSection {...attractionsData} />;
};

export default AttractionsSection;