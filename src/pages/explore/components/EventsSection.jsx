import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchEventsData } from '../../../services/exploreService';

const EventCard = ({ imageSrc, title, isWide = false }) => {
  const widthClass = isWide ? "w-full lg:w-[925px]" : "w-full lg:w-[451px]";

  return (
    <div className={`${widthClass} h-[400px] bg-white rounded-2xl overflow-hidden`}>
      <div className="w-full h-full flex flex-col">
        <div className="w-full h-full flex-grow">
          <img 
            src={imageSrc} 
            alt={title} 
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>
        
        <div className={`w-full ${isWide ? 'h-[84px]' : 'h-[104px]'} mt-[-104px] flex flex-col justify-end bg-gradient-to-t from-black via-black/50 to-transparent z-10`}>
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

const EventsSection = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sectionData, setSectionData] = useState(null);
  const [events, setEvents] = useState([]);
  
  useEffect(() => {
    const loadEventsData = async () => {
      try {
        setLoading(true);
        const { data, error } = await fetchEventsData();
        
        if (error) {
          setError(error);
        } else if (data) {
          setSectionData(data);
          
          if (data.articles && Array.isArray(data.articles)) {
            console.log('Events articles:', data.articles);
            
            const formattedEvents = data.articles.map((article, index) => ({
              responseId: article.response_id,
              image: article.cover || `/images/explore-imgs/section 5/${(index % 4) + 1}.jpg`, 
              title: article.title,
              isWide: index % 3 === 0 
            }));
            
            setEvents(formattedEvents);
          }
        }
      } catch (err) {
        console.error("Error loading events data:", err);
        setError("Failed to load events data");
      } finally {
        setLoading(false);
      }
    };
    
    loadEventsData();
  }, []);
  
  const topRowEvents = events.length > 0 ? events.slice(0, 2) : [];
  const bottomRowEvents = events.length > 2 ? events.slice(2, 4) : [];

  return (
    <section className="w-full py-12 md:py-16">
      <div className="max-w-[1400px] mx-auto w-full">
        <header className="flex flex-col items-center mb-8 md:mb-10">
          <h2 className="text-2xl md:text-3xl font-semibold text-[#163A8E] mb-2 text-center">
            {sectionData?.title || "Global Event Radar"}
          </h2>
          <p className="text-base md:text-xl font-normal text-[rgba(0,0,0,0.6)] text-center">
            {sectionData?.description || "Festivals, Concerts, And Cultural Events By Date And Region"}
          </p>
        </header>
        
        {loading && (
          <div className="w-full flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        )}
        
        {error && (
          <div className="w-full text-center text-red-500 py-6">
            {error}
          </div>
        )}
        
        {!loading && !error && (
          <div className="flex flex-col gap-6">
            {/* Top Row */}
            <div className="flex flex-col lg:flex-row gap-6">
              {topRowEvents.map((event) => (
                <Link to={`/article/${event.responseId}`} key={event.responseId} className={`no-underline ${event.isWide ? 'flex-grow-0 lg:flex-grow' : 'flex-1'}`}>
                  <EventCard 
                    imageSrc={event.image}
                    title={event.title}
                    isWide={event.isWide}
                  />
                </Link>
              ))}
            </div>
            
            {/* Bottom Row */}
            <div className="flex flex-col lg:flex-row gap-6">
              {bottomRowEvents.map((event) => (
                <Link to={`/article/${event.responseId}`} key={event.responseId} className={`no-underline ${event.isWide ? 'flex-grow-0 lg:flex-grow' : 'flex-1'}`}>
                  <EventCard 
                    imageSrc={event.image}
                    title={event.title}
                    isWide={event.isWide}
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

export default EventsSection;
