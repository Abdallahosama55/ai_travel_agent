import React from 'react';

/**
 * Reusable Checkbox component
 * @param {boolean} checked - Whether the checkbox is checked
 * @param {function} onChange - Function to call when checkbox is toggled
 * @param {string} label - Text label for the checkbox
 * @param {boolean} disabled - Whether the checkbox is disabled
 * @returns {JSX.Element} Checkbox component
 */
const Checkbox = ({ checked, onChange, label, disabled = false }) => {
  return (
    <div className="flex flex-row items-center gap-2 w-full">
      <div 
        className={`flex-shrink-0 w-6 h-6 mt-[3px] rounded flex items-center justify-center cursor-pointer ${
          disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
        } ${
          checked 
            ? 'bg-[#A126A6] border border-[#A126A6]' 
            : 'bg-transparent border border-[rgba(0,0,0,0.4)]'
        }`}
        onClick={!disabled ? onChange : undefined}
      >
        {checked && (
          <svg 
            width="16" 
            height="16" 
            viewBox="0 0 16 16" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              d="M6.00016 10.7997L3.20016 7.99971L2.26683 8.93305L6.00016 12.6664L14.0002 4.66638L13.0668 3.73305L6.00016 10.7997Z" 
              fill="white"
            />
          </svg>
        )}
      </div>
      
      {label && (
        <span 
          className={`flex-grow text-base font-normal text-[rgba(0,0,0,0.88)] ${disabled ? 'opacity-50' : ''}`}
          onClick={!disabled ? onChange : undefined}
        >
          {label}
        </span>
      )}
    </div>
  );
};

export default Checkbox;
