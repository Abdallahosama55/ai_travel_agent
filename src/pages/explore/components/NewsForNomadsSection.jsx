import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchTravelNewsData } from '../../../services/exploreService';

const NewsCard = ({ imageSrc, title }) => {
  return (
    <div className="w-full md:w-[332px] h-[304px] bg-white rounded-2xl overflow-hidden">
      <div className="w-full h-full flex flex-col">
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

const NewsForNomadsSection = () => {
  const scrollContainerRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sectionData, setSectionData] = useState(null);
  const [newsItems, setNewsItems] = useState([]);
  
  useEffect(() => {
    const loadTravelNewsData = async () => {
      try {
        setLoading(true);
        const { data, error } = await fetchTravelNewsData();
        
        if (error) {
          setError(error);
          return;
        }
        
        if (data) {
          setSectionData(data);
          
          if (data.articles && Array.isArray(data.articles)) {
            console.log('Travel news articles:', data.articles);
            
            if (data.articles.length === 0) {
              setError('No hay noticias de viaje disponibles en este momento');
              setLoading(false);
              return;
            }
            
            const formattedNews = data.articles.map((article, index) => ({
              responseId: article.response_id,
              image: article.cover || `/images/explore-imgs/section 9/${(index % 4) + 1}.jpg`, // Imágenes por defecto si no hay cover
              title: article.title
            }));
            
            setNewsItems(formattedNews);
          }
        }
      } catch (err) {
        console.error("Error loading travel news data:", err);
        setError("Failed to load travel news data");
      } finally {
        setLoading(false);
      }
    };
    
    loadTravelNewsData();
  }, []);
  
  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 356, behavior: 'smooth' }); // 332px width + 24px gap
      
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
    <section className="w-full py-12 md:py-16">
      <div className="max-w-[1400px] mx-auto w-full">
        {/* Section Heading */}
        <header className="flex flex-col items-center mb-8 md:mb-10">
          <h2 className="text-2xl md:text-3xl font-semibold text-[#163A8E] mb-2 text-center">
            {sectionData?.title || "News For Nomads"}
          </h2>
          <p className="text-base md:text-xl font-normal text-[rgba(0,0,0,0.6)] text-center">
            {sectionData?.description || "Latest Updates, Entry Requirements, And Trending Travel Topics"}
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
        
        {!loading && !error && newsItems.length > 0 && (
          <div className="relative">
            {/* Scrollable container */}
            <div 
              ref={scrollContainerRef}
              className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
            >
              {newsItems.map((item) => (
                <Link to={`/article/${item.responseId}`} key={item.responseId} className="no-underline flex-shrink-0">
                  <NewsCard 
                    imageSrc={item.image}
                    title={item.title}
                  />
                </Link>
              ))}
            </div>
            
            <div className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10">
              <button 
                onClick={scrollRight}
                className="flex items-center justify-center w-10 h-10 rounded-full border border-[#163A8E] bg-white shadow-md cursor-pointer"
                aria-label="More news"
              >
                <img 
                  src="/images/icons/white-arrow.svg" 
                  alt="" 
                  className="w-6 h-6"
                />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default NewsForNomadsSection;
