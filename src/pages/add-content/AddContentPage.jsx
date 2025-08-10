import React, { useState } from 'react';
import Checkbox from '../../components/common/Checkbox';
import RadioButton from '../../components/common/RadioButton';
import CountryDropdown from '../../components/common/CountryDropdown';
import { generateHeadings, generateArticle } from '../../services';
import ArticleProgressBar from './components/ArticleProgressBar';

const categories = [
  { id: 'destinations', name: 'Destinations', apiValue: 'Destinations' },
  { id: 'travel-tips', name: 'Travel Tips', apiValue: 'Travel Tips' },
  { id: 'food-culture', name: 'Food & Culture', apiValue: 'Food & Culture' },
  { id: 'itineraries', name: 'Itineraries', apiValue: 'Itineraries' },
  { id: 'hotel-guides', name: 'Hotel Guides', apiValue: 'Hotel Guides' },
  { id: 'events', name: 'Events', apiValue: 'Events' },
  { id: 'travel-news', name: 'Travel News', apiValue: 'Travel News' },
  { id: 'experiences', name: 'Experiences', apiValue: 'Experiences' }
];

const AddContentPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCreatingArticle, setIsCreatingArticle] = useState(false);
  const [generatedTitles, setGeneratedTitles] = useState([]);
  const [generationError, setGenerationError] = useState(null);
  const [articleError, setArticleError] = useState(null);
  const [articleSuccess, setArticleSuccess] = useState(null);
  const [generatedArticles, setGeneratedArticles] = useState([]);
  const [showProgress, setShowProgress] = useState(false);
  const [progressKey, setProgressKey] = useState(0); 
  
  const [language, setLanguage] = useState('ar');
  const [numHeadings, setNumHeadings] = useState(5);
  
  const handleCategoryChange = (id) => {
    setSelectedCategory(id);
  };

  const handleSearchChange = (value) => {
    if (value !== searchQuery) {
      setGeneratedTitles([]);
      setArticleSuccess(null);
      setGeneratedArticles([]);
      setShowProgress(false);
      setArticleError(null);
      setGenerationError(null);
    }
    
    setSearchQuery(value);
  };

  const getSelectedCategoryApiValue = () => {
    if (!selectedCategory) return null;
    const category = categories.find(cat => cat.id === selectedCategory);
    return category ? category.apiValue : null;
  };

  const handleTitleCheckboxChange = (index) => {
    setGeneratedTitles(prevTitles =>
      prevTitles.map((title, i) => (
        i === index ? { ...title, checked: !title.checked } : title
      ))
    );
  };

  const handleGenerateTitles = async () => {
    setGenerationError(null);
    
    if (!searchQuery.trim()) {
      setGenerationError('Please enter a topic in the search field');
      return;
    }
    
    const tagType = getSelectedCategoryApiValue();
    if (!tagType) {
      setGenerationError('Please select a category');
      return;
    }
    
    try {
      setIsGenerating(true);
      
      try {
        const { data, error } = await generateHeadings(
          searchQuery,
          language,
          numHeadings,
          tagType
        );
        
        if (error) {
          throw new Error(error);
        }
        
        if (data && Array.isArray(data)) {
          if (data.length === 0) {
            throw new Error('No titles found for the specified topic');
          }
          
          const newTitles = data.map((title, index) => ({
            id: `generated-${index}`,
            name: title,
            checked: index === 0
          }));
          
          setGeneratedTitles(newTitles);
        } else {
          throw new Error('Invalid API response format');
        }
      } catch (apiError) {
        if (apiError.code === 'ECONNABORTED') {
          throw new Error('Request timed out. Please try again later.');
        } else if (apiError.message === 'Network Error') {
          throw new Error('Network error. Please check your connection.');
        } else {
          throw apiError;
        }
      }
    } catch (err) {
      console.error('Error generating titles:', err);
      setGenerationError(err.message || 'Failed to generate titles');
      setGeneratedTitles([]);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleStartWriting = async () => {
    setArticleError(null);
    setArticleSuccess(null);
    setGeneratedArticles([]);
    setShowProgress(false); 
    
    const selectedHeadings = generatedTitles
      .filter(title => title.checked)
      .map(title => title.name);
    
    if (selectedHeadings.length === 0) {
      setArticleError('Please select at least one title');
      return;
    }
    
    const tagType = getSelectedCategoryApiValue();
    if (!tagType) {
      setArticleError('Please select a category');
      return;
    }
    
    try {
      setIsCreatingArticle(true);
      
      const { data, error } = await generateArticle(selectedHeadings, language, tagType, searchQuery);
      
      if (error) {
        throw new Error(error);
      }
      
      if (data) {
        if (data.articles && data.articles.length > 0) {
          console.log('Articles generated successfully:', data.articles);
            
          setGeneratedArticles(data.articles);
          setArticleSuccess('Articles created successfully!');
              
          setTimeout(() => {
            setProgressKey(prev => prev + 1); 
            setShowProgress(true); 
          }, 50);
              
          if (data.articles[0] && data.articles[0].url) {
            try {
              const article = data.articles[0];
              const url = new URL(article.url);
              const pathParts = url.pathname.split('/').filter(Boolean);
              let articleId = pathParts[pathParts.length - 1] || pathParts[pathParts.length - 2];
              
              if (articleId && articleId.endsWith('/')) {
                articleId = articleId.slice(0, -1);
              }
              
              console.log('Saved first articleId to sessionStorage:', articleId);
              sessionStorage.setItem('dubaiArticleId', articleId);
              sessionStorage.setItem('generatedArticle', JSON.stringify(article));
            } catch (err) {
              console.error('Error extracting articleId from URL:', err);
            }
          }
          return;
        }
        
        if (data.message) {
          console.log('Article generation started:', data.message);
          alert(`${data.message}\nEstimated time: ${data.estimated_time || 'Unknown'}`);
          return;
        }
      }
      
      throw new Error('Invalid response format from API');
    } catch (err) {
      console.error('Error generating article:', err);
      setArticleError(err.message || 'Failed to generate article');
      
      setShowProgress(false);
    } finally {
      setIsCreatingArticle(false);
    }
  };
  
  const handleProgressComplete = () => {
    console.log('Progress complete!');
  };

  return (
    <div className="flex justify-center items-center w-full py-10 md:px-6">
      {/* Main container */}
      <div className="relative max-w-[1400px] w-full flex flex-col justify-center items-center md:p-10 p-3 gap-6 bg-[rgba(22,58,142,0.1)] rounded-2xl h-auto">
        {/* Content container */}
        <div className="flex flex-col items-center p-4 md:p-8 gap-8 w-full max-w-[600px] bg-[rgba(22,58,142,0.1)] rounded-2xl h-auto">
          {/* Form container */}
          <div className="flex flex-col items-start gap-6 w-full">
            {/* Search section */}
            <div className="flex flex-col items-start gap-4 w-full">
              <div className="flex flex-col items-start gap-3 w-full">
                <h2 className="text-base font-medium text-[rgba(0,0,0,0.88)]">
                  Country or City
                </h2>
                {/* Country Dropdown with flags */}
                <CountryDropdown 
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Enter Location"
                />
              </div>
              
              {/* Categories radio buttons */}
              <div className="w-full grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
                {categories.map((category) => (
                  <RadioButton
                    key={category.id}
                    checked={selectedCategory === category.id}
                    onChange={() => handleCategoryChange(category.id)}
                    label={category.name}
                  />
                ))}
              </div>
              
              {/* Language and Number of Headings settings */}
              <div className="w-full flex flex-row flex-wrap gap-3 mt-2">
                <div className="flex items-center">
                  <span className="text-sm font-medium mr-2">Language:</span>
                  <select 
                    value={language} 
                    onChange={(e) => setLanguage(e.target.value)}
                    className="py-1 px-2 border border-gray-300 rounded-md bg-white text-sm"
                  >
                    <option value="ar">Arabic</option>
                    <option value="en">English</option>
                    <option value="fr">French</option>
                  </select>
                </div>
                
                <div className="flex items-center">
                  <span className="text-sm font-medium mr-2"># Headings:</span>
                  <select 
                    value={numHeadings} 
                    onChange={(e) => setNumHeadings(Number(e.target.value))}
                    className="py-1 px-2 border border-gray-300 rounded-md bg-white text-sm"
                  >
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="5">5</option>
                    <option value="8">8</option>
                    <option value="10">10</option>
                  </select>
                </div>
              </div>
              
              {/* Generate titles button */}
              <button
                onClick={handleGenerateTitles}
                disabled={isGenerating || !searchQuery.trim()}
                className={`border border-[#A126A6] rounded-full px-4 py-2 flex justify-center items-center ${(!searchQuery.trim() || isGenerating) ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <span className="text-sm font-medium text-[#A126A6]">
                  {isGenerating ? 'Generating...' : 'Generate Titles'}
                </span>
              </button>
              
              {/* Error message */}
              {generationError && (
                <div className="w-full bg-red-50 border border-red-200 text-red-600 text-sm mt-2 p-2 rounded-md">
                  {generationError}
                </div>
              )}
              
            </div>

            {/* Show generated titles only after clicking Generate Titles */}
            {generatedTitles.length > 0 && (
              <div className="flex flex-col items-start gap-4 w-full h-auto ">
                {generatedTitles.map((title, index) => (
                  <Checkbox
                    key={title.id}
                    checked={title.checked || false}
                    onChange={() => handleTitleCheckboxChange(index)}
                    label={title.name}
                  />
                ))}
              </div>
            )}

            {/* Article error message */}
            {articleError && (
              <div className="w-full bg-red-50 border border-red-200 text-red-600 text-sm mt-4 p-2 rounded-md">
                {articleError}
              </div>
            )}
            
            {/* Start writing button */}
            <button
              onClick={handleStartWriting}
              disabled={isCreatingArticle || generatedTitles.length === 0}
              className={`w-full px-8 py-3 bg-[#A126A6] border border-[#A126A6] rounded-full flex justify-center items-center mt-4 ${(isCreatingArticle || generatedTitles.length === 0) ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <span className="text-sm font-semibold text-white">
                {isCreatingArticle ? 'Creating Article...' : 'Start Writing'}
              </span>
            </button>
            
            {/* Article progress bar component */}
            <ArticleProgressBar 
              key={progressKey} 
              isVisible={showProgress}
              articles={generatedArticles}
              successMessage={articleSuccess}
              onComplete={handleProgressComplete}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddContentPage;
