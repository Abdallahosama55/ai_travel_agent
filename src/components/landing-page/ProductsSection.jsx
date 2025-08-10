import React, { useRef, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const ProductsSection = () => {
  const { t, i18n } = useTranslation(['landing']);
  const scrollRef = useRef(null);
  const [dir, setDir] = useState(document.documentElement.dir || 'ltr');
  
  useEffect(() => {
    // Update direction when language changes
    setDir(document.documentElement.dir || 'ltr');
  }, [i18n.language]);

  // Get product names from i18n
  const productNames = t('productsSection.products', { returnObjects: true });
    const productDescNames = t('productsSection.productsDesc', { returnObjects: true });
  const productIcons = [
    '/images/icons/chat.svg',
    '/images/icons/trip.svg',
   '/images/icons/Group.svg',
   '/images/icons/targe.svg',

  ];
  
  // Combine product names with icons
  const products = productNames.map((name, index) => ({
    id: index + 1,
    name: name,
    icon: productIcons[index],
    Desc:productDescNames[index]
  }));

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: -300,
        behavior: 'smooth'
      });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: 300,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="tools" className="relative w-screen py-20 bg-[#224A9A] overflow-hidden">
      {/* Decorative background */}
      <div className="absolute right-0 top-0 z-10">
        <img
          src="/images/landingpage/decorative.svg"
          alt=""
          className="w-full h-full"
        />
      </div>
     
      <div className="w-full max-w-[1400px]  mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="  text-center mb-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-4xl 2xl:text-4xl font-semibold text-white mb-3">
            {t('productsSection.title')}
          </h2>
          <p className="text-white/70 text-sm sm:text-base lg:text-base leading-[2]">
            {t('productsSection.subtitle')}
          </p>
        </div>
       
        {/* Mobile: Scrollable Products Container */}
        <div className="relative md:hidden">
          {/* Navigation Arrows - Mobile Only */}
          <div className="absolute w-full h-full flex justify-between items-center z-20 pointer-events-none">
            {/* Left Navigation Button */}
            <button
              onClick={dir === 'ltr' ? scrollLeft : scrollRight}
              className="flex justify-center items-center w-10 h-10 rounded-full border-none bg-black/10 hover:bg-black/20 backdrop-blur-sm transition-all duration-300 pointer-events-auto cursor-pointer -ml-4"
              aria-label={dir === 'ltr' ? t('productsSection.navigation.previous') : t('productsSection.navigation.next')}
            >
              <img 
                src="/images/icons/white-arrow.svg" 
                alt={dir === 'ltr' ? t('productsSection.navigation.previous') : t('productsSection.navigation.next')} 
                className={`w-6 h-6 ${dir === 'rtl' ? 'rotate-180' : ''}`} 
              />
            </button>
           
            {/* Right Navigation Button */}
            <button
              onClick={dir === 'ltr' ? scrollRight : scrollLeft}
              className="flex justify-center items-center w-10 h-10 rounded-full border-none bg-black/10 hover:bg-black/20 backdrop-blur-sm transition-all duration-300 pointer-events-auto cursor-pointer -mr-4"
              aria-label={dir === 'ltr' ? t('productsSection.navigation.next') : t('productsSection.navigation.previous')}
            >
              <img 
                src="/images/icons/white-arrow.svg" 
                alt={dir === 'ltr' ? t('productsSection.navigation.next') : t('productsSection.navigation.previous')} 
                className={`w-6 h-6 ${dir === 'ltr' ? 'rotate-180' : ''}`} 
              />
            </button>
          </div>

          {/* Products horizontal scroll - Mobile Only */}
          <div 
            ref={scrollRef}
            className="flex gap-6  overflow-x-auto scroll-smooth scrollbar-hide pb-4 "
            style={{ 
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl  shadow-sm p-4 flex flex-col items-center min-w-[160px] flex-shrink-0"
              >
                <div className="w-[92px] h-[92px] mb-2 flex items-center justify-center">
                  <img
                    src={product.icon}
                    alt={product.name}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/92?text=Icon';
                    }}
                  />
                </div>
                <p className="text-[#1C3D80] text-center font-semibold text-sm leading-[21px]">
                  {product.name}
                </p>
                  <p className="text-[#667085] text-center font-semibold text-sm leading-[21px]">
                  {product.Desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tablet & Desktop: Original Grid Layout */}
        <div className="hidden justify-center  md:grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-sm p-4 flex flex-col items-center"
            >
              <div className="w-[92px] h-[92px] mb-2 flex items-center justify-center">
                <img
                  src={product.icon}
                  alt={product.name}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/92?text=Icon';
                  }}
                />
              </div>
              <p className="text-[#1C3D80] text-center font-semibold text-lg mb-3 leading-[21px]">
                {product.name}
              </p>
                  <p className="text-[#667085] text-center  font-medium text-sm leading-[21px]">
                  {product.Desc}
                </p>
            </div>
          ))}
        </div>

      <div className="flex-wrap mx-auto  my-12 py-12 p-6 border border-white/20 bg-white/10  backdrop-blur-[28.2px] rounded-[16px] flex justify-between text-white">
  {/* Card 1 */}
  <div className="flex items-start space-x-3 ">
    <div className="mt-1">
          <img src={"/images/icons/Overlay.svg"}/>
    </div>
    <div>
      <p className="font-semibold">No tech team needed</p>
      <p className="text-sm text-[#FFFFFFB2]">Launch without engineering support or complexity.</p>
    </div>
  </div>

  {/* Card 2 */}
  <div className="flex items-start space-x-3 ">
    <div className="mt-1">
          <img src={"/images/icons/Overlay.svg"}/>
    </div>
    <div>
      <p className="font-semibold">Customizable & Scalable</p>
      <p className="text-sm text-[#FFFFFFB2]">Tailor it to your business and grow freely.</p>
    </div>
  </div>

  {/* Card 3 */}
  <div className="flex items-start space-x-3 ">
    <div className="mt-1">
     <img src={"/images/icons/Overlay.svg"}/>
    </div>
    <div>
      <p className="font-semibold">Built-in API integrations</p>
      <p className="text-sm text-[#FFFFFFB2]">Connect seamlessly to affiliate and backend tools.</p>
    </div>
  </div>
</div>

      </div>


      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default ProductsSection;