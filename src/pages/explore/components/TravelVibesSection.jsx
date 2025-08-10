import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchExperiencesData } from '../../../services/exploreService';

const LargeTravelStoryCard = ({ imageSrc, title }) => {
  return (
    <div className="w-full md:w-[688px] h-[492px] bg-white rounded-2xl overflow-hidden">
      <div className="w-full h-full flex flex-col">
        <div className="w-full h-full flex-grow">
          <img 
            src={imageSrc} 
            alt={title} 
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>
        
        {/* Gradient overlay with text positioned at bottom using margin-top negative */}
        <div className="w-full h-[104px] mt-[-104px] flex flex-col justify-end bg-gradient-to-t from-black via-black/50 to-transparent z-10">
          <div className="w-full px-6 pb-6">
            <h3 className="font-semibold text-xl md:text-2xl text-white leading-9">
              {title}
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

const SmallTravelStoryCard = ({ imageSrc, title, description }) => {
  const truncateDescription = (text) => {
    if (!text) return "";
    

    const words = text.split(' ');
    if (words.length <= 20) return text;
    
    return words.slice(0, 20).join(' ') + '...';
  };
  
  const truncatedDescription = truncateDescription(description);
  
  return (
    <div className="w-full md:w-[332px] flex flex-col gap-3">
      {/* Image Part */}
      <div className="w-full h-[304px] bg-white rounded-2xl overflow-hidden">
        <div className="w-full h-full flex flex-col">
          <div className="w-full h-full flex-grow">
            <img 
              src={imageSrc} 
              alt={title} 
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
      
      {/* Text Part */}
      <div className="flex flex-col gap-2">
        <h3 className="font-semibold text-xl md:text-2xl text-[rgba(0,0,0,0.88)] leading-9">
          {title}
        </h3>
        <p className="font-normal text-base text-[rgba(0,0,0,0.88)] leading-6">
          {truncatedDescription}
        </p>
      </div>
    </div>
  );
};

const TravelVibesSection = () => {
  const scrollContainerRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sectionData, setSectionData] = useState(null);
  const [largeStory, setLargeStory] = useState(null);
  const [smallStories, setSmallStories] = useState([]);
  
  useEffect(() => {
    const loadExperiencesData = async () => {
      try {
        setLoading(true);
        const { data, error } = await fetchExperiencesData();
        
        if (error) {
          setError(error);
          return;
        }
        
        if (data) {
          setSectionData(data);
          
          if (data.articles && Array.isArray(data.articles)) {
            console.log('Experiences articles:', data.articles);
            
            if (data.articles.length === 0) {
              setError('No hay experiencias disponibles en este momento');
              setLoading(false);
              return;
            }
            
            const formattedStories = data.articles.map((article, index) => ({
              responseId: article.response_id,
              image: article.cover || `/images/explore-imgs/section 8/${(index % 3) + 1}.jpg`,
              title: article.title,
              description: article.overvie || "",
              type: index === 0 ? "large" : "small"
            }));
            
            setLargeStory(formattedStories.find(story => story.type === "large"));
            setSmallStories(formattedStories.filter(story => story.type === "small"));
          }
        }
      } catch (err) {
        console.error("Error loading experiences data:", err);
        setError("Failed to load experiences data");
      } finally {
        setLoading(false);
      }
    };
    
    loadExperiencesData();
  }, []);
  
  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 350, behavior: 'smooth' });
      
      setTimeout(() => {
        if (scrollContainerRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
          if (scrollLeft + clientWidth >= scrollWidth - 50) {
            scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
          }
        }
      }, 500);
    }
  };

  return (
    <section className="w-full py-12 md:py-16 overflow-hidden relative">
      <div className="max-w-[1400px] mx-auto w-full">
        {/* Section Heading */}
        <header className="flex flex-col items-center mb-8 md:mb-10">
          <h2 className="text-2xl md:text-3xl font-semibold text-[#163A8E] mb-2 text-center">
            {sectionData?.title || "Real Travel Vibes"}
          </h2>
          <p className="text-base md:text-xl font-normal text-[rgba(0,0,0,0.6)] text-center">
            {sectionData?.description || "Unforgettable adventures and unique cultural encounters"}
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
        
        {/* Travel Stories - Layout with fixed large card and scrollable small cards */}
        {!loading && !error && largeStory && smallStories.length > 0 && (
          <div className="flex flex-col md:flex-row gap-6">
            {/* Large Story Card - Fixed on the left */}
            <div className="flex-shrink-0">
              <Link to={`/article/${largeStory.responseId}`} className="no-underline">
                <LargeTravelStoryCard 
                  imageSrc={largeStory.image}
                  title={largeStory.title}
                />
              </Link>
            </div>
            
            {/* Small Stories Column - Scrollable horizontally */}
            <div 
              ref={scrollContainerRef}
              className="flex flex-row gap-6 overflow-x-auto scrollbar-hide pb-4"
            >
              {smallStories.map((story) => (
                <Link to={`/article/${story.responseId}`} key={story.responseId} className="no-underline flex-shrink-0">
                  <SmallTravelStoryCard 
                    imageSrc={story.image}
                    title={story.title}
                    description={story.description}
                  />
                </Link>
              ))}
            </div>
          </div>
        )}
        
        {/* Navigation Button - Positioned relative to section but outside of max-width container */}
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10">
          <button 
            onClick={scrollRight}
            className="flex items-center justify-center w-10 h-10 rounded-full border border-[#163A8E] bg-white shadow-md cursor-pointer"
            aria-label="More travel stories"
          >
            <img 
              src="/images/icons/white-arrow.svg" 
              alt="" 
              className="w-6 h-6"
            />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TravelVibesSection;
