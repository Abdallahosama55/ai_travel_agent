import React from "react";
import ContentSection from "../common/ContentSection";
import { useTranslation } from 'react-i18next';

const TipsSection = () => {
  const { t } = useTranslation('common');
  
  // Create tips section data based on translations
  const tipsData = {
    sectionNumber: "06",
    title: t('contentSections.tipsAndTricks.title'),
    description: t('contentSections.tipsAndTricks.description'),
    bgColor: "rgba(255, 246, 235, 0.7)",
    cards: [
      {
        image: "/images/travles/Metro is Your Best Friend.svg",
        title: t('contentSections.tipsAndTricks.cards.0.title'),
        description: t('contentSections.tipsAndTricks.cards.0.description')
      },
      {
        image: "/images/travles/Weekends Are Now Saturday-Sunday.svg",
        title: t('contentSections.tipsAndTricks.cards.1.title'),
        description: t('contentSections.tipsAndTricks.cards.1.description')
      },
      {
        image: "/images/travles/Use AI to Customize Your Experience.svg",
        title: t('contentSections.tipsAndTricks.cards.2.title'),
        description: t('contentSections.tipsAndTricks.cards.2.description')
      },
      {
        image: "/images/travles/Avoid Peak Sun Hours (12–4 PM).svg",
        title: t('contentSections.tipsAndTricks.cards.3.title'),
        description: t('contentSections.tipsAndTricks.cards.3.description')
      },
      {
        image: "/images/travles/Tipping Is Appreciated, Not Mandatory.svg",
        title: t('contentSections.tipsAndTricks.cards.4.title'),
        description: t('contentSections.tipsAndTricks.cards.4.description')
      }
    ]
  };
  
  return <ContentSection {...tipsData} />;
};

export default TipsSection;