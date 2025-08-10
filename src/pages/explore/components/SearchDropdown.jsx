import React from 'react';
import { Link } from 'react-router-dom';

const RatingStars = ({ rating }) => {
  const maxStars = 5;
  const fullStars = rating ? Math.floor(rating) : 0;
  
  return (
    <div className="flex">
      {[...Array(maxStars)].map((_, index) => (
        <span key={index} className={`text-[${index < fullStars ? '#FF385C' : '#D3D3D3'}]`}>
          <svg className="w-4 h-4" fill="#9c25a0" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z"></path>
          </svg>
        </span>
      ))}
    </div>
  );
};

const SearchResultItem = ({ item }) => {
  const itemUrl = item.destinationUrl || `/article/${item.responseId}`;
  
  const isExternalLink = itemUrl.startsWith('http');
  
  const content = (
    <div className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded-md cursor-pointer no-underline">
      <div className="w-12 h-12 flex-shrink-0 overflow-hidden rounded">
        <img 
          src={item.image || '/images/explore-imgs/placeholder.jpg'} 
          alt={item.name} 
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = '/images/explore-imgs/placeholder.jpg';
          }}
        />
      </div>
      
      <div className="flex flex-col flex-grow">
        <h4 className="text-sm font-medium text-[rgba(0,0,0,0.88)] m-0">{item.name}</h4>
        <div className="flex items-center gap-1">
          <span className="text-xs text-gray-500">
            ({item.type})
          </span>
          {item.location && (
            <span className="text-xs text-gray-500">
              {item.location}
            </span>
          )}
        </div>
        {item.rating && <RatingStars rating={item.rating} />}
      </div>
    </div>
  );
  
  return isExternalLink ? (
    <a href={itemUrl} target="_blank" rel="noopener noreferrer" className="no-underline text-inherit">
      {content}
    </a>
  ) : (
    <Link to={itemUrl} className="no-underline text-inherit">
      {content}
    </Link>
  );
};

const SearchDropdown = ({ results, isVisible, maxHeight = 300 }) => {
  if (!isVisible || !results || results.length === 0) {
    return null;
  }
  
  const categorizedResults = {};
  
  results.forEach(item => {
    const category = item.type || 'Other';
    if (!categorizedResults[category]) {
      categorizedResults[category] = [];
    }
    categorizedResults[category].push(item);
  });
  
  const categoryNames = Object.keys(categorizedResults);
  const topCategories = ['Destination', 'Hotel', 'Restaurant', 'Attraction', 'Article'];
  const sortedCategories = [
    ...topCategories.filter(cat => categorizedResults[cat]),
    ...categoryNames.filter(cat => !topCategories.includes(cat))
  ];
  
  return (
    <div 
      className="absolute top-full left-0 w-full bg-white rounded-lg shadow-md z-50 mt-1 overflow-hidden border border-gray-200"
      style={{ maxHeight: `${maxHeight}px` }}
    >
      <div className="overflow-y-auto w-full p-2" style={{ maxHeight: `${maxHeight - 4}px` }}>
        {sortedCategories.length > 0 ? (
          sortedCategories.map(category => (
            <div key={category} className="mb-3 last:mb-0">
              <h3 className="text-xs font-semibold text-gray-500 mb-1 px-2">
                {category === 'Destination' ? 'Popular Destinations' : 
                 category === 'Hotel' ? 'Hotels' :
                 category === 'Restaurant' ? 'Restaurants' :
                 category === 'Attraction' ? 'Attractions' : 
                 category}
              </h3>
              <div className="flex flex-col gap-1">
                {categorizedResults[category].map((item, index) => (
                  <SearchResultItem key={`${item.id || item.responseId || index}`} item={item} />
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="py-4 px-2 text-center text-gray-500">
            No results found
          </div>
        )}
      </div>
      
      <div className="border-t border-gray-200 p-2">
        <button className="w-full flex items-center gap-2 p-2 hover:bg-gray-100 rounded-md cursor-pointer">
          <div className="w-9 h-9 flex items-center justify-center bg-gray-100 rounded-full">
            <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 1 1 9.9 9.9L10 18.9l-4.95-4.95a7 7 0 0 1 0-9.9zM10 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" clipRule="evenodd"/>
            </svg>
          </div>
          <span className="text-md font-medium text-gray-800">Nearby</span>
        </button>
      </div>
    </div>
  );
};

export default SearchDropdown;
