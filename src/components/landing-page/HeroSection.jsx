import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css"; // Ensure CSS is imported!
const CircularIconsCarousel = ({
  icons,
  radius = 150,
  iconSize = 68,
  autoRotate = true,
  rotationSpeed = 3000,
  showDebugCircle = false,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const totalIcons = icons.length;

  const calculatePositions = () => {
    return icons.map((icon, index) => {
      const angleOffset = (index - currentIndex) * (360 / totalIcons);
      const angle = (angleOffset * Math.PI) / 180;

      const x = Math.sin(angle) * radius;
      const y = -Math.cos(angle) * radius;

      const zIndex = Math.round(Math.cos(angle) * 10) + 10;
      const scale = 1;

      return {
        x,
        y,
        scale,
        zIndex,
        icon,
      };
    });
  };

  useEffect(() => {
    if (!autoRotate) return;
    const interval = setInterval(() => {
      if (!isAnimating) {
        setIsAnimating(true);
        setCurrentIndex((prevIndex) => (prevIndex + 1) % totalIcons);

        setTimeout(() => {
          setIsAnimating(false);
        }, 1000);
      }
    }, rotationSpeed);

    return () => clearInterval(interval);
  }, [isAnimating, totalIcons, autoRotate, rotationSpeed]);

  const positions = calculatePositions();
  return (
    <div className="relative w-full h-full">
      {showDebugCircle && (
        <div
          className="absolute border border-dashed border-gray-300 rounded-full opacity-30"
          style={{
            width: radius * 2,
            height: radius * 2,
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />
      )}

      {positions.map((position, index) => (
        <div
          key={index}
          className="absolute transition-all duration-1000 ease-in-out"
          style={{
            transform: `translate(${position.x}px, ${position.y}px) translate(-50%, -50%)`,
            left: "50%",
            top: "50%",
            zIndex: position.zIndex,
          }}
        >
          <div
            className="flex items-center justify-center"
            style={{
              width: iconSize,
              height: iconSize,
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

const HeroSection = () => {
  const { t, i18n } = useTranslation("landing");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [screenSize, setScreenSize] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 1024,
    height: typeof window !== "undefined" ? window.innerHeight : 768,
  });

  useEffect(() => {
    const handleResize = () => {
      setScreenSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

 const handleSubmit = () => {
  if (phoneNumber.trim()) {
    console.log("Phone number submitted:", phoneNumber);
   
  }
   window.open("https://calendly.com/wasila-vbooking/ai-travel-agent-demo", "_blank");
};


  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  const calculateCircleDots = () => {
    const isMobile = screenSize.width < 640;
    const isTablet = screenSize.width >= 640 && screenSize.width < 1024;

    let borderRadius;
    if (isMobile) {
      borderRadius = 125; // 250/2
    } else if (isTablet) {
      borderRadius = 175; // 350/2
    } else {
      borderRadius = 206.5; // 413/2
    }

    const numberOfDots = 7;

    return Array.from({ length: numberOfDots }, (_, index) => {
      const angle = ((index * 360) / numberOfDots) * (Math.PI / 180);
      const x = Math.sin(angle) * borderRadius;
      const y = -Math.cos(angle) * borderRadius;

      return {
        x,
        y,
        isHighlighted: index === 0,
      };
    });
  };

  const circleDots = calculateCircleDots();

  // Responsive values
  const getResponsiveValues = () => {
    const isMobile = screenSize.width < 640;
    const isTablet = screenSize.width >= 640 && screenSize.width < 1024;

    if (isMobile) {
      return {
        carouselRadius: 130,
        iconSize: 45,
        dotSize: 40,
        gradientSize: { w: 200, h: 200 },
        borderSize: { w: 250, h: 250 },
        logoSize: { w: 120, h: 120 },
        containerHeight: 350,
      };
    } else if (isTablet) {
      return {
        carouselRadius: 175,
        iconSize: 58,
        dotSize: 55,
        gradientSize: { w: 280, h: 280 },
        borderSize: { w: 350, h: 350 },
        logoSize: { w: 160, h: 160 },
        containerHeight: 450,
      };
    } else {
      return {
        carouselRadius: 210,
        iconSize: 68,
        dotSize: 65,
        gradientSize: { w: 335, h: 335 },
        borderSize: { w: 413, h: 413 },
        logoSize: { w: 196, h: 196 },
        containerHeight: 550,
      };
    }
  };

  const responsiveValues = getResponsiveValues();

  return (
    <div className=" w-full mx-auto bg-[#F7FCFC] py-6 sm:py-10 lg:py-8 ">
      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-10px) rotate(1deg);
          }
          66% {
            transform: translateY(5px) rotate(-1deg);
          }
          100% {
            transform: translateY(0px) rotate(0deg);
          }
        }

        @keyframes floatReverse {
          0% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(8px) rotate(-1deg);
          }
          66% {
            transform: translateY(-12px) rotate(1deg);
          }
          100% {
            transform: translateY(0px) rotate(0deg);
          }
        }

        @keyframes subtle-bounce {
          0%,
          100% {
            transform: translateY(0px) scale(1);
          }
          50% {
            transform: translateY(-3px) scale(1.02);
          }
        }

        .floating-label-1 {
          animation: float 4s ease-in-out infinite;
          animation-delay: 0s;
        }

        .floating-label-2 {
          animation: floatReverse 3.5s ease-in-out infinite;
          animation-delay: 1s;
        }

        .floating-label-1:hover {
          animation: subtle-bounce 0.6s ease-in-out infinite;
        }

        .floating-label-2:hover {
          animation: subtle-bounce 0.6s ease-in-out infinite;
        }
      `}</style>

      {/* Main Container */}
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-0">
        {/* Mobile: Content first, then Image */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 lg:gap-16">
          {/* Left Side - Content */}
          <div
            className={`flex flex-col gap-4 sm:gap-6 ${
              i18n.language === "ar" ? "lg:w-[50%]" : "lg:w-1/2"
            } w-full order-1 lg:order-1`}
          >
            {" "}
            {/* Header Container */}
            <div className="flex flex-col gap-3 sm:gap-4">
              {/* Header Title */}
              <h1
                className={`text-[#9C25A0] font-medium text-4xl sm:text-3xl md:text-4xl lg:text-5xl   ${
                  i18n.language === "ar"
                    ? "leading-relaxed xl:text-[46px]"
                    : "leading-tight xl:text-[46px]"
                } text-start`}
              >
                {" "}
                {t("heroSection.title.part1")}
                <br />
                <span className="text-[#2D63CF]">
                  {t("heroSection.title.part2")}
                </span>
              </h1>
              {/* Header Subtitle */}
              <p
                className={`text-[#667085] text-sm sm:text-base lg:text-base text-center lg:text-start leading-[2] ${
                  i18n.language === "ar" ? "w-full" : "lg:w-[90%]"
                }`}
              >
                {t("heroSection.subtitle")}
              </p>
            </div>
            {/* Features Row */}
            <div className="w-full flex flex-wrap gap-3 sm:gap-4 md:gap-6 lg:gap-8 justify-center lg:justify-start">
              {/* Feature Item 1 */}
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0">
                  <img
                    src="/images/landingpage/checkmark.png"
                    alt="Checkmark"
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="font-semibold text-black/90 text-sm sm:text-base">
                  {t("heroSection.features.aiPowered")}
                </span>
              </div>
              {/* Feature Item 2 */}
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0">
                  <img
                    src="/images/landingpage/checkmark.png"
                    alt="Checkmark"
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="font-semibold text-black/90 text-sm sm:text-base">
                  {t("heroSection.features.automationWorkflow")}
                </span>
              </div>
              {/* Feature Item 3 - Moved to new line on mobile */}
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0">
                  <img
                    src="/images/landingpage/checkmark.png"
                    alt="Checkmark"
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="font-semibold text-black/90 text-sm sm:text-base">
                  {t("heroSection.features.fullyWhiteLabeled")}
                </span>
              </div>
            </div>
            {/* Features Container */}
            <div className="flexflex-col gap-4 sm:gap-6 lg:max-w-[630px]">
              <div className="flex items-center justify-between w-full mx-auto lg:mx-0 border border-[#DCE0E5] rounded-full bg-white ">
                <div className="relative w-full">
                  {/* Placeholder Overlay */}
                  {!phoneNumber || phoneNumber === "971" ? (
                    <span className="absolute left-[100px] top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-sm">
                      {/* {t('heroSection.inputPlaceholder')} */}
                      Enter Mobile Number
                    </span>
                  ) : null}

                  <PhoneInput
                    country={"ae"}
                    value={phoneNumber}
                    onChange={setPhoneNumber}
                    inputStyle={{
                      border: "none",
                      width: "100%",
                      fontSize: "1rem",
                      background: "transparent",
                      color: "#111827",
                      paddingLeft: "45px", // Leave space for placeholder
                    }}
                    buttonStyle={{
                      border: "none",
                      background: "transparent",
                    }}
                    inputProps={{
                      name: "phoneNumber",
                      required: true,
                    }}
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  className="bg-[#9C25A0] text-white py-2 px-6 flex items-center justify-center rounded-full m-2 flex-shrink-0 hover:bg-[#1e4ca3] transition-colors"
                >
                  Book Your Demo Today
                </button>
              </div>
            </div>
            {/* Categories Container */}
            <div
              className={` grid lg:max-w-[630px] grid-cols-2 sm:grid-cols-4 gap-3  ${
                i18n.language === "ar" ? "sm:gap-4" : "sm:gap-0"
              }`}
            >
              {/* Category Item 1 - Flights */}
              <div className="flex items-center gap-2 w-1/2">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#1C78FF] rounded-full flex items-center justify-center flex-shrink-0">
                  <img
                    src="/images/landingpage/Category Icon Container.png"
                    alt="Flights Icon"
                    className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                  />
                </div>
                <span className="font-medium text-sm sm:text-base text-gray-800">
                  {t("heroSection.categories.flights")}
                </span>
              </div>
              {/* Category Item 2 - Hotels */}
              <div className="flex items-center gap-2 w-1/2">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#3DB44C] rounded-full flex items-center justify-center flex-shrink-0">
                  <img
                    src="/images/landingpage/Category Icon Container-1.png"
                    alt="Hotels Icon"
                    className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                  />
                </div>
                <span className="font-medium text-sm sm:text-base text-gray-800">
                  {t("heroSection.categories.hotels")}
                </span>
              </div>
              {/* Category Item 3 - Transfers */}
              <div className="flex items-center gap-2 w-1/2">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#F5755A] rounded-full flex items-center justify-center flex-shrink-0">
                  <img
                    src="/images/landingpage/Category Icon Container-2.png"
                    alt="Transfers Icon"
                    className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                  />
                </div>
                <span className="font-medium text-sm sm:text-base text-gray-800">
                  {t("heroSection.categories.transfers")}
                </span>
              </div>
              {/* Category Item 4 - Experiences */}
              <div className="flex items-center gap-2 w-1/2">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#FFD55A] rounded-full flex items-center justify-center flex-shrink-0">
                  <img
                    src="/images/landingpage/Category Icon Container-3.png"
                    alt="Experiences Icon"
                    className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                  />
                </div>
                <span className="font-medium text-sm sm:text-base text-gray-800">
                  {t("heroSection.categories.experiences")}
                </span>
              </div>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="relative lg:w-1/2 w-full order-2 lg:order-2 lg:scale-90   ">
            {/* Responsive container */}
            <div
              className="relative w-full max-w-[500px] mx-auto lg:max-w-none"
              style={{ height: `${responsiveValues.containerHeight}px` }}
            >
              {/* Main VBooking Logo Section */}
              <div className="relative w-full h-full flex items-center justify-center">
                {/* Circular Elements */}
                <div
                  className="absolute rounded-full bg-gradient-to-r from-[#D0ECEF] to-[#A8DCE1] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                  style={{
                    width: `${responsiveValues.gradientSize.w}px`,
                    height: `${responsiveValues.gradientSize.h}px`,
                  }}
                ></div>
                <div
                  className="absolute rounded-full border border-dashed border-[#B0C4EE] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                  style={{
                    width: `${responsiveValues.borderSize.w}px`,
                    height: `${responsiveValues.borderSize.h}px`,
                  }}
                ></div>

                {/* VBooking Logo */}
                <div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
                  style={{
                    width: `${responsiveValues.logoSize.w}px`,
                    height: `${responsiveValues.logoSize.h}px`,
                  }}
                >
                  <img
                    src="/images/landingpage/v symbol png small.svg"
                    alt="VBooking Logo"
                    className="w-full h-full object-contain"
                  />
                  <div
                    className="absolute w-full text-center"
                    style={{
                      bottom:
                        screenSize.width < 640
                          ? "-20px"
                          : screenSize.width < 1024
                          ? "-25px"
                          : "-30px",
                    }}
                  >
                    <img
                      src="/images/landingpage/booking text.svg"
                      alt="Booking Text"
                      className="inline-block"
                      style={{
                        height:
                          screenSize.width < 640
                            ? "12px"
                            : screenSize.width < 1024
                            ? "16px"
                            : "20px",
                      }}
                    />
                  </div>
                </div>

                {/* Circle dots */}
                {circleDots.map((dot, index) => (
                  <div
                    key={index}
                    className="absolute rounded-full bg-[#F7FCFC] "
                    style={{
                      width: `${responsiveValues.dotSize}px`,
                      height: `${responsiveValues.dotSize}px`,
                      left: "50%",
                      top: "50%",
                      transform: `translate(${
                        dot.x - responsiveValues.dotSize / 2
                      }px, ${dot.y - responsiveValues.dotSize / 2}px)`,
                    }}
                  />
                ))}

                {/* Product Icons Carousel */}
                <div className="absolute inset-0">
                  <CircularIconsCarousel
                    icons={[
                      {
                        src: "/images/landingpage/iconproducts icons01.png",
                        alt: "Product Icon 1",
                      },
                      {
                        src: "/images/landingpage/iconproducts icons02.png",
                        alt: "Product Icon 2",
                      },
                      {
                        src: "/images/landingpage/iconproducts icons03.png",
                        alt: "Product Icon 3",
                      },
                      {
                        src: "/images/landingpage/iconproducts icons04.png",
                        alt: "Product Icon 4",
                      },
                      {
                        src: "/images/landingpage/iconproducts icons05.png",
                        alt: "Product Icon 5",
                      },
                      {
                        src: "/images/landingpage/iconproducts icons06.png",
                        alt: "Product Icon 6",
                      },
                      {
                        src: "/images/landingpage/iconproducts icons07.png",
                        alt: "Product Icon 7",
                      },
                    ]}
                    radius={responsiveValues.carouselRadius}
                    iconSize={responsiveValues.iconSize}
                    autoRotate={true}
                    rotationSpeed={3000}
                    showDebugCircle={false}
                  />
                </div>
              </div>

              {/* Growth Rate Label */}
              <div
                className="floating-label-1 absolute bg-white rounded-lg shadow-lg z-30 cursor-pointer transition-all duration-300 hover:shadow-xl"
                style={{
                  top:
                    screenSize.width < 640
                      ? "10px"
                      : screenSize.width < 1024
                      ? "0px"
                      : "-10px",
                  right:
                    screenSize.width < 640
                      ? "10px"
                      : screenSize.width < 1024
                      ? "20px"
                      : "40px",
                  width:
                    screenSize.width < 640
                      ? "120px"
                      : screenSize.width < 1024
                      ? "140px"
                      : "172px",
                  padding:
                    screenSize.width < 640
                      ? "8px"
                      : screenSize.width < 1024
                      ? "12px"
                      : "16px",
                }}
              >
                <div className="flex flex-col">
                  <span
                    className="font-bold text-[#1D3669]"
                    style={{
                      fontSize:
                        screenSize.width < 640
                          ? "16px"
                          : screenSize.width < 1024
                          ? "18px"
                          : "20px",
                    }}
                  >
                    Powered by{" "}
                  </span>
                  <span
                    style={{
                      fontSize:
                        screenSize.width < 640
                          ? "12px"
                          : screenSize.width < 1024
                          ? "14px"
                          : "16px",
                    }}
                  >
                    VBooking
                  </span>
                </div>
                {/* Plane Icon */}
                <img
                  src="/images/landingpage/plane.png"
                  alt="Plane Icon"
                  className="absolute"
                  style={{
                    width:
                      screenSize.width < 640
                        ? "60px"
                        : screenSize.width < 1024
                        ? "124px"
                        : "128px",
                    height:
                      screenSize.width < 640
                        ? "60px"
                        : screenSize.width < 1024
                        ? "124px"
                        : "128px",
                    top:
                      screenSize.width < 640
                        ? "90%"
                        : screenSize.width < 1024
                        ? "20%"
                        : "50%",
                    right:
                      screenSize.width < 640
                        ? "-30px"
                        : screenSize.width < 1024
                        ? "-100px"
                        : "-70px",
                  }}
                />
              </div>

              {/* Happy Clients Label */}
              <div
                className="floating-label-2 absolute bg-[#224A9A] text-white rounded-lg z-30 cursor-pointer transition-all duration-300 hover:shadow-xl hover:bg-[#1e3f87]"
                style={{
                  bottom:
                    screenSize.width < 640
                      ? "-20px"
                      : screenSize.width < 1024
                      ? "0px"
                      : "-20px",
                  left:
                    screenSize.width < 640
                      ? "10px"
                      : screenSize.width < 1024
                      ? "20px"
                      : "40px",
                  width:
                    screenSize.width < 640
                      ? "135px"
                      : screenSize.width < 1024
                      ? "180px"
                      : "180px",
                  padding:
                    screenSize.width < 640
                      ? "8px"
                      : screenSize.width < 1024
                      ? "12px"
                      : "16px",
                }}
              >
                <div className="flex flex-col items-start">
                  <span
                    className="font-bold"
                    style={{
                      fontSize:
                        screenSize.width < 640
                          ? "16px"
                          : screenSize.width < 1024
                          ? "18px"
                          : "20px",
                    }}
                  >
                    Faster Growth
                  </span>
                </div>
                {/* Plane Icon */}
                <img
                  src="/images/landingpage/plane.png"
                  alt="Plane Icon"
                  className="absolute"
                  style={{
                    width:
                      screenSize.width < 640
                        ? "60px"
                        : screenSize.width < 1024
                        ? "124px"
                        : "128px",
                    height:
                      screenSize.width < 640
                        ? "60px"
                        : screenSize.width < 1024
                        ? "124px"
                        : "128px",
                    top:
                      screenSize.width < 640
                        ? "-100%"
                        : screenSize.width < 1024
                        ? "-140%"
                        : "-140%",
                    left:
                      screenSize.width < 640
                        ? "-10px"
                        : screenSize.width < 1024
                        ? "-12px"
                        : "-20px",
                  }}
                />
              </div>

              {/* Decorative planes */}
              <img
                src="/images/landingpage/decorative plane purple.png"
                alt="Decorative Plane"
                className="absolute pointer-events-none"
                style={{
                  top:
                    screenSize.width < 640
                      ? "20px"
                      : screenSize.width < 1024
                      ? "30px"
                      : "120px",
                  right:
                    screenSize.width < 640
                      ? "-40px"
                      : screenSize.width < 1024
                      ? "-60px"
                      : "-80px",
                  width:
                    screenSize.width < 640
                      ? "200px"
                      : screenSize.width < 1024
                      ? "300px"
                      : "400px",
                }}
              />
              <img
                src="/images/landingpage/decorative plane blue.png"
                alt="Decorative Plane"
                className="absolute  pointer-events-none "
                style={{
                  top:
                    screenSize.width < 640
                      ? "-10px"
                      : screenSize.width < 1024
                      ? "-20px"
                      : "-20px",
                  left:
                    screenSize.width < 640
                      ? "-60px"
                      : screenSize.width < 1024
                      ? "-80px"
                      : "-40px",
                  width:
                    screenSize.width < 640
                      ? "200px"
                      : screenSize.width < 1024
                      ? "300px"
                      : "400px",
                }}
              />
              <img
                src="/images/landingpage/maps icon.png"
                alt="Decorative Plane"
                className="absolute  pointer-events-none "
                style={{
                  top:
                    screenSize.width < 640
                      ? "-10px"
                      : screenSize.width < 1024
                      ? "-20px"
                      : "-5px",
                  left:
                    screenSize.width < 640
                      ? "-60px"
                      : screenSize.width < 1024
                      ? "-80px"
                      : "40%",
                  width:
                    screenSize.width < 640
                      ? "20px"
                      : screenSize.width < 1024
                      ? "50px"
                      : "50px",
                }}
              />
              <img
                src="/images/landingpage/plane paper.png"
                alt="Decorative Plane"
                className="absolute  pointer-events-none "
                style={{
                  bottom:
                    screenSize.width < 640
                      ? "-10px"
                      : screenSize.width < 1024
                      ? "-20px"
                      : "-5px",
                  left:
                    screenSize.width < 640
                      ? "-60px"
                      : screenSize.width < 1024
                      ? "-80px"
                      : "50%",
                  width:
                    screenSize.width < 640
                      ? "20px"
                      : screenSize.width < 1024
                      ? "50px"
                      : "50px",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
