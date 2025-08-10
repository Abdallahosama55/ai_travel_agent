import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const WhatsAppButton = ({ phoneNumber = "971522295064" }) => {
  const { i18n } = useTranslation('landing');
  const [showLabel, setShowLabel] = useState(false);
  const [animationComplete, setAnimationComplete] = useState(false);
  
  const isRTL = i18n.language === 'ar';
  const position = isRTL ? { bottom: '30px', left: '30px' } : { bottom: '30px', right: '30px' };
  
  const label = isRTL ? 'هل يمكنني مساعدتك اليوم؟' : 'Can I help you today?';
  
  const whatsappUrl = `https://wa.me/${phoneNumber}`;

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLabel(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleAnimationEnd = () => {
    setAnimationComplete(true);
  };
  
  return (
    <div className="fixed z-50" style={position}>
      <div className="relative">
        <a 
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-[#25D366] text-white rounded-full shadow-lg hover:bg-[#1DA856] transition-all duration-300 hover:scale-110 relative z-10"
          aria-label="Chat on WhatsApp"
          onClick={() => {
          }}
        >
          {/* WhatsApp SVG Icon */}
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            className="w-8 h-8 md:w-9 md:h-9"
            fill="white"
          >
            <path 
              d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.297-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
            />
          </svg>
        </a>

        {showLabel && (
          <div 
            className={`absolute ${isRTL ? 'left-full mr-3' : 'right-full ml-3'} top-1/2 transform -translate-y-1/2 whitespace-nowrap`}
            style={{ 
              transformOrigin: isRTL ? 'right center' : 'left center',
            }}
          >
            <div 
              className={`relative bg-white text-primary-600 px-5 py-3 rounded-lg shadow-lg speech-bubble ${animationComplete ? '' : 'animate-bubble'}`}
              onAnimationEnd={handleAnimationEnd}
            >
              <span className="text-sm font-medium block">{label}</span>
              
              <div 
                className={`absolute top-1/2 -mt-2 w-0 h-0 border-solid ${isRTL ? 'right-full' : 'left-full'}`}
                style={{
                  borderWidth: '8px',
                  borderColor: isRTL ? 
                    'transparent white transparent transparent' : 
                    'transparent transparent transparent white'
                }}
              ></div>
              
              <button 
                onClick={(e) => { 
                  e.preventDefault(); 
                  e.stopPropagation(); 
                  setShowLabel(false); 
                }} 
                className="absolute top-0 right-0 mt-1 mr-1 text-gray-500 hover:text-gray-700"
                aria-label="Close"
              >
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes bubbleIn {
          0% {
            opacity: 0;
            transform: scale(0.5) translateX(${isRTL ? '20px' : '-20px'});
          }
          70% {
            opacity: 1;
            transform: scale(1.1) translateX(0);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateX(0);
          }
        }

        .animate-bubble {
          animation: bubbleIn 0.6s ease-out forwards;
        }

        .speech-bubble {
          position: relative;
        }
      `}</style>
    </div>
  );
};

export default WhatsAppButton;
