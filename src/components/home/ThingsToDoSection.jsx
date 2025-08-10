import React from "react";
import ContentSection from "../common/ContentSection";
import { useTranslation } from 'react-i18next';

const ThingsToDoSection = () => {
  const { t } = useTranslation('common');
  
  // Create things to do data based on translations
  const thingsToDoData = {
    sectionNumber: "02",
    title: t('contentSections.thingsToDo.title'),
    description: t('contentSections.thingsToDo.description'),
    bgColor: "rgba(255, 246, 235, 0.7)",
    cards: [
      {
        image: "/images/travles/Desert Safari.svg",
        title: t('contentSections.thingsToDo.cards.0.title'),
        description: t('contentSections.thingsToDo.cards.0.description')
      },
      {
        image: "/images/travles/Dhow Cruise Dubai Marina.svg",
        title: t('contentSections.thingsToDo.cards.1.title'),
        description: t('contentSections.thingsToDo.cards.1.description')
      },
      {
        image: "/images/travles/Hot Air Balloon Ride.svg",
        title: t('contentSections.thingsToDo.cards.2.title'),
        description: t('contentSections.thingsToDo.cards.2.description')
      },
      {
        image: "/images/travles/Sky Views Edge Walk.svg",
        title: t('contentSections.thingsToDo.cards.3.title'),
        description: t('contentSections.thingsToDo.cards.3.description')
      },
      {
        image: "/images/travles/Helicopter Tour.svg",
        title: t('contentSections.thingsToDo.cards.4.title'),
        description: t('contentSections.thingsToDo.cards.4.description')
      }
    ]
  };
  
  return <ContentSection {...thingsToDoData} />;
};

export default ThingsToDoSection;