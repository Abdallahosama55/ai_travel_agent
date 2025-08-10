import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchItinerariesData } from '../../../services/exploreService';

const TripPlanCard = ({ imageSrc, title, height = "small" }) => {
  const heightClass = height === "tall" ? "h-[504px]" : "h-[304px]";

  return (
    <div className={`w-full ${heightClass} bg-white rounded-2xl overflow-hidden`}>
      {/* Container with flexbox for positioning */}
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

const TripPlanColumn = ({ items }) => {
  if (!items || items.length === 0) {
    return null;
  }
  
  if (items.length === 1) {
    return (
      <div className="w-[332px] flex justify-center items-center">
        <Link to={`/article/${items[0].responseId}`} className="no-underline">
          <TripPlanCard 
            imageSrc={items[0].image}
            title={items[0].title}
            height="tall"
          />
        </Link>
      </div>
    );
  }
  
  return (
    <div className="w-[332px] flex flex-col gap-6">
      {items.map((item) => (
        <Link to={`/article/${item.responseId}`} key={item.responseId} className="no-underline">
          <TripPlanCard 
            imageSrc={item.image}
            title={item.title}
            height="small"
          />
        </Link>
      ))}
    </div>
  );
};

const TripPlansSection = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sectionData, setSectionData] = useState(null);
  const [columns, setColumns] = useState([]);
  
  // Cargar datos de itinerarios desde la API
  useEffect(() => {
    const loadItinerariesData = async () => {
      try {
        setLoading(true);
        const { data, error } = await fetchItinerariesData();
        
        if (error) {
          setError(error);
          return;
        }
        
        if (data) {
          setSectionData(data);
          
          if (data.articles && Array.isArray(data.articles)) {
            console.log('Itineraries articles:', data.articles);
            
            if (data.articles.length === 0) {
              setError('There are no itineraries available at this time');
              setLoading(false);
              return;
            }
            
            const formattedPlans = data.articles.map((article, index) => ({
              responseId: article.response_id,
              image: article.cover || `/images/explore-imgs/section 7/${(index % 6) + 1}.jpg`,
              title: article.title,
              type: index % 3 === 0 || index % 3 === 2 ? "single" : "stacked",
              position: index % 2 === 0 ? "top" : "bottom"
            }));
            
            const columnsData = [];
            
            let paddedPlans = [...formattedPlans];
            while (paddedPlans.length < 6) {
              paddedPlans = paddedPlans.concat(formattedPlans);
            }
            paddedPlans = paddedPlans.slice(0, 6);
            
            const article1 = {...paddedPlans[0], type: "single"};
            const article2 = {...paddedPlans[1], type: "stacked", position: "top"};
            const article3 = {...paddedPlans[2], type: "stacked", position: "bottom"};
            const article4 = {...paddedPlans[3], type: "single"};
            const article5 = {...paddedPlans[4], type: "stacked", position: "top"};
            const article6 = {...paddedPlans[5], type: "stacked", position: "bottom"};
            
            columnsData.push([article1]);
            columnsData.push([article2, article3]);
            columnsData.push([article4]);
            columnsData.push([article5, article6]);
            
            setColumns(columnsData);
          }
        }
      } catch (err) {
        console.error("Error loading itineraries data:", err);
        setError("Failed to load itineraries data");
      } finally {
        setLoading(false);
      }
    };
    
    loadItinerariesData();
  }, []);

  return (
    <section className="w-full py-12 md:py-16">
      <div className="max-w-[1400px] mx-auto w-full">
        {/* Section Heading */}
        <header className="flex flex-col items-center mb-8 md:mb-10">
          <h2 className="text-2xl md:text-3xl font-semibold text-[#163A8E] mb-2 text-center">
            {sectionData?.title || "Perfect Trip Plans"}
          </h2>
          <p className="text-base md:text-xl font-normal text-[rgba(0,0,0,0.6)] text-center">
            {sectionData?.description || "Ready Made Plans For 1-Day To 14-Day Trips"}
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
        
        {/* Trip Plans Grid - Using flexbox for responsive layout */}
        {!loading && !error && columns.length > 0 && (
          <div className="flex flex-col md:flex-row gap-6 w-full justify-center">
            {columns.map((column, index) => (
              <TripPlanColumn key={index} items={column} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default TripPlansSection;
