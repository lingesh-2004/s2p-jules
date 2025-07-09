
import React, { useEffect, useRef } from 'react';

const InstitutionCarousel = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const institutions = [
    "Thiagarajar College of Engineering",
    "SRM Institute of Science and Technology",
    "Velamal College of Engineering",
    "Lady Doak Callege",
    "Fatima College",
    "The American College",
  ];

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollAmount = 0;
    const scrollStep = 1;
    const scrollSpeed = 30;

    const autoScroll = () => {
      scrollAmount += scrollStep;
      if (scrollAmount >= scrollContainer.scrollWidth / 2) {
        scrollAmount = 0;
      }
      scrollContainer.scrollLeft = scrollAmount;
    };

    const interval = setInterval(autoScroll, scrollSpeed);

    const handleMouseEnter = () => clearInterval(interval);
    const handleMouseLeave = () => {
      clearInterval(interval);
      const newInterval = setInterval(autoScroll, scrollSpeed);
      return newInterval;
    };

    scrollContainer.addEventListener('mouseenter', handleMouseEnter);
    scrollContainer.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      clearInterval(interval);
      scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
      scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-s2p-dark-plum mb-4">
            Partner Institutions
          </h2>
          <p className="text-xl text-gray-600">
            Collaborating with leading educational institutions all over Tamil Nadu
          </p>
        </div>
        
        <div className="relative">
          <div 
            ref={scrollRef}
            className="flex space-x-8 overflow-x-hidden scrollbar-hide"
            style={{ scrollBehavior: 'auto' }}
          >
            {/* Duplicate institutions for seamless loop */}
            {[...institutions, ...institutions].map((institution, index) => (
              <div
                key={`${institution}-${index}`}
                className="flex-shrink-0 mx-4 px-8 py-6 bg-gradient-to-r from-s2p-pale to-s2p-lavender rounded-xl shadow-lg hover-lift transition-all duration-300"
              >
                <div className="text-s2p-dark-plum font-semibold text-lg whitespace-nowrap">
                  {institution}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstitutionCarousel;
