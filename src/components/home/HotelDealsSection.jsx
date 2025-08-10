import React from "react";
import ContentSection from "../common/ContentSection";
import { useTranslation } from 'react-i18next';

const HotelDealsSection = () => {
  const { t } = useTranslation('common');
  
  // Create hotel deals data based on translations
  const hotelDealsData = {
    sectionNumber: "03",
    title: t('contentSections.hotelDeals.title'),
    description: t('contentSections.hotelDeals.description'),
    bgColor: "rgba(22, 58, 142, 0.1)",
    cards: [
      {
        image: "/images/travles/Atlantis The Palm.svg",
        title: t('contentSections.hotelDeals.cards.0.title'),
        description: t('contentSections.hotelDeals.cards.0.description')
      },
      {
        image: "/images/travles/Armani Hotel Dubai.svg",
        title: t('contentSections.hotelDeals.cards.1.title'),
        description: t('contentSections.hotelDeals.cards.1.description')
      },
      {
        image: "/images/travles/Rove Downtown.svg",
        title: t('contentSections.hotelDeals.cards.2.title'),
        description: t('contentSections.hotelDeals.cards.2.description')
      },
      {
        image: "/images/travles/Jumeirah Beach Hotel.svg",
        title: t('contentSections.hotelDeals.cards.3.title'),
        description: t('contentSections.hotelDeals.cards.3.description')
      },
      {
        image: "/images/travles/Premier Inn Dubai Al Jaddaf.svg",
        title: t('contentSections.hotelDeals.cards.4.title'),
        description: t('contentSections.hotelDeals.cards.4.description')
      }
    ]
  };
  
  return <ContentSection {...hotelDealsData} />;
};

export default HotelDealsSection;