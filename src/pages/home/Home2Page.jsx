import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import './HomePage.css'
import HeroSection from '../../components/home/HeroSection'
import KnowledgeCenterSection from '../../components/home/KnowledgeCenterSection'
import AttractionsSection2 from '../../components/home/AttractionsSection2'
import ThingsToDoSection from '../../components/home/ThingsToDoSection'
import HotelDealsSection from '../../components/home/HotelDealsSection'
import RestaurantSection from '../../components/home/RestaurantSection'
import FamilySection from '../../components/home/FamilySection'
import TipsSection from '../../components/home/TipsSection'
import TravelInfoSection from '../../components/home/TravelInfoSection'
import DubaiAIAssistantSection from '../../components/home/DubaiAIAssistantSection'
import DubaiFAQSection from '../../components/home/DubaiFAQSection'
import ContentDetailedSection from '../../components/common/ContentSection2'

const HomePage = () => {
  const { id: articleId } = useParams();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [articleId]); 
  return (
    <div className="w-full flex flex-col items-center overflow-hidden py-4">
      {/* Full-width hero section */}
      <div className="w-full max-w-[100vw] overflow-hidden">
        <HeroSection articleId={articleId}/>
      </div>
      
      {/* Content sections with appropriate spacing */}
      <div className="w-full flex flex-col justify-center items-center gap-8 sm:gap-10 md:gap-12 lg:gap-14 py-6 sm:py-8 md:py-10">
        
        {/* <div id="attractions" className="w-[100%]  ">
          <AttractionsSection2/>
        </div> */}
        <div  className="w-[100%]  ">
        <ContentDetailedSection articleId={articleId} />
        </div>

      
        <div className="w-full max-w-[100%] overflow-hidden">
          <TravelInfoSection articleId={articleId}/>
        </div>
        <div className="w-full max-w-[100%] ">
          <DubaiAIAssistantSection articleId={articleId}/>
        </div>
        <div className="w-full max-w-[100%] overflow-hidden">
          <DubaiFAQSection articleId={articleId}/>
        </div>
      </div>
    </div>
  )
}

export default HomePage
