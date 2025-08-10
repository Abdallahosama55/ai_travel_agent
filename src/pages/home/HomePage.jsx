import React from 'react'
import './HomePage.css'
import HeroSection from '../../components/home/HeroSection'
import KnowledgeCenterSection from '../../components/home/KnowledgeCenterSection'
import AttractionsSection from '../../components/home/AttractionsSection'
import ThingsToDoSection from '../../components/home/ThingsToDoSection'
import HotelDealsSection from '../../components/home/HotelDealsSection'
import RestaurantSection from '../../components/home/RestaurantSection'
import FamilySection from '../../components/home/FamilySection'
import TipsSection from '../../components/home/TipsSection'
import TravelInfoSection from '../../components/home/TravelInfoSection'
import DubaiAIAssistantSection from '../../components/home/DubaiAIAssistantSection'
import DubaiFAQSection from '../../components/home/DubaiFAQSection'

const HomePage = () => {
  return (
    <div className="w-full flex flex-col items-center overflow-hidden">
      {/* Full-width hero section */}
      <div className="w-full max-w-[100vw] overflow-hidden">
        <HeroSection/>
      </div>
      
      {/* Content sections with appropriate spacing */}
      <div className="w-full flex flex-col justify-center items-center gap-8 sm:gap-10 md:gap-12 lg:gap-14 py-6 sm:py-8 md:py-10">
        <div className="w-full max-w-[100%] overflow-hidden">
          <KnowledgeCenterSection/>
        </div>
        <div id="attractions" className="w-[100%]  ">
          <AttractionsSection/>
        </div>
        <div id="thingsToDo" className="w-full max-w-[100%] overflow-hidden">
          <ThingsToDoSection/>
        </div>
        <div id="hotelDeals" className="w-full max-w-[100%] overflow-hidden">
          <HotelDealsSection/>
        </div>
        <div id="restaurant" className="w-full max-w-[100%] overflow-hidden">
          <RestaurantSection/>
        </div>
        <div id="family" className="w-full max-w-[100%] overflow-hidden">
          <FamilySection/>
        </div>
        <div id="tipsAndTrick" className="w-full max-w-[100%] overflow-hidden">
          <TipsSection/>
        </div>
        <div className="w-full max-w-[100%] overflow-hidden">
          <TravelInfoSection/>
        </div>
        <div className="w-full max-w-[100%] ">
          <DubaiAIAssistantSection/>
        </div>
        <div className="w-full max-w-[100%] overflow-hidden">
          <DubaiFAQSection/>
        </div>
      </div>
    </div>
  )
}

export default HomePage
