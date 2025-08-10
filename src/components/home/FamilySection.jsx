import React from "react";
import ContentSection from "../common/ContentSection";
import { useTranslation } from 'react-i18next';

const FamilySection = () => {
  const { t } = useTranslation('common');
  
  // Create family section data based on translations
  const familyData = {
    sectionNumber: "05",
    title: t('contentSections.family.title'),
    description: t('contentSections.family.description'),
    bgColor: "rgba(22, 58, 142, 0.1)",
    cards: [
      {
        image: "/images/travles/IMG Worlds of Adventure.svg",
        title: t('contentSections.family.cards.0.title'),
        description: t('contentSections.family.cards.0.description')
      },
      {
        image: "/images/travles/Dubai Aquarium & Underwater Zoo.svg",
        title: t('contentSections.family.cards.1.title'),
        description: t('contentSections.family.cards.1.description')
      },
      {
        image: "/images/travles/Dubai Parks and Resorts.svg",
        title: t('contentSections.family.cards.2.title'),
        description: t('contentSections.family.cards.2.description')
      },
      {
        image: "/images/travles/Dubai Safari Park.svg",
        title: t('contentSections.family.cards.3.title'),
        description: t('contentSections.family.cards.3.description')
      },
      {
        image: "/images/travles/The Green Planet.svg",
        title: t('contentSections.family.cards.4.title'),
        description: t('contentSections.family.cards.4.description')
      }
    ]
  };
  
  return <ContentSection {...familyData} />;
};

export default FamilySection;