import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchTravelTipsData } from '../../../services/exploreService';

const TravelTipCard = ({ imageSrc, title, isLarge = false }) => {
  const widthClass = isLarge ? "w-full md:w-[688px]" : "w-full md:w-[450px]";

  return (
    <div className={`${widthClass} h-[400px] bg-white rounded-2xl overflow-hidden`}>
      <div className="w-full h-full flex flex-col">
        {/* Image container */}
        <div className="w-full h-full flex-grow">
          <img 
            src={imageSrc} 
            alt={title} 
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>
        
        <div className="w-full h-[104px] mt-[-104px] flex flex-col justify-end bg-gradient-to-t from-black via-black/50 to-transparent z-10">
          <div className="w-full px-4 pb-6">
            <h3 className="font-semibold text-xl md:text-2xl text-white leading-9">
              {title}
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

const TravelHacksSection = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sectionData, setSectionData] = useState(null);
  const [travelTips, setTravelTips] = useState([]);
  
  useEffect(() => {
    const loadTravelTipsData = async () => {
      try {
        setLoading(true);
        const { data, error } = await fetchTravelTipsData();
        
        if (error) {
          setError(error);
        } else if (data) {
          setSectionData(data);
          
          if (data.articles && Array.isArray(data.articles)) {
            console.log('Travel tips articles:', data.articles);
            
            const formattedTips = data.articles.map((article, index) => ({
              responseId: article.response_id,
              image: article.cover || `/images/explore-imgs/section 6/${(index % 5) + 1}.jpg`,
              title: article.title,
              isLarge: index < 2
            }));
            
            setTravelTips(formattedTips);
          }
        }
      } catch (err) {
        console.error("Error loading travel tips data:", err);
        setError("Failed to load travel tips data");
      } finally {
        setLoading(false);
      }
    };
    
    loadTravelTipsData();
  }, []);
  
  const firstRowTips = travelTips.length > 0 ? travelTips.filter((tip, index) => index < 2) : [];
  const secondRowTips = travelTips.length > 0 ? travelTips.filter((tip, index) => index >= 2 && index < 5) : [];

  return (
    <section className="w-full py-12 md:py-16">
      <div className="max-w-[1400px] mx-auto w-full">
        {/* Section Heading */}
        <header className="flex flex-col items-center mb-8 md:mb-10">
          <h2 className="text-2xl md:text-3xl font-semibold text-[#163A8E] mb-2 text-center">
            {sectionData?.title || "Smart Travel Hacks"}
          </h2>
          <p className="text-base md:text-xl font-normal text-[rgba(0,0,0,0.6)] text-center">
            {sectionData?.description || "Essential Advice For Safe, Smart, Stress-Free Travel"}
          </p>
        </header>
        
        {/* Loading state */}
        {loading && (
          <div className="w-full flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        )}
        
        {/* Error state */}
        {error && (
          <div className="w-full text-center text-red-500 py-6">
            {error}
          </div>
        )}
        
        {/* Travel Tips Grid - Using flexbox for responsive layout */}
        {!loading && !error && (
          <div className="flex flex-col gap-6">
            {/* First Row - Two large cards */}
            <div className="flex flex-col md:flex-row gap-6 w-full">
              {firstRowTips.map((tip) => (
                <Link to={`/article/${tip.responseId}`} key={tip.responseId} className="no-underline flex-1">
                  <TravelTipCard 
                    imageSrc={tip.image}
                    title={tip.title}
                    isLarge={tip.isLarge}
                  />
                </Link>
              ))}
            </div>
            
            {/* Second Row - Three smaller cards */}
            <div className="flex flex-col md:flex-row gap-6 w-full">
              {secondRowTips.map((tip) => (
                <Link to={`/article/${tip.responseId}`} key={tip.responseId} className="no-underline flex-1">
                  <TravelTipCard 
                    imageSrc={tip.image}
                    title={tip.title}
                    isLarge={tip.isLarge}
                  />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default TravelHacksSection;
