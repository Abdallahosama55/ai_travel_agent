import React from 'react';

const CommunitySection = () => {
  return (
    <section className="relative overflow-hidden pb-20">
      {/* Background gradient with image */}
      <div 
        className="absolute inset-0 z-0 opacity-90" 
        style={{
          background: `linear-gradient(180deg, #D7EFF1 0%, rgba(247, 224, 248, 0.5) 42.5%, #F7E0F8 68%, #D7EFF1 100%), url('/images/landingpage/bg-community.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      ></div>
      
      {/* Content container */}
      <div className="  w-full max-w-[1400px] mx-auto   px-4 lg:px-0     relative z-10">
        {/* First section - Community Connect */}
        <div className="community-header flex flex-col items-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold mb-2 bg-gradient-to-b from-[#224A9A] to-[#1C3D80] bg-clip-text text-transparent text-center">
            VBooking Community – <span className="text-[#9c25a0]">Where Travel Pros Connect</span>
          </h2>
          <p className="text-gray-600 text-center max-w-2xl">
            Join a vibrant community of travel creators, agents, and pros – and boost your exposure 
            while growing your client list.
          </p>
        </div>

        {/* Cards container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1 */}
          <div className="bg-white p-4 rounded-lg shadow flex flex-col items-center transform transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="relative mb-4 w-[92px] h-[92px] flex justify-center items-center">
              <img src="/images/landingpage/05offer 1.png" alt="Share Offers" className="relative z-10 w-[92px] h-[92px]" />
            </div>
            <h3 className="font-semibold text-center text-gray-900 mb-1">Share Custom Offers as Posts</h3>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-4 rounded-lg shadow flex flex-col items-center transform transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="relative mb-4 w-[92px] h-[92px] flex justify-center items-center">
              <img src="/images/landingpage/06profile 1.png" alt="Business Profile" className="relative z-10 w-[92px] h-[92px]" />
            </div>
            <h3 className="font-semibold text-center text-gray-900 mb-1">Gain Visibility with Business Profiles</h3>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-4 rounded-lg shadow flex flex-col items-center transform transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="relative mb-4 w-[92px] h-[92px] flex justify-center items-center">
              <img src="/images/landingpage/07travel agenccy 1.png" alt="Connect Agents" className="relative z-10 w-[92px] h-[92px]" />
            </div>
            <h3 className="font-semibold text-center text-gray-900 mb-1">Connect & Partner with Other Agents</h3>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-4 rounded-lg shadow flex flex-col items-center transform transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="relative mb-4 w-[92px] h-[92px] flex justify-center items-center">
              <img src="/images/landingpage/08advertise2 1.png" alt="Advertise" className="relative z-10 w-[92px] h-[92px]" />
            </div>
            <h3 className="font-semibold text-center text-gray-900 mb-1">Advertise with Built-In Sponsorship Options</h3>
          </div>
        </div>

        {/* Second section - Sponsored Moments */}
        <div className="mt-20">
          <div className="flex flex-col items-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold mb-2 bg-gradient-to-b from-[#224A9A] to-[#1C3D80] bg-clip-text text-transparent text-center">
              Sponsored Moments – <span className="text-[#9c25a0]">Market Like a Pro</span>
            </h2>
            <p className="text-gray-600 text-center max-w-2xl">
              Create visual, engaging travel posts and link them directly to your booking engine, social
              accounts, or packages.
            </p>
          </div>

          {/* Feature cards container */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-4">
            {/* Feature 1 */}
            <div className=" relative border border-[#8996c8] rounded-lg p-4 pt-11  ">
              <div className="absolute -top-8 mb-4 w-14 h-14">
                <img src="/images/landingpage/01Background.png" alt="Content" className="relative z-10 w-14 h-14" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">Share Stunning Content</h3>
              <p className="text-gray-600">Post visually striking content that grabs attention and drives engagement.</p>
            </div>

            {/* Feature 2 */}
            <div className="relative border border-[#8996c8] rounded-lg p-4 pt-11 ">
              <div className="absolute -top-8 mb-4 w-14 h-14">
                <img src="/images/landingpage/02Background.png" alt="CTA" className="relative z-10 w-14 h-14" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">Add CTA Buttons</h3>
              <p className="text-gray-600">Boost conversions with clickable call-to-action buttons on every post.</p>
            </div>

            {/* Feature 3 */}
            <div className=" relative border border-[#8996c8] rounded-lg p-4 pt-11 ">
              <div className="absolute -top-8 mb-4 w-14 h-14">
                <img src="/images/landingpage/03Background.png" alt="Auto-Reply" className="relative z-10 w-14 h-14" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">Auto-Reply & Lead Capture</h3>
              <p className="text-gray-600">Instant replies and smart forms capture leads around the clock.</p>
            </div>

            {/* Feature 4 */}
            <div className="relative border border-[#8996c8] rounded-lg p-4 pt-11 ">
              <div className="absolute -top-8 mb-4 w-14 h-14">
                <img src="/images/landingpage/04Background.png" alt="Sales" className=" z-10 w-14 h-14" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">Drive Real Sales from Instagram, Facebook & More</h3>
              <p className="text-gray-600">Turn followers into customers using smart, automated sales tools.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
