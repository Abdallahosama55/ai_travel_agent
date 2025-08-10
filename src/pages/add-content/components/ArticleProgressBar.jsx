import React, { useState, useEffect } from 'react';

const ArticleProgressBar = ({ 
  isVisible, 
  articles, 
  successMessage, 
  onComplete, 
  key
}) => {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isArticleReady, setIsArticleReady] = useState(false);
  
  useEffect(() => {
    setLoadingProgress(0);
    setIsArticleReady(false);
  }, [key]);

  useEffect(() => {
    let progressInterval;
    
    if (isVisible && !isArticleReady && loadingProgress < 100) {
      const totalDuration = 50000; 
      const interval = 500; 
      const increment = 100 / (totalDuration / interval); 
      
      progressInterval = setInterval(() => {
        setLoadingProgress(prev => {
          const newProgress = Math.min(prev + increment, 100);
          
          if (newProgress >= 100) {
            setIsArticleReady(true);
            if (onComplete) onComplete();
            clearInterval(progressInterval);
          }
          
          return newProgress;
        });
      }, interval);
    }
    
    return () => {
      if (progressInterval) {
        clearInterval(progressInterval);
      }
    };
  }, [isVisible, isArticleReady, loadingProgress, onComplete]);

  if (!isVisible) return null;

  return (
    <div className="w-full bg-green-50 border border-green-200 text-green-600 text-sm mt-5 p-4 rounded-md text-center">
      {successMessage && <p className="mb-3">{successMessage}</p>}
      
      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4 dark:bg-[#a5abb6] overflow-hidden">
        <div 
          className="bg-[#A126A6] h-2.5 rounded-full transition-all duration-500 ease-out" 
          style={{ width: `${loadingProgress}%` }}
        ></div>
      </div>
      
      <p className="text-xs text-gray-500 mb-3">
        {isArticleReady ? 'Article ready to view!' : `Preparing your article... ${Math.round(loadingProgress)}%`}
      </p>
      
      {isArticleReady && articles && articles.length > 0 ? (
        <div className="w-full mt-3">
          <h3 className="text-sm font-semibold mb-2 text-gray-700">Available Articles:</h3>
          <div className="flex flex-col gap-2 max-h-60 overflow-y-auto p-2 border border-gray-200 rounded-md bg-white">
            {articles.map((article, index) => (
              <div key={index} className="flex justify-between items-center p-2 border-b border-gray-100 last:border-0">
                <p className="text-sm text-gray-700 flex-1 mr-2 line-clamp-1">{article.heading}</p>
                <a 
                  href={article.url ? article.url.replace('https://backendmongez.mutqinai.com/api/v1/article/', '/article/') : '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs px-3 py-1 bg-[#A126A6] text-white rounded-md hover:bg-[#8a1f8e] whitespace-nowrap"
                >
                  Go to this article
                </a>
              </div>
            ))}
          </div>
        </div>
      ) : !isArticleReady ? (
        <button 
          disabled
          className="inline-block mt-2 px-4 py-2 text-white rounded-md text-center bg-gray-400 cursor-not-allowed"
        >
          Preparing Articles...
        </button>
      ) : (
        <p className="text-sm text-gray-500 mt-2">No articles available</p>
      )}
    </div>
  );
};

export default ArticleProgressBar;
