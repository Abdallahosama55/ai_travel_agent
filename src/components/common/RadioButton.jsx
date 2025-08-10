import React from 'react';

const RadioButton = ({ checked, onChange, label, disabled = false }) => {
  return (
    <div className="flex flex-row items-center gap-2 w-full">
      <div 
        className={`flex-shrink-0 w-6 h-6 mt-[3px] rounded-full relative ${
          disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
        } ${
          checked 
            ? 'bg-transparent border-2 border-[#A126A6]' 
            : 'bg-transparent border border-[rgba(0,0,0,0.4)]'
        }`}
        onClick={!disabled ? onChange : undefined}
      >
        {checked && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#A126A6]"></div>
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

export default RadioButton;
