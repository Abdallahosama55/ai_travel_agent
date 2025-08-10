import React from 'react';
import HeroSection from './components/HeroSection';
import CategoriesSection from './components/CategoriesSection';
import DestinationsGallery from './components/DestinationsGallery';
import TasteSection from './components/TasteSection';
import DreamStaySection from './components/DreamStaySection';
import EventsSection from './components/EventsSection';
import TravelHacksSection from './components/TravelHacksSection';
import TripPlansSection from './components/TripPlansSection';
import TravelVibesSection from './components/TravelVibesSection';
import NewsForNomadsSection from './components/NewsForNomadsSection';

const ExploreDestinationsPage = () => {
  return (
    <div className="w-full flex flex-col items-center">
      {/* Hero Section */}
      <HeroSection />
      
      {/* Categories Section */}
      <CategoriesSection />
      
      {/* Destinations Gallery */}
      <DestinationsGallery />
      
      {/* Taste The Tradition Section */}
      <TasteSection />
      
      {/* Dream Stay Finder Section */}
      <DreamStaySection />
      
      {/* Global Event Radar Section */}
      <EventsSection />
      
      {/* Smart Travel Hacks Section */}
      <TravelHacksSection />
      
      {/* Perfect Trip Plans Section */}
      <TripPlansSection />
      
      {/* Real Travel Vibes Section */}
      <TravelVibesSection />
      
      {/* News For Nomads Section */}
      <NewsForNomadsSection />
    </div>
  );
};

export default ExploreDestinationsPage;
