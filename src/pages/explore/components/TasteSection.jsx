import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchFoodCultureData } from '../../../services/exploreService';

const FoodCard = ({ imageSrc, title }) => {
  return (
    <div className="w-full h-full bg-white rounded-2xl overflow-hidden">
      <div className="w-full h-full flex flex-col">
        {/* Image container */}
        <div className="w-full h-full flex-grow">
          <img 
            src={imageSrc} 
            alt={title} 
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>
        
        {/* Gradient overlay with text positioned at bottom using margin-top negative */}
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

const LargeFoodCard = ({ imageSrc, title }) => {
  return (
    <div className="w-full h-full bg-white rounded-2xl overflow-hidden">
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

const TasteSection = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sectionData, setSectionData] = useState(null);
  const [foodItems, setFoodItems] = useState([]);
  
  useEffect(() => {
    const loadFoodCultureData = async () => {
      try {
        setLoading(true);
        const { data, error } = await fetchFoodCultureData();
        
        if (error) {
          setError(error);
        } else if (data) {
          setSectionData(data);
          
          if (data.articles && Array.isArray(data.articles) && data.articles.length > 0) {
            console.log('Food & Culture articles:', data.articles);
            
            const articlesWithImages = data.articles.filter(article => article.cover);
            let largeArticle = null;
            let remainingArticles = [];
            
            if (articlesWithImages.length > 0) {
              largeArticle = articlesWithImages.reduce((prev, current) => 
                (prev.overvie?.length > current.overvie?.length) ? prev : current
              );
              
              remainingArticles = data.articles.filter(article => 
                article.response_id !== largeArticle.response_id
              );
            } else {
              largeArticle = data.articles.reduce((prev, current) => 
                (prev.overvie?.length > current.overvie?.length) ? prev : current
              );
              
              remainingArticles = data.articles.filter(article => 
                article.response_id !== largeArticle.response_id
              );
            }
            
            const defaultFoodImage = "/images/explore-imgs/section3/3.jpg"; // Usamos una imagen existente como respaldo
            
            const formattedLargeItem = {
              responseId: largeArticle.response_id,
              image: largeArticle.cover || defaultFoodImage,
              title: largeArticle.title,
              isLarge: true
            };
            
            const formattedSmallItems = remainingArticles.slice(0, 4).map((article, index) => ({
              responseId: article.response_id,
              image: article.cover || `/images/explore-imgs/section3/${index + 1}.jpg`,
              title: article.title,
              isLarge: false
            }));
            
            setFoodItems([formattedLargeItem, ...formattedSmallItems]);
          }
        }
      } catch (err) {
        console.error("Error loading food culture data:", err);
        setError("Failed to load food culture data");
      } finally {
        setLoading(false);
      }
    };
    
    loadFoodCultureData();
  }, []);
  
  const displayFoodItems = foodItems;

  const largeItem = displayFoodItems.find(item => item.isLarge);
  const smallItems = displayFoodItems.filter(item => !item.isLarge);

  return (
    <section className="w-full py-12 md:py-16">
      <div className="flex flex-col max-w-[1400px] mx-auto w-full ">
        {/* Section Heading */}
        <header className="flex flex-col items-center mb-8 md:mb-10">
          <h2 className="text-2xl md:text-3xl font-semibold text-[#163A8E] mb-2 text-center">
            {sectionData?.title || "Taste The Tradition"}
          </h2>
          <p className="text-base md:text-xl font-normal text-[rgba(0,0,0,0.6)] text-center">
            {sectionData?.description || "Dive Into Local Cuisines, Traditions, And Customs"}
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
        
        {/* Food Cards Grid Layout */}
        {!loading && !error && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* First column - Small cards */}
          <div className="col-span-1 lg:col-span-3 grid grid-cols-1 gap-6 auto-rows-fr">
            {smallItems.slice(0, 2).map((item) => (
              <Link to={`/article/${item.responseId || item.id}`} key={item.responseId || item.id} className="no-underline aspect-auto h-auto lg:h-[304px]">
                <FoodCard 
                  imageSrc={item.image}
                  title={item.title}
                />
              </Link>
            ))}
          </div>
          
          {/* Middle column - Large card */}
          <div className="col-span-1 lg:col-span-6 aspect-[688/632] min-h-[500px] lg:min-h-[632px]">
            {largeItem && (
              <Link to={`/article/${largeItem.responseId || largeItem.id}`} className="no-underline h-full block">
                <LargeFoodCard 
                  imageSrc={largeItem.image}
                  title={largeItem.title}
                />
              </Link>
            )}
          </div>
          
          {/* Last column - Small cards */}
          <div className="col-span-1 lg:col-span-3 grid grid-cols-1 gap-6 auto-rows-fr">
            {smallItems.slice(2, 4).map((item) => (
              <Link to={`/article/${item.responseId || item.id}`} key={item.responseId || item.id} className="no-underline aspect-auto h-auto lg:h-[304px]">
                <FoodCard 
                  imageSrc={item.image}
                  title={item.title}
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

export default TasteSection;
