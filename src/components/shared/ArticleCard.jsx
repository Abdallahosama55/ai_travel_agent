import React from 'react';
import { Link } from 'react-router-dom';

const ArticleCard = ({ imageSrc, title, date }) => {
  return (
    <div className="w-full md:w-[332px] bg-white rounded-2xl  overflow-hidden">
      <div className="p-3 flex flex-col gap-3">
        {/* Image Container */}
        <div className="w-full h-[231px] rounded-lg overflow-hidden">
          <img 
            src={imageSrc} 
            alt={title} 
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Text Content */}
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-xl leading-9 text-[rgba(0,0,0,0.88)] line-clamp-2">
            {title}
          </h3>
          <p className="text-sm text-[rgba(0,0,0,0.6)] font-medium">
            {date}
          </p>
        </div>
      </div>
    </div>
  );
};

// Wrapped with Link for navigation
const ArticleCardWithLink = ({ imageSrc, title, date, link }) => {
  return (
    <Link to={link} className="no-underline">
      <ArticleCard 
        imageSrc={imageSrc}
        title={title}
        date={date}
      />
    </Link>
  );
};

export { ArticleCard, ArticleCardWithLink };
