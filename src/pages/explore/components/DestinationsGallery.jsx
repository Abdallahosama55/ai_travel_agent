import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchDestinationsData } from '../../../services/exploreService';



const DestinationCard = ({ imageSrc, title }) => {
  return (
    <div className="w-full h-[304px] bg-white rounded-2xl overflow-hidden">
      <div className="w-full h-full flex flex-col relative">
        <div className="w-full h-full flex-grow">
          <img 
            src={imageSrc} 
            alt={title} 
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>
        
        <div className="w-full h-[104px] mt-[-104px] flex flex-col justify-end bg-gradient-to-t from-black via-black/80 to-transparent z-10">
          <div className="w-full px-4 pb-6">
            <h3 className="font-semibold text-xl md:text-2xl text-white leading-9 w-full">
              {title}
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

const DestinationsGallery = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sectionData, setSectionData] = useState(null);
  const [destinations, setDestinations] = useState([]);
  
  useEffect(() => {
    const loadDestinations = async () => {
      try {
        setLoading(true);
        const { data, error } = await fetchDestinationsData();
        
        if (error) {
          setError(error);
        } else if (data) {
          setSectionData(data);
          if (data.articles && Array.isArray(data.articles)) {
            const formattedDestinations = data.articles.map(article => ({
              responseId: article.response_id,
              image: article.cover || "/images/explore-imgs/default-destination.jpg", 
              title: article.title
            }));
            setDestinations(formattedDestinations);
          }
        }
      } catch (err) {
        console.error("Error loading destinations:", err);
        setError("Failed to load destinations data");
      } finally {
        setLoading(false);
      }
    };
    
    loadDestinations();
  }, []);
  
  const displayDestinations = destinations;

  return (
    <section className="w-full py-12 md:py-16">
  
      <div className="flex flex-col max-w-[1400px] mx-auto w-full ">
        <header className="flex flex-col items-center mb-8 md:mb-10">
          <h2 className="text-2xl md:text-3xl font-semibold text-[#163A8E] mb-2 text-center">
            {sectionData?.title || "Dream Destinations Await"}
          </h2>
          <p className="text-base md:text-xl font-normal text-[rgba(0,0,0,0.6)] text-center">
            {sectionData?.description || "Discover Detailed Travel Guides By Country, City, And Hidden Gems"}
          </p>
        </header>
        
        {loading && (
          <div className="w-full flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#A126A6]"></div>
          </div>
        )}
        
        {error && (
          <div className="w-full text-center text-red-600 py-6">
            {error}
          </div>
        )}
        
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayDestinations.map((destination) => (
              <Link 
                to={`/article/${destination.responseId || destination.id}`} 
                key={destination.responseId || destination.id} 
                className="no-underline"
              >
                <DestinationCard 
                  imageSrc={destination.image}
                  title={destination.title}
                  responseId={destination.responseId}
                />
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default DestinationsGallery;
