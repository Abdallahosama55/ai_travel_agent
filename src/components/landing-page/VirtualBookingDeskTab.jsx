import React from 'react';
import demoVideo from "../../assets/video/desk.mp4";
const VirtualBookingDeskTab = () => {
  return (
    <div className="w-full border-1 bg-white border-[#D2D2D2] rounded-2xl p-3 sm:p-4">
            <div className="bg-white  flex flex-col gap-2 sm:gap-3 items-center h-[250px] md:h-[400px] lg:h-[700px]">
                         {/* Video/Embed  */}
                         <div className="w-full h-full relative">
                           <video
                             autoPlay
                             muted
                             loop
                             playsInline
                             className="absolute top-0 left-0 w-full h-full border-1 border-[#D2D2D2] rounded-lg p-3 sm:p-4"
                           >
                             <source src={demoVideo} type="video/mp4" />
                             Your browser does not support the video tag.
                           </video>
                         </div>
                       </div>
    </div>
  );
};

export default VirtualBookingDeskTab;
