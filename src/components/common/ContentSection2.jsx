import React, { useEffect, useRef, useCallback } from 'react';
import DOMPurify from 'dompurify';
import { setupDOMPurify } from '../../services';
import { useDataContext } from '../../services/useDataContext';
import { getTextDirection } from '../../utils/textUtils';

// Styles for links in the article content
const linkStyles = `
  a {
    color: #003F8A !important;
    text-decoration: none !important;
  }
`;

/**
 * Horizontal scrollable component for displaying image cards (attractions, hotels, restaurants)
 */
const ScrollableSection = ({ items, title }) => {
  const scrollRef = useRef(null);
  const scrollDistance = 220;

  const scrollLeft = useCallback(() => {
    scrollRef.current?.scrollBy({ left: -scrollDistance, behavior: 'smooth' });
  }, []);

  const scrollRight = useCallback(() => {
    scrollRef.current?.scrollBy({ left: scrollDistance, behavior: 'smooth' });
  }, []);

  if (!items || items.length === 0) return null;

  return (
    <div className="mt-8">
      {title && <h3 className="text-xl font-semibold text-[#003F8A] mb-4">{title}</h3>}
      
      <div className="relative">
        {/* Mobile Version with horizontal scroll */}
        <div className="block sm:hidden">
          <div className="relative">
            <div className="absolute w-full h-full flex justify-between items-center z-10 pointer-events-none">
              <button
                onClick={scrollLeft}
                className="flex justify-center items-center w-10 h-10 rounded-full border-none bg-black/10 hover:bg-black/20 backdrop-blur-sm transition-all duration-300 pointer-events-auto cursor-pointer -ml-4"
                aria-label="Previous"
              >
                <img src="/images/icons/white-arrow.svg" alt="Previous" className="w-6 h-6" />
              </button>
              <button
                onClick={scrollRight}
                className="flex justify-center items-center w-10 h-10 rounded-full border-none bg-black/10 hover:bg-black/20 backdrop-blur-sm transition-all duration-300 pointer-events-auto cursor-pointer mr-4"
                aria-label="Next"
              >
                <img src="/images/icons/white-arrow.svg" alt="Next" className="w-6 h-6 rotate-180" />
              </button>
            </div>
            <div
              ref={scrollRef}
              className="flex gap-4 overflow-x-auto py-2 hide-scrollbar"
              style={{
                scrollBehavior: 'smooth',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              }}
            >
              {items.map((item, i) => (
                <div key={i} className="flex-shrink-0 flex flex-col items-start w-[180px]">
                  <a 
                    href={item.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-[180px] h-[180px] object-cover rounded-lg mb-2" 
                      loading="lazy"
                    />
                    <span className="text-base font-semibold text-[#003F8A]">{item.name}</span>
                  </a>
                </div>
              ))}
            </div>
            <style>{`
              .hide-scrollbar::-webkit-scrollbar {
                display: none;
              }
            `}</style>
          </div>
        </div>

        {/* Desktop Version with grid layout */}
        <div className="hidden sm:grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {items.map((item, i) => (
            <a 
              key={i} 
              href={item.link}
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-start"
            >
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-[251px] h-[251px] object-cover rounded-lg mb-2" 
                loading="lazy"
              />
              <span className="text-lg font-semibold text-[#003F8A]">{item.name}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};


const ArticleSection = ({ section, isLast }) => {
  if (!section || !section.content) return null;

  return (
    <div className="mb-10">
      {/* Section HTML content rendered with sanitization */}
      {section.content.html && (
        <div 
          className="prose prose-lg max-w-none text-[rgba(0,0,0,0.85)] article-content"
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(section.content.html) }}
        />
      )}
      
      {/* Attractions for this section - new or legacy format */}
      {section.content.attractions?.length > 0 && (
        <ScrollableSection 
          items={section.content.attractions} 
          title="Top Rated Attractions" 
        />
      )}
      
      {/* Hotels for this section - new or legacy format */}
      {section.content.hotels?.length > 0 && (
        <ScrollableSection 
          items={section.content.hotels} 
          title="Top Rated Hotels" 
        />
      )}
      
      {/* Restaurants for this section - new or legacy format */}
      {section.content.restaurants?.length > 0 && (
        <ScrollableSection 
          items={section.content.restaurants} 
          title="Top Rated Restaurants" 
        />
      )}
      
      {/* Add a divider between sections except for the last one */}
      {!isLast && <div className="border-b border-[#a0ccd9] my-8"></div>}
    </div>
  );
};

/**
 * Main component for displaying the article content in sections
 */
const ContentDetailedSection = ({ articleId }) => {
  // Get data from context API
  const { getContentData, loading, error } = useDataContext();

  // Store articleId in sessionStorage if provided
  useEffect(() => {
    if (articleId) {
      sessionStorage.setItem('dubaiArticleId', articleId);
      console.log('Article ID stored:', articleId);
    }
  }, [articleId]);
  
  // Setup DOMPurify for sanitizing HTML content
  useEffect(() => {
    const cleanupDOMPurify = setupDOMPurify();
    return cleanupDOMPurify;
  }, []);
  
  // Get article data from context and handle the new data structure
  const rawData = getContentData();
  
  // Use the data directly from the DataContext without additional processing
  const articleData = rawData;

  // Handle various states
  if (!articleId && !sessionStorage.getItem('dubaiArticleId')) {
    return <div className="text-center p-8 text-red-600">No article ID found. Please generate an article first.</div>;
  }

  if (loading) {
    return <div className="text-center p-8">Loading article content...</div>;
  }

  if (error) {
    return <div className="text-center p-8 text-red-600">{error}</div>;
  }

  if (!articleData) {
    return <div className="text-center p-8">No content available</div>;
  }

  return (
    <>
      <style>{`
          ${linkStyles}
          
          .article-content h2 {
            color: #003F8A;
            font-size: 1.2rem;
            font-weight: 500;
          }
          
          .article-content h3 {
            color: #003F8A;
            font-size: 1.4rem;
            font-weight: 600;
            margin-top: 2rem;
            margin-bottom: 0.75rem;
          }
          
          [dir="rtl"] .article-content {
            text-align: right;
          }
          
          .article-content p {
            margin-bottom: 1.25rem;
            line-height: 1.8;
          }
          
          .article-content ul {
            list-style-type: disc;
            padding-left: 2rem;
            margin-bottom: 1.5rem;
          }
          
          .article-content li {
            margin-bottom: 0.5rem;
            position: relative;
          }
          
          .article-content li::before {
            content: '•';
            color: #003F8A;
            display: inline-block;
            position: absolute;
            left: -1.25rem;
          }
          
          .article-content strong {
            font-weight: 600;
            color: #003F8A;
          }
        `}</style>
      
      <section
        id="article-content"
        className="rounded-lg p-6 space-y-6 mx-auto"
        dir={getTextDirection(articleData.title)}
          style={{ backgroundColor: "#e5f0f5" }}
      >
        {/* Article title */}
        <h1 className="text-2xl md:text-3xl font-semibold text-[#003F8A] mb-6">
          {articleData.title}
        </h1>
        
        {/* Render all sections sequentially */}
        {articleData.sections.map((section, index) => (
          <ArticleSection 
            key={section.id} 
            section={section} 
            isLast={index === articleData.sections.length - 1}
          />
        ))}
        
      </section>
    </>
  );
};

export default ContentDetailedSection;