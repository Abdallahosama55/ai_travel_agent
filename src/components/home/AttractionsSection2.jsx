import React, { useRef, useCallback } from "react";

const ScrollableSection = ({  items, mobileImageSize = 'w-[180px] h-[180px]', desktopImageSize = 'w-[251px] h-[251px]' }) => {
  const scrollRef = useRef(null);
  const scrollDistance = 220;

  const scrollLeft = useCallback(() => {
    scrollRef.current?.scrollBy({ left: -scrollDistance, behavior: 'smooth' });
  }, []);

  const scrollRight = useCallback(() => {
    scrollRef.current?.scrollBy({ left: scrollDistance, behavior: 'smooth' });
  }, []);

  return (
    <div className="relative">
      {/* Mobile Version */}
      <div className="block sm:hidden">
        <div className="relative">
          <div className="absolute w-full h-full flex justify-between items-center z-10 pointer-events-none">
            <button
              onClick={scrollLeft}
              className="flex justify-center items-center w-10 h-10 rounded-full border-none bg-black/10 hover:bg-black/20 backdrop-blur-sm transition-all duration-300 pointer-events-auto cursor-pointer -ml-4"
              aria-label="Previous"
            >
              <img src="/images/icons/white-arrow.svg" alt="Previous" className="w-6 h-6 " />
            </button>
            <button
              onClick={scrollRight}
              className="flex justify-center items-center w-10 h-10 rounded-full border-none bg-black/10 hover:bg-black/20 backdrop-blur-sm transition-all duration-300 pointer-events-auto cursor-pointer mr-4"
              aria-label="Next"
            >
              <img src="/images/icons/white-arrow.svg" alt="Next" className="w-6 h-6 rotate-180" />
            </button>
          </div>
          <div
            ref={scrollRef}
            className=" flex gap-4 overflow-x-auto py-2 hide-scrollbar"
            style={{
              scrollBehavior: 'smooth',
              scrollbarWidth: 'none', // For Firefox
              msOverflowStyle: 'none', // For IE/Edge
            }}
          >
            {items.map((item, i) => (
              <div key={i} className="flex-shrink-0 flex flex-col items-start w-[180px]">
                <img src={item.image} alt={item.title} className={`${mobileImageSize} object-cover rounded-lg mb-2`} />
                <span className="text-base font-semibold text-[#003F8A]">{item.title}</span>
              </div>
            ))}
          </div>
          <style jsx global>{`
            .hide-scrollbar::-webkit-scrollbar {
              display: none; /* For Chrome/Safari */
            }
          `}</style>
        </div>
      </div>

      {/* Desktop Version */}
      <div className="hidden sm:grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {items.map((item, i) => (
          <div key={i} className="flex flex-col items-start">
            <img src={item.image} alt={item.title} className={`${desktopImageSize} object-cover rounded-lg mb-2`} />
            <span className="text-lg font-semibold text-[#003F8A]">{item.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const AttractionsSection = () => {
  // Scrollable row logic for mobile (attractions)
  const introParagraph = `Dubai is where vision becomes reality. It’s not just a city — it’s a global symbol of innovation, luxury, and ambition. From its transformation in the last 50 years, Dubai has emerged as one of the world’s most popular destinations, blending an ultra-modern lifestyle with deep-rooted Emirati traditions.`;
  const introBullets = [
    `A city for every traveler: Honeymooners find romance in sky-high views, families explore a world of entertainment, while adventurers dive into deserts and skydiving.`,
    <>World-class hospitality: Dubai hosts over 700 hotels, from 7-star icons like <a href="https://vbooking.io/attraction/Magical_Dubai_Private_City_Tour_with_Lunch_in_Burj_Al_Arab-Dubai_Emirate_of_Dubai:21423112?id=2487263" className="text-blue-600 hover:underline">Burj Al Arab</a> to cozy boutique hideaways.</>,
    `Safety and cleanliness: One of the safest cities globally with a remarkably clean and efficient urban design.`,
    `Connectivity: Direct flights from most global cities, high-speed internet, and a bilingual environment (Arabic and English).`
  ];
  const mapSections = [
    {
      title: 'Downtown Dubai',
      points: [
        <>Signature landmarks: <a href="https://vbooking.io/hotel/Burj_Khalifa-Dubai_Emirate_of_Dubai:25356056?id=3268950" className="text-blue-600 hover:underline">Burj Khalifa</a>, Dubai Mall, Dubai Opera.</>,
        'A perfect base for tourists who want to be near all the action, shops, and iconic views.'
      ]
    },
    {
      title: <>Dubai Marina & <a href="https://vbooking.io/attraction/Kayak_In_Dubai_Jumeirah_Beach_With_Free_Transfer-Dubai_Emirate_of_Dubai:15525193?id=2490141" className="text-blue-600 hover:underline">Jumeirah Beach{" "}</a>Residence (JBR)</>,
      points: [
        'Waterfront living with cafés, yacht cruises, beach lounges.',
        'Marina Walk and the beach at JBR offer family fun, restaurants, and nightlife.'
      ]
    },
    {
      title: <>Deira & <a href="https://vbooking.io/attraction/Explore_Old_Dubai_Al_fahidi_District_Museums_Markets_Abra-Dubai_Emirate_of_Dubai:26901577?id=2494121" className="text-blue-600 hover:underline">Al Fahidi</a> (Old Dubai)</>,
      points: [
        'A preserved slice of the city’s humble beginnings: traditional wind towers, Dubai Museum, and spice & gold souks.',
        'Best for culture lovers and shoppers seeking bargains.'
      ]
    },
    {
      title: <> <a href="https://vbooking.io/attraction/E_Foil_in_Palm_Jumeirah-Dubai_Emirate_of_Dubai:25082685?id=2489409" className="text-blue-600 hover:underline">Palm Jumeirah</a></>,
      points: [
        'A man-made island shaped like a palm tree, filled with world-famous resorts like Atlantis The Palm and Waldorf Astoria.',
        'Great for luxury travelers and beachside relaxation.'
      ]
    },
    {
      title: <> <a href="https://vbooking.io/attraction/Al_Quoz_Park-Dubai_Emirate_of_Dubai:8753778?id=2493299" className="text-blue-600 hover:underline">Al Quoz </a> & <a href="https://vbooking.io/attraction/Alserkal_Avenue-Dubai_Emirate_of_Dubai:6545107?id=2488519" className="text-blue-600 hover:underline">Alserkal Avenue</a></>,
      points: [
        'A creative arts district home to Dubai’s modern art scene, indie cafés, and experimental performance spaces.',
        'Perfect for offbeat travelers and digital nomads.'
      ]
    },
    {
      title: <>Desert Outskirts <a href="https://vbooking.io/attraction/Dubai_Morning_Safari_by_Vintage_G_Class_Al_Marmoom_Experience-Dubai_Emirate_of_Dub:15241055?id=2484031" className="text-blue-600 hover:underline"> (Al Marmoom, Lahbab)</a></>,
      points: [
        'A quick drive leads to the Arabian wilderness: golden dunes, falcon shows, and serene desert camps await.',
      ]
    }
  ];

  const topRatedAttractions = [
    { title: <> <a href="https://vbooking.io/attraction/Full_Day_Dubai_City_Tour_with_Dubai_Frame_Burj_Khalifa_Tickets-Dubai_Emirate_of_Dub:27949188?id=2483910" className="text-blue-600 hover:underline">Burj Khalifa</a></>, image: '/images/travles/Burj Khalifa.svg' },
    { title: <> <a href="https://vbooking.io/attraction/E_Foil_in_Palm_Jumeirah-Dubai_Emirate_of_Dubai:25082685?id=2489409" className="text-blue-600 hover:underline">Palm Jumeirah</a></>, image: '/images/travles/Palm Jumeirah.svg' },
    { title: <> <a href="https://vbooking.io/attraction/Dhow_Cruise_with_Dinner_at_Dubai_Marina-Dubai_Emirate_of_Dubai:27504119?id=2488078" className="text-blue-600 hover:underline">Dubai Marina</a></>, image: '/images/travles/Dubai Marina.svg' },
    { title: <> <a href="https://vbooking.io/attraction/Dubai_Photography_Tour_in_Al_Fahidi_District_w_Abra_Ride-Dubai_Emirate_of_Dubai:24068609?id=2494611" className="text-blue-600 hover:underline">Al Fahidi Historical District</a></>, image: '/images/travles/Al Fahidi Historical District.svg' },
    { title: <> <a href="https://vbooking.io/attraction/Dubai_Aladdin_Tour_Souks_Creek_Old_Dubai_and_Tastings-Dubai_Emirate_of_Dubai:17566186?id=2493319" className="text-blue-600 hover:underline">Dubai Creek</a></>, image: '/images/travles/Dubai Creek.svg' }
  ];

  const experiences = [
    {
      title: <>Sunset From <a href="https://vbooking.io/attraction/Full_Day_Dubai_City_Tour_with_Dubai_Frame_Burj_Khalifa_Tickets-Dubai_Emirate_of_Du:27949188?id=2483910" className="text-blue-600 hover:underline"> Burj Khalifa’s </a>Sky Deck</>,
      desc: 'Experience a 360° panoramic view from the 148th floor — it’s surreal at dusk when the city lights awaken.'
    },
    {
      title: <> <a href="https://vbooking.io/attraction/Full_Day_Dubai_City_Tour_with_Dubai_Frame_Burj_Khalifa_Tickets-Dubai_Emirate_of_Du:27949188?id=2483910" className="text-blue-600 hover:underline"> Desert Safari </a>With Bedouin Dinner</>,
      desc: 'Sandboarding, dune bashing, henna painting, and BBQ under the stars — an unforgettable cultural fusion.'
    },
    {
      title: <> <a href="https://vbooking.io/attraction/Dhow_Cruise_with_Dinner_at_Dubai_Marina-Dubai_Emirate_of_Dubai:27504119?id=2488078" className="text-blue-600 hover:underline"> Cruise Dubai Marina </a>On A Luxury Yacht</>,
      desc: 'Marvel at skyscrapers while enjoying a private dinner or DJ cruise.'
    },
    {
      title: <>Shop & Ski At <a href="https://vbooking.io/attraction/Mall_of_the_Emirates-Dubai_Emirate_of_Dubai:659261?id=2492649" className="text-blue-600 hover:underline"> Mall Of The Emirates </a></>,
      desc: 'Dubai’s eccentricity shines: designer brands + indoor skiing in the middle of a desert.'
    },
    {
      title: <>Swim With Dolphins At <a href="https://vbooking.io/attraction/Dubai_Atlantis_Aquaventure_Waterpark_Tickets_with_options-Dubai_Emirate_of_Dubai:26321307?id=2488746" className="text-blue-600 hover:underline"> Atlantis Aquaventure </a></>,
      desc: 'For families and animal lovers, this is a magical, interactive marine-life experience.'
    },
    {
      title: <>Enjoy Global Cuisine At <a href="https://vbooking.io/restaurant/Boon_Coffee_Time_Out_Market-Dubai_Emirate_of_Dubai:26516674?id=4504539" className="text-blue-600 hover:underline"> Time Out Market </a></>,
      desc: 'A curated collection of Dubai’s best chefs under one roof in Downtown — foodies rejoice.'
    }
  ];

  const itinerary = [
    { day: 'Day 1', activities: <>Arrival & Check-in, Evening Stroll in <a href="https://vbooking.io/attraction/Dubai_Flying_Cup_At_JBR_Beach-Dubai_Emirate_of_Dubai:23429729?id=2488177" className="text-blue-600 hover:underline">JBR</a></> },
    { day: 'Day 2', activities: <>Explore Downtown: <a href="https://vbooking.io/attraction/Burj_Khalifa_124_and_125th_Floor_Tickets_with_Private_Transfer-Dubai_Emirate_of_Du:26312670?id=2496755" className="text-blue-600 hover:underline">Burj Khalifa</a>, <a href="https://vbooking.io/attraction/Circle_Mall_By_Dubai_Retail-Dubai_Emirate_of_Dubai:25327274?id=2492708" className="text-blue-600 hover:underline">Dubai Mall</a>, <a href="https://vbooking.io/attraction/Full_Day_Semi_Private_Tour_in_Dubai_with_The_Palm_Fountain_Show-Dubai_Emirate_of_D:22828056?id=2496868" className="text-blue-600 hover:underline">Dubai Fountain Show</a></> },
    { day: 'Day 3', activities: <>Visit <a href="https://vbooking.io/attraction/Half_Day_tour_to_Ancient_Dubai_boat_ride_Old_and_Gold_Market-Dubai_Emirate_of_Duba:28717592?id=2484108" className="text-blue-600 hover:underline">Old Dubai</a>: <a href="https://vbooking.io/attraction/Explore_Old_Dubai_Al_fahidi_District_Museums_Markets_Abra-Dubai_Emirate_of_Dubai:26901577?id=2494121" className="text-blue-600 hover:underline">Al Fahidi</a>, souks, Abra ride,  <a href="https://vbooking.io/attraction/Private_Tour_Full_Day_Dubai_City_Excursion_Including_Dubai_Museum-Dubai_Emirate_of:12472290?id=2487179" className="text-blue-600 hover:underline">Dubai Museum</a></> },
    { day: 'Day 4', activities: <>Atlantis Aquaventure + Lunch at <a href="https://vbooking.io/attraction/E_Foil_in_Palm_Jumeirah-Dubai_Emirate_of_Dubai:25082685?id=2489409" className="text-blue-600 hover:underline">Palm Jumeirah</a></> },
    { day: 'Day 5', activities: <><a href="https://vbooking.io/attraction/Desert_Safari_Adventures_Dubai-Dubai_Emirate_of_Dubai:27108614?id=996850" className="text-blue-600 hover:underline">Desert Safari</a> (evening with BBQ & live shows)</> },
    { day: 'Day 6', activities: <> <a href="https://vbooking.io/attraction/Alserkal_Avenue-Dubai_Emirate_of_Dubai:6545107?id=2488519" className="text-blue-600 hover:underline">Alserkal Avenue</a> + Kite Beach sunset</> },
    { day: 'Day 7', activities: <> <a href="https://vbooking.io/83470/destination" className="text-blue-600 hover:underline">Abu Dhabi </a>Day Trip: <a href="https://vbooking.io/attraction/Abu_Dhabi_Tour_with_Sheikh_Zayed_Grand_Mosque_Visit-Dubai_Emirate_of_Dubai:27119836?id=996304" className="text-blue-600 hover:underline">Sheikh Zayed Mosque</a>, <a href="https://vbooking.io/attraction/From_Dubai_Abu_Dhabi_Full_Day_Trip_with_Louvre_Grand_Mosque-Dubai_Emirate_of_Dubai:15090457?id=2486705" className="text-blue-600 hover:underline">Louvre</a></> },

    { day: 'Day 8', activities: <> <a href="https://vbooking.io/attraction/IMG_Worlds_of_Adventure-Dubai_Emirate_of_Dubai:23805058?id=2496709" className="text-blue-600 hover:underline">IMG Worlds Of Adventure</a> + <a href="https://vbooking.io/attraction/Dubai_Parks_and_Resorts_Tickets-Dubai_Emirate_of_Dubai:26672555?id=2495455" className="text-blue-600 hover:underline">Dubai Parks</a> (great for families)</> },
    { day: 'Day 9', activities: 'Full Shopping Day + Spa Treatment at Talise Spa' },
    { day: 'Day 10', activities: 'Souks + Global Village evening for multicultural immersion' }
  ];

  const topRatedHotels = [
    { title: <><a href="https://vbooking.io/hotel/Atlantis_The_Palm-Dubai_Emirate_of_Dubai:1022759?id=3268582" className="text-blue-600 hover:underline">Atlantis The Palm</a></>, image: '/images/travles/Atlantis The Palm.svg' },
    { title: <><a href="https://vbooking.io/hotel/Armani_Hotel_Dubai_Burj_Khalifa-Dubai_Emirate_of_Dubai:1777624?id=3268772" className="text-blue-600 hover:underline">Armani Hotel Dubai</a></>, image: '/images/travles/Armani Hotel Dubai.svg' },
    { title: <><a href="https://vbooking.io/hotel/Rove_Downtown-Dubai_Emirate_of_Dubai:9853524?id=3268590" className="text-blue-600 hover:underline">Rove Downtown</a></>, image: '/images/travles/Rove Downtown.svg' },
    { title: <><a href="https://vbooking.io/hotel/Jumeirah_Beach_Hotel-Dubai_Emirate_of_Dubai:302462?id=3268689" className="text-blue-600 hover:underline">Jumeirah Beach Hotel</a></>, image: '/images/travles/Jumeirah Beach Hotel.svg' },
    { title: <><a href="https://vbooking.io/hotel/Premier_Inn_Dubai_Al_Jaddaf-Dubai_Emirate_of_Dubai:15553726?id=3268668" className="text-blue-600 hover:underline">Premier Inn Dubai Al Jaddaf</a></>, image: '/images/travles/Premier Inn Dubai Al Jaddaf.svg' }
  ];

  const flavors = {
    locals: [
      'Al Fanar: Dine like an Emirati with authentic ambiance.',
      <><a href="https://vbooking.io/restaurant/Logma_Dubai_Mall-Dubai_Emirate_of_Dubai:13864086?id=4498869" className="text-blue-600 hover:underline">Logma</a>: Khaleeji fusion in stylish settings.</>,
      'Luqatmat & Karak: Try these at Arabian tea houses.'
    ],
    fine: [
      <><a href="https://vbooking.io/restaurant/At_Mosphere_Burj_Khalifa-Dubai_Emirate_of_Dubai:2091048?id=4498221" className="text-blue-600 hover:underline">At.mosphere</a> (Burj Khalifa): Sky-high luxury dining.</>,
      <><a href="https://vbooking.io/restaurant/Pierchic-Dubai_Emirate_of_Dubai:784744?id=4498277" className="text-blue-600 hover:underline">Pierchic</a>: Seafood on a pier with Gulf views.</>,
      'Zuma: Award-winning modern Japanese.'
    ],
    street: [
      'Ravi’s (Satwa): Pakistani comfort food.',
      <><a href="https://vbooking.io/restaurant/Manoushe_Street-Dubai_Emirate_of_Dubai:15706821?id=4502866" className="text-blue-600 hover:underline">Manoushe Street</a>: Lebanese manakish & wraps.</>,
      <><a href="https://vbooking.io/restaurant/Bu_Qtair_Fish_Restaurant-Dubai_Emirate_of_Dubai:2168899?id=4498556" className="text-blue-600 hover:underline">Bu Qtair</a>: Beachfront fresh fish shack loved by locals.</>
    ]
  };

  const getting = {
    arrival: [
      <><a href="https://vbooking.io/attraction/Private_Transfer_from_Dubai_International_Airport_to_Dubai_Hotels-Dubai_Emirate_of:27493214?id=2495305" className="text-blue-600 hover:underline">Dubai International Airport (DXB):</a>  clean, modern, and efficient.</>,
      'Metro and taxi services connect terminals directly to the city.'
    ],
    around: [
      <><a href="https://vbooking.io/attraction/Dubai_Metro-Dubai_Emirate_of_Dubai:2283299?id=2500307" className="text-blue-600 hover:underline">Dubai Metro</a>: driverless, cheap, and punctual.</>,
      'Careem/Uber: great for door-to-door convenience.',
      'Taxis: safe and government regulated.',
      'Trams: best for Marina & JBR connections.'
    ],
    tips: [
      'Buy a NOL card for public transport.',
      'Use the RTA app for real-time bus/metro info.',
      'Rent a car for full flexibility (especially for desert or Abu Dhabi trips).'
    ]
  };

  const shopping = {
    malls: [
      <><a href="https://vbooking.io/attraction/Circle_Mall_By_Dubai_Retail-Dubai_Emirate_of_Dubai:25327274?id=2492708" className="text-blue-600 hover:underline">Dubai Mall</a>: 1,200+ shops + Dubai Aquarium.</>,
      <><a href="https://vbooking.io/attraction/One_Day_Ski_Dubai_with_Snow_Plus_Tickets_in_the_Mall_of_Emirates-Dubai_Emirate_of_:24140924?id=2493736" className="text-blue-600 hover:underline">Mall Of The Emirates</a>: Ski Dubai + Carrefour + luxury brands.</>,
      'City Walk: trendy, open-air shopping with artsy vibes.'
    ],
    markets: [
      <><a href="https://vbooking.io/attraction/Professional_Photoshoot_Tour_of_Dubai_Old_town_Spice_Gold_Souk-Dubai_Emirate_of_Du:25424775?id=2496577" className="text-blue-600 hover:underline">Gold Souk</a>: hundreds of dazzling gold stores.</>,
      'Spice Souk: spices, incense, and heritage scents.',
      'Textile Souk: pashminas, fabrics, tailored clothes.'
    ],
    whatToBuy: [
      'Dates, Arabic coffee, camel milk chocolate.',
      'Oud perfumes, calligraphy art, traditional teapots.',
      'Luxury watches, abayas, and gold jewelry.'
    ]
  };

  const topRatedRestaurants = [
    { title: <><a href="https://vbooking.io/restaurant/Zuma_Dubai-Dubai_Emirate_of_Dubai:1382620?id=4498243" className="text-blue-600 hover:underline">Zuma Dubai</a></>, image: '/images/travles/Zuma Dubai.svg' },
    { title: <><a href="https://vbooking.io/restaurant/Al_fanar_restaurant-Manama:8154495?id=230590" className="text-blue-600 hover:underline">Al Fanar Restaurant & Café</a></>, image: '/images/travles/Al Fanar Restaurant & Café.svg' },
    { title: <><a href="https://vbooking.io/restaurant/CE_LA_VI_Dubai-Dubai_Emirate_of_Dubai:19356940?id=4498257" className="text-blue-600 hover:underline">Cé La Vi Dubai</a></>, image: '/images/travles/Cé La Vi Dubai.svg' },
    { title: <><a href="https://vbooking.io/restaurant/REIF_Japanese_Kushiyaki_Dar_Wasl-Dubai_Emirate_of_Dubai:18902711?id=4499177" className="text-blue-600 hover:underline">Reif Japanese Kushiyaki</a></>, image: '/images/travles/Reif Japanese Kushiyaki.svg' },
    { title: <><a href="https://vbooking.io/restaurant/Pierchic-Dubai_Emirate_of_Dubai:784744?id=4498277" className="text-blue-600 hover:underline">Pierchic</a></>, image: '/images/travles/Pierchic.svg' }
  ];

  const familyHighlights = [
    <><a href="https://vbooking.io/attraction/Dubai_Aquarium_underater_zoo_penguin_cove_with_optional_transport-Dubai_Emirate_of:26810424?id=2494969" className="text-blue-600 hover:underline">Dubai Aquarium </a>& Underwater Zoo</>,
    'Kidzania (Dubai Mall)',
    <><a href="https://vbooking.io/attraction/Dubai_Garden_Glow_Tickets_with_Transport_Options-Dubai_Emirate_of_Dubai:26655742?id=2493527" className="text-blue-600 hover:underline">Dubai Garden Glow</a> (evening lights & dinosaurs)</>,
    <>Legoland Dubai &<a href="https://vbooking.io/attraction/Motiongate_Dubai_with_Private_Transfers-Dubai_Emirate_of_Dubai:27785261?id=2490524" className="text-blue-600 hover:underline">Motiongate Dubai</a> </>,
    <><a href="https://vbooking.io/attraction/The_Green_Planet_Dubai_with_Options-Dubai_Emirate_of_Dubai:26655763?id=2488769" className="text-blue-600 hover:underline">The Green Planet</a> (indoor rainforest dome)</>
  ];
  const familyNote = `Parents enjoy comfort too: family lounges, changing areas, and kids’ menus are everywhere.`;

  return (
    <div className="bg-[#d1e5ed] text-black p-4 md:p-8 space-y-8 rounded-2xl">
      {/* Why Dubai */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Why <a href="https://vbooking.io/83469/destination" className="text-blue-600 hover:underline">Dubai</a>?</h2>
        <p className="leading-relaxed text-base font-normal">{introParagraph}</p>
        <ul className="list-disc list-inside space-y-2 ">
          {introBullets.map((b,i) => <li key={i}>{b}</li>)}
        </ul>
        <p>Whether you’re into cultural exploration or luxury indulgence, <a href="https://vbooking.io/83469/destination" className="text-blue-600 hover:underline">Dubai</a> invites you to experience everything at once — in one place.</p>
      </section>

      {/* Your Travel Map */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Your Travel Map: Regions & Highlights</h2>
        <p>Dubai is best understood through its districts, each designed with a purpose and personality:</p>
        {mapSections.map((sec,i) => (
          <div key={i} className="space-y-2">
            <h3 className="text-xl font-medium">{sec.title}</h3>
            <ul className="list-disc list-inside space-y-1   ">
              {sec.points.map((pt,j) => <li key={j}>{pt}</li>)}
            </ul>
          </div>
        ))}
      </section>

      {/* Top-Rated Attractions */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Top-Rated Attractions</h2>
        <ScrollableSection title="Top-Rated Attractions" items={topRatedAttractions} />
      </section>

      {/* 7 Experiences You Can't Miss */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">7 Experiences You Can&apos;t Miss</h2>
        <ol className="list-decimal list-inside space-y-4   ">
          {experiences.map((e,i) => (
            <li key={i} className="space-y-1">
              <strong className="font-medium text-lg">{e.title}:</strong>
              <p>{e.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 10-Day Itinerary */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">10-Day Itinerary Ideas</h2>
        <ol className="list-decimal list-inside space-y-2   ">
          {itinerary.map((d,i) => (
            <li key={i}><strong className="font-medium text-lg">{d.day} —</strong> {d.activities}</li>
          ))}
        </ol>
      </section>

      {/* Top-Rated Hotels */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Top-Rated Hotels</h2>
        <ScrollableSection title="Top-Rated Hotels" items={topRatedHotels} />
      </section>

      {/* Flavors Of Dubai */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Flavors Of Dubai: What &amp; Where To Eat</h2>
        <div className="flex flex-col">
          <div>
            <h3 className="font-semibold mb-2">Local &amp; Emirati</h3>
            <ul className="list-disc list-inside space-y-1   ">
              {flavors.locals.map((i,k) => <li key={k}>{i}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Fine Dining</h3>
            <ul className="list-disc list-inside space-y-1   ">
              {flavors.fine.map((i,k) => <li key={k}>{i}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Street Eats</h3>
            <ul className="list-disc list-inside space-y-1   ">
              {flavors.street.map((i,k) => <li key={k}>{i}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Getting In & Around */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Getting In &amp; Around</h2>
        <h3 className="font-semibold">Arrival</h3>
        <ul className="list-disc list-inside space-y-1   ">
          {getting.arrival.map((i,k) => <li key={k}>{i}</li>)}
        </ul>
        <h3 className="font-semibold">Getting Around</h3>
        <ul className="list-disc list-inside space-y-1   ">
          {getting.around.map((i,k) => <li key={k}>{i}</li>)}
        </ul>
        <h3 className="font-semibold">Tips</h3>
        <ul className="list-disc list-inside space-y-1   ">
          {getting.tips.map((i,k) => <li key={k}>{i}</li>)}
        </ul>
      </section>

      {/* Shopping & Souvenirs */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Shopping &amp; Souvenirs</h2>
        <h3 className="font-semibold">Top Malls</h3>
        <ul className="list-disc list-inside space-y-1   ">
          {shopping.malls.map((i,k) => <li key={k}>{i}</li>)}
        </ul>
        <h3 className="font-semibold">Souks &amp; Local Markets</h3>
        <ul className="list-disc list-inside space-y-1   ">
          {shopping.markets.map((i,k) => <li key={k}>{i}</li>)}
        </ul>
        <h3 className="font-semibold">What To Buy</h3>
        <ul className="list-disc list-inside space-y-1   ">
          {shopping.whatToBuy.map((i,k) => <li key={k}>{i}</li>)}
        </ul>
      </section>

      {/* Top-Rated Restaurants */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Top-Rated Restaurants</h2>
        <ScrollableSection title="Top-Rated Restaurants" items={topRatedRestaurants} />
      </section>

      {/* Family & Kid-Friendly Highlights */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Family &amp; Kid-Friendly Highlights</h2>
        <ul className="list-disc list-inside space-y-1   ">
          {familyHighlights.map((f,i) => <li key={i}>{f}</li>)}
        </ul>
        <p className="">{familyNote}</p>
      </section>
    </div>
  );
};

export default AttractionsSection;
