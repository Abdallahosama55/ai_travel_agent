import React from 'react';
import { ArticleCardWithLink } from '../../../components/shared/ArticleCard';

const FeaturedArticlesSection = ({ categoryTitle, articles }) => {
  // Format the date to a readable format
  const formatDate = (dateString) => {
    const options = { month: '2-digit', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true };
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', options).replace(',', '');
  };

  // Group articles into rows of 4
  const groupedArticles = [];
  for (let i = 0; i < articles.length; i += 4) {
    groupedArticles.push(articles.slice(i, i + 4));
  }

  return (
    <section className="w-full ">
      <div className="max-w-[1400px]  ">
        {/* Section Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-semibold text-[rgba(0,0,0,0.88)]">
            {categoryTitle || "Featured Articles"}
          </h2>
        </div>
        
        {/* Articles Grid */}
        <div className="flex flex-col gap-6">
          {groupedArticles.map((row, rowIndex) => (
            <div key={`row-${rowIndex}`} className="flex flex-col md:flex-row gap-6 w-full">
              {row.map((article) => (
                <ArticleCardWithLink
                  key={article.id}
                  imageSrc={article.image}
                  title={article.title}
                  date={formatDate(article.date)}
                  link={`/article/${article.id}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedArticlesSection;
