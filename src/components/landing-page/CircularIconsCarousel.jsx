import React, { useState, useEffect } from 'react';

const CircularIconsCarousel = ({ 
  icons, 
  radius = 150, 
  iconSize = 68,
  autoRotate = true,
  rotationSpeed = 3000,
  showDebugCircle = false 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
 
  // Total number of icons
  const totalIcons = icons.length;
 
  // Calculate positions on the circle
  const calculatePositions = () => {
    return icons.map((icon, index) => {
      // Calculate the angle for this icon (offset by current index)
      const angleOffset = (index - currentIndex) * (360 / totalIcons);
      // Convert to radians
      const angle = (angleOffset * Math.PI) / 180;
     
      // Calculate position on circle
      const x = Math.sin(angle) * radius;
      const y = -Math.cos(angle) * radius;
     
      // Calculate z-index (items in front should have higher z-index)
      const zIndex = Math.round(Math.cos(angle) * 10) + 10;
     
      // All icons have the same size now (no scaling)
      const scale = 1;
     
      return {
        x,
        y,
        scale,
        zIndex,
        icon
      };
    });
  };

  // Auto-rotate carousel
  useEffect(() => {
    if (!autoRotate) return;

    const interval = setInterval(() => {
      if (!isAnimating) {
        setIsAnimating(true);
        setCurrentIndex((prevIndex) => (prevIndex + 1) % totalIcons);
       
        // Reset animation flag after transition completes
        setTimeout(() => {
          setIsAnimating(false);
        }, 1000); // Match this with the CSS transition duration
      }
    }, rotationSpeed);
   
    return () => clearInterval(interval);
  }, [isAnimating, totalIcons, autoRotate, rotationSpeed]);

  // Get current positions of all icons
  const positions = calculatePositions();

  return (
    <div className="relative w-full h-full">
      {/* Debug Circle (optional - for development only) */}
      {showDebugCircle && (
        <div 
          className="absolute border border-dashed border-gray-300 rounded-full opacity-30"
          style={{
            width: radius * 2,
            height: radius * 2,
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)'
          }}
        />
      )}
     
      {/* Icons */}
      {positions.map((position, index) => (
        <div
          key={index}
          className="absolute transition-all duration-1000 ease-in-out"
          style={{
            transform: `translate(${position.x}px, ${position.y}px)`,
            left: '50%',
            top: '50%',
            zIndex: position.zIndex,
            marginLeft: -iconSize / 2,
            marginTop: -iconSize / 2
          }}
        >
          <div 
            className="flex items-center justify-center"
            style={{
              width: iconSize,
              height: iconSize
            }}
          >
            <img 
              src={position.icon.src} 
              alt={position.icon.alt} 
              className="w-full h-full object-contain" 
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default CircularIconsCarousel;