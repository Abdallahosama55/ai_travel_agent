import React from 'react';
import { Link } from 'react-router-dom';

const CategoryCard = ({ icon, title, description }) => {
  return (
    <div className="box-border flex flex-row items-center p-4 gap-4 w-full  bg-white border border-solid border-[rgba(22,58,142,0.5)] rounded-2xl hover:shadow-md transition-all duration-300">
      <div className="flex flex-row items-center gap-4 flex-grow">
        {/* Icon */}
        <div className="w-14 h-14 flex-shrink-0">
          <img src={icon} alt={title} className="w-full h-full object-contain" />
        </div>
        
        {/* Content */}
        <div className="flex flex-col justify-center gap-2">
          <h3 className="font-medium text-base text-[rgba(0,0,0,0.88)]">{title}</h3>
          <p className="font-normal text-base text-[rgba(0,0,0,0.6)]">{description}</p>
        </div>
      </div>
      
      {/* Arrow */}
      <div className="w-6 h-6 flex-shrink-0">
        <img src="/images/icons/arrow2.svg" alt="Arrow Right" className="w-full h-full object-contain" />
      </div>
    </div>
  );
};

const CategoriesSection = () => {
  const categories = [
    {
      id: 1,
      icon: "/images/categories/destinations.svg",
      title: "Destinations",
      apiTag: "Destinations", 
      description: "Discover detailed travel guides by country, city, and hidden gems",
      link: "/categories/destinations"
    },
    {
      id: 2,
      icon: "/images/categories/travel-tips.svg",
      title: "Travel Tips",
      apiTag: "Travel Tips", 
      description: "Essential advice for safe, smart, stress-free travel",
      link: "/categories/travel-tips"
    },
    {
      id: 3,
      icon: "/images/categories/food-culture.svg",
      title: "Food & Culture",
      apiTag: "Food & Culture", 
      description: "Dive into local cuisines, traditions, and customs",
      link: "/categories/food-culture"
    },
    {
      id: 4,
      icon: "/images/categories/itineraries.svg",
      title: "Itineraries",
      apiTag: "Itineraries", 
      description: "Ready made plans for 1-day to 14-day trips",
      link: "/categories/itineraries"
    },
    {
      id: 5,
      icon: "/images/categories/hotel-guides.svg",
      title: "Hotel Guides",
      apiTag: "Hotel Guides", 
      description: "Best places to stay, hotel comparisons, and neighborhood insights",
      link: "/categories/hotel-guides"
    },
    {
      id: 6,
      icon: "/images/categories/experiences.svg",
      title: "Experiences",
      apiTag: "Experiences", 
      description: "Top activities, tours and local things to do",
      link: "/categories/experiences"
    },
    {
      id: 7,
      icon: "/images/categories/events.svg",
      title: "Events",
      apiTag: "Events", 
      description: "Festivals, concerts, and cultural events by date and region",
      link: "/categories/events"
    },
    {
      id: 8,
      icon: "/images/categories/travel-news.svg",
      title: "Travel News",
      apiTag: "Travel News", 
      description: "Latest updates, entry requirements, and trending travel topics",
      link: "/categories/travel-news"
    }
  ];

  return (
    <div className="flex flex-col justify-center items-center py-12 md:py-10  gap-6 w-full">
      <h2 className="text-2xl md:text-3xl font-semibold text-[#163A8E] mb-2">Our Categories</h2>
      
      <div className="flex flex-col w-full max-w-[1400px] gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.slice(0, 2).map(category => (
            <Link to={category.link} key={category.id} className="no-underline">
              <CategoryCard 
                icon={category.icon} 
                title={category.title} 
                description={category.description} 
              />
            </Link>
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.slice(2, 4).map(category => (
            <Link to={category.link} key={category.id} className="no-underline">
              <CategoryCard 
                icon={category.icon} 
                title={category.title} 
                description={category.description} 
              />
            </Link>
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.slice(4, 6).map(category => (
            <Link to={category.link} key={category.id} className="no-underline">
              <CategoryCard 
                icon={category.icon} 
                title={category.title} 
                description={category.description} 
              />
            </Link>
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.slice(6, 8).map(category => (
            <Link to={category.link} key={category.id} className="no-underline">
              <CategoryCard 
                icon={category.icon} 
                title={category.title} 
                description={category.description} 
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoriesSection;
