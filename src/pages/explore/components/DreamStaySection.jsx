import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchHotelGuidesData } from '../../../services/exploreService';

const HotelCard = ({ imageSrc, title }) => {
  return (
    <div className="w-[335px] h-[304px] bg-white rounded-2xl overflow-hidden flex-shrink-0">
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

const DreamStaySection = () => {
  const scrollContainerRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sectionData, setSectionData] = useState(null);
  const [hotels, setHotels] = useState([]);
  
  useEffect(() => {
    const loadHotelGuidesData = async () => {
      try {
        setLoading(true);
        const { data, error } = await fetchHotelGuidesData();
        
        if (error) {
          setError(error);
        } else if (data) {
          setSectionData(data);
          
          if (data.articles && Array.isArray(data.articles)) {
            console.log('Hotel guides articles:', data.articles);
            
            const formattedHotels = data.articles.map(article => ({
              responseId: article.response_id,
              image: article.cover || "/images/explore-imgs/section 4/1.jpg", // Imágenes por defecto si no hay cover
              title: article.title
            }));
            
            setHotels(formattedHotels);
          }
        }
      } catch (err) {
        console.error("Error loading hotel guides data:", err);
        setError("Failed to load hotel guides data");
      } finally {
        setLoading(false);
      }
    };
    
    loadHotelGuidesData();
  }, []);

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      
      if (scrollLeft + clientWidth + 100 >= scrollWidth) {
        scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        scrollContainerRef.current.scrollBy({ left: 350, behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="w-full py-12 md:py-16">
      <div className="max-w-[1400px] mx-auto w-full">
        <div className="w-full bg-[#163A8E] rounded-2xl flex flex-col lg:flex-row relative ">
          <div className="w-full lg:w-[300px] p-8 md:p-8 flex flex-col ">
            <h2 className="text-2xl md:text-3xl font-semibold text-white leading-[48px]">
              {sectionData?.title || "Dream Stay Finder"}
            </h2>
            <p className="text-lg md:text-xl font-medium text-white/90 leading-[30px] mb-4">
              {sectionData?.description || "Best places to stay, hotel comparisons, and neighborhood insights"}
            </p>
            <div className="w-[84px] h-[84px] mt-auto">
              <img 
                src="/images/categories/hotel-guides.svg" 
                alt="Hotel Guides" 
                className="w-full h-full object-contain transform -rotate-[18deg]"
              />
            </div>
          </div>
          
          <div className="flex-1 p-8 md:px-0 relative overflow-hidden">
            {loading && (
              <div className="w-full flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
              </div>
            )}
            
            {error && (
              <div className="w-full text-center text-white py-6">
                {error}
              </div>
            )}
            
            {!loading && !error && (
              <div 
                ref={scrollContainerRef}
                className="w-full flex overflow-x-auto gap-6 hide-scrollbar"
              >
                {hotels.map((hotel) => (
                  <Link to={`/article/${hotel.responseId}`} key={hotel.responseId} className="no-underline">
                    <HotelCard 
                      imageSrc={hotel.image}
                      title={hotel.title}
                    />
                  </Link>
                ))}
              </div>
            )}
            
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10">
              <button 
                onClick={scrollRight}
                className="flex items-center justify-center w-10 h-10 rounded-full border border-[#163A8E] bg-white shadow-md cursor-pointer"
                aria-label="Next hotels"
              >
                <img 
                  src="/images/icons/white-arrow.svg" 
                  alt="" 
                  className="w-6 h-6"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DreamStaySection;
