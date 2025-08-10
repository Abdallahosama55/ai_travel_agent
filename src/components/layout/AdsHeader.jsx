import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export default function AdsHeader() {
  const { t } = useTranslation();
  
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 8,
    minutes: 45,
    seconds: 20
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        let { days, hours, minutes, seconds } = prevTime;
        
        if (seconds > 0) {
          seconds -= 1;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes -= 1;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours -= 1;
            } else {
              hours = 23;
              if (days > 0) {
                days -= 1;
              }
            }
          }
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="flex flex-col items-center py-3 sm:py-4 relative w-full min-h-[60px] sm:min-h-[75px] md:min-h-[82px] bg-[#9C25A0]">
      <div className="flex flex-col items-center px-3 sm:px-4 md:px-5 w-full max-w-[1400px]">
        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-2 sm:gap-3 md:gap-4 lg:gap-8 w-full py-2">
          {/* Announcement text */}
          <div className="flex justify-center text-center sm:text-left">
            <span className="text-lg sm:text-xl md:text-2xl lg:text-[28px] font-normal text-white">
              {t('adsHeader.comingSoon')}
            </span>
          </div>
          
          {/* Countdown timer */}
          <div className="flex flex-row items-center gap-2 sm:gap-3 md:gap-4 lg:gap-8 mt-2 sm:mt-0">
            {/* Days */}
            <div className="flex flex-col justify-center items-center">
              <div className="flex justify-center">
                <span className="text-lg sm:text-xl md:text-2xl lg:text-[28px] font-medium text-white">
                  {timeLeft.days.toString().padStart(2, '0')}
                </span>
              </div>
              <div className="text-center">
                <span className="text-[10px] sm:text-xs font-semibold text-white">
                  {t('adsHeader.days')}
                </span>
              </div>
            </div>
            
            {/* Hours */}
            <div className="flex flex-col justify-center items-center">
              <div className="flex justify-center">
                <span className="text-lg sm:text-xl md:text-2xl lg:text-[28px] font-medium text-white">
                  {timeLeft.hours.toString().padStart(2, '0')}
                </span>
              </div>
              <div className="text-center">
                <span className="text-[10px] sm:text-xs font-semibold text-white">
                  {t('adsHeader.hours')}
                </span>
              </div>
            </div>
            
            {/* Minutes */}
            <div className="flex flex-col justify-center items-center">
              <div className="flex justify-center">
                <span className="text-lg sm:text-xl md:text-2xl lg:text-[28px] font-medium text-white">
                  {timeLeft.minutes.toString().padStart(2, '0')}
                </span>
              </div>
              <div className="text-center">
                <span className="text-[10px] sm:text-xs font-semibold text-white">
                  {t('adsHeader.minutes')}
                </span>
              </div>
            </div>
            
            {/* Seconds */}
            <div className="flex flex-col justify-center items-center">
              <div className="flex justify-center">
                <span className="text-lg sm:text-xl md:text-2xl lg:text-[28px] font-medium text-white">
                  {timeLeft.seconds.toString().padStart(2, '0')}
                </span>
              </div>
              <div className="text-center">
                <span className="text-[10px] sm:text-xs font-semibold text-white">
                  {t('adsHeader.seconds')}
                </span>
              </div>
            </div>
          </div>
          
          {/* Notify Me button */}
          <button className="flex justify-center items-center px-3 sm:px-4 py-2 w-[120px] sm:w-[140px] md:w-[165px] mt-2 sm:mt-0 bg-white rounded-full hover:bg-gray-100 transition-colors">
            <span className="text-xs sm:text-sm font-medium text-center uppercase text-[#9C25A0]">
              {t('adsHeader.notifyMe')}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
