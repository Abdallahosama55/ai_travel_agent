import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import CategoryHeroSection from './components/CategoryHeroSection';
import CategoriesSection from '../explore/components/CategoriesSection';
import FeaturedArticlesSection from './components/FeaturedArticlesSection';
import { fetchArticlesByCategory } from '../../services/api';

const categoryData = {
  destinations: {
    title: "Destinations",
    description: "Discover detailed travel guides by country, city, and hidden gems around the world. From bustling metropolises to tranquil retreats, find your next perfect getaway.",
    backgroundImage: "/images/explore-imgs/explore-hero.svg"
  },
  "travel-tips": {
    title: "Travel Tips",
    description: "Essential advice for safe, smart, stress-free travel. Learn how to pack efficiently, navigate foreign customs, manage your budget, and make the most of every journey.",
    backgroundImage: "/images/explore-imgs/explore-hero.svg"
  },
  "food-culture": {
    title: "Food & Culture",
    description: "Dive into local cuisines, traditions, and customs from around the world. Explore authentic recipes, cultural festivals, and the stories behind beloved traditions.",
    backgroundImage: "/images/explore-imgs/explore-hero.svg"
  },
  itineraries: {
    title: "Itineraries",
    description: "Ready-made plans for 1-day to 14-day trips. Follow our expert-crafted itineraries or use them as inspiration to create your own perfect journey.",
    backgroundImage: "/images/explore-imgs/explore-hero.svg"
  },
  "hotel-guides": {
    title: "Hotel Guides",
    description: "Best places to stay, hotel comparisons, and neighborhood insights. From luxury resorts to charming boutique hotels, find the perfect accommodation for your style and budget.",
    backgroundImage: "/images/explore-imgs/explore-hero.svg"
  },
  experiences: {
    title: "Experiences",
    description: "Top activities, tours and local things to do in destinations worldwide. Discover unique adventures that will make your trip truly unforgettable.",
    backgroundImage: "/images/explore-imgs/explore-hero.svg"
  },
  events: {
    title: "Events",
    description: "Festivals, concerts, and cultural events by date and region. Plan your travels around unforgettable experiences and celebrations around the world.",
    backgroundImage: "/images/explore-imgs/explore-hero.svg"
  },
  "travel-news": {
    title: "Travel News",
    description: "Latest updates, entry requirements, and trending travel topics. Stay informed about everything that might affect your travel plans.",
    backgroundImage: "/images/explore-imgs/explore-hero.svg"
  }
};

const CategoryPage = () => {
  const { category } = useParams();
  const [articles, setArticles] = useState([]);
  const [categoryInfo, setCategoryInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getApiTag = (categorySlug) => {
    const slugToApiTag = {
      'destinations': 'Destinations',
      'travel-tips': 'Travel Tips',
      'food-culture': 'Food & Culture',
      'itineraries': 'Itineraries',
      'hotel-guides': 'Hotel Guides',
      'experiences': 'Experiences',
      'events': 'Events',
      'travel-news': 'Travel News'
    };
    
    return slugToApiTag[categorySlug] || categorySlug;
  };

  useEffect(() => {
    setArticles([]);
    setCategoryInfo(null);
    setError(null);
    
    const loadCategoryData = async () => {
      if (!category) return;
      
      try {
        setLoading(true);
        
        const catData = categoryData[category];
        setCategoryInfo(catData);
        
        const apiTag = getApiTag(category);
        const { data, error } = await fetchArticlesByCategory(apiTag);
        
        if (error) {
          throw new Error(error);
        }
        
        if (data && data.results && data.results[apiTag]) {
          const apiArticles = data.results[apiTag].map(article => ({
            id: article.response_id,
            title: article.title,
            image: article.cover,
            date: article.updated_at || article.created_at
          }));
          
          setArticles(apiArticles);
        } else {
          setArticles([]);
        }
      } catch (err) {
        console.error('Error loading category data:', err);
        setError('Failed to load articles. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    
    loadCategoryData();
  }, [category]);

  return (
    <div className="w-full flex flex-col items-center">
      {/* Hero Section */}
      
      {categoryInfo && (
        <CategoryHeroSection 
          title={categoryInfo.title}
          description={categoryInfo.description}
          backgroundImage={categoryInfo.backgroundImage}
        />
        
      )}
      <div className="w-full ">
        <CategoriesSection />
      </div>
      {error && (
        <div className="w-full max-w-[1400px] text-red-500 text-center py-8">
          {error}
        </div>
      )}
      
      {loading ? (
        <div className="w-full max-w-[1400px] text-center py-16">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent motion-reduce:animate-[spin_1.5s_linear_infinite]" role="status">
            <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">Loading...</span>
          </div>
          <p className="mt-4">Loading articles...</p>
        </div>
      ) : (
        articles.length > 0 ? (
          <FeaturedArticlesSection 
            categoryTitle={categoryInfo ? `${categoryInfo.title} Articles` : 'Articles'}
            articles={articles}
          />
        ) : !loading && !error && (
          <div className="w-full max-w-[1400px] text-center py-16">
            <p>No articles found for this category.</p>
          </div>
        )
      )}
      
      
    </div>
  );
};

export default CategoryPage;