import React from "react";
import ContentSection from "../common/ContentSection";
import { useTranslation } from 'react-i18next';

const RestaurantSection = () => {
  const { t } = useTranslation('common');
  
  // Create restaurant data based on translations
  const restaurantData = {
    sectionNumber: "04",
    title: t('contentSections.restaurant.title'),
    description: t('contentSections.restaurant.description'),
    bgColor: "rgba(255, 246, 235, 0.7)",
    cards: [
      {
        image: "/images/travles/Zuma Dubai.svg",
        title: t('contentSections.restaurant.cards.0.title'),
        description: t('contentSections.restaurant.cards.0.description')
      },
      {
        image: "/images/travles/Al Fanar Restaurant & Café.svg",
        title: t('contentSections.restaurant.cards.1.title'),
        description: t('contentSections.restaurant.cards.1.description')
      },
      {
        image: "/images/travles/Cé La Vi Dubai.svg",
        title: t('contentSections.restaurant.cards.2.title'),
        description: t('contentSections.restaurant.cards.2.description')
      },
      {
        image: "/images/travles/Reif Japanese Kushiyaki.svg",
        title: t('contentSections.restaurant.cards.3.title'),
        description: t('contentSections.restaurant.cards.3.description')
      },
      {
        image: "/images/travles/Pierchic.svg",
        title: t('contentSections.restaurant.cards.4.title'),
        description: t('contentSections.restaurant.cards.4.description')
      }
    ]
  };
  
  return <ContentSection {...restaurantData} />;
};

export default RestaurantSection;