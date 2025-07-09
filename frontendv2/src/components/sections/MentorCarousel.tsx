
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const MentorCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const mentors = [
    {
      name: "Dr. Alex Kumar",
      title: "Senior Software Engineer",
      company: "Google",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&w=150&h=150&fit=crop",
      bio: "10+ years in full-stack development, specialized in scalable web applications and cloud architecture.",
      rating: 4.9,
      students: 120
    },
    {
      name: "Sarah Williams",
      title: "Product Design Lead",
      company: "Apple",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&w=150&h=150&fit=crop",
      bio: "Award-winning designer with expertise in user experience and interface design for consumer products.",
      rating: 4.8,
      students: 95
    },
    {
      name: "Michael Chen",
      title: "Data Science Manager",
      company: "Microsoft",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&w=150&h=150&fit=crop",
      bio: "Machine learning expert with 8 years of experience in AI-driven solutions and team leadership.",
      rating: 4.9,
      students: 87
    },
    {
      name: "Dr. Priya Patel",
      title: "DevOps Architect",
      company: "Amazon",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612c04e?ixlib=rb-4.0.3&auto=format&w=150&h=150&fit=crop",
      bio: "Cloud infrastructure specialist helping companies scale their operations globally and efficiently.",
      rating: 4.7,
      students: 110
    },
    {
      name: "James Rodriguez",
      title: "Cybersecurity Director",
      company: "Meta",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&w=150&h=150&fit=crop",
      bio: "Security expert protecting digital assets for Fortune 500 companies with innovative solutions.",
      rating: 4.8,
      students: 75
    },
    {
      name: "Lisa Zhang",
      title: "Mobile Development Lead",
      company: "Spotify",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&w=150&h=150&fit=crop",
      bio: "iOS and Android development expert with focus on user engagement and performance optimization.",
      rating: 4.9,
      students: 92
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % mentors.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + mentors.length) % mentors.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(nextSlide, 3500);
    return () => clearInterval(interval);
  }, [isAutoPlaying, currentIndex]);

  const getVisibleMentors = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % mentors.length;
      visible.push({ ...mentors[index], originalIndex: index });
    }
    return visible;
  };

  return (
    <section 
      className="py-20 gradient-purple overflow-hidden relative"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Meet Our Mentors
          </h2>
          <p className="text-xl text-s2p-lavender">
            Learn from industry leaders and experienced professionals
          </p>
        </div>
        
        <div className="relative max-w-6xl mx-auto">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
          >
            <ChevronRight size={24} />
          </button>

          {/* Mentor Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {getVisibleMentors().map((mentor, index) => (
              <div
                key={`${mentor.originalIndex}-${currentIndex}`}
                className="bg-white p-6 rounded-2xl shadow-xl hover-lift animate-fade-in min-h-[320px] flex flex-col"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center mb-4">
                  <img
                    src={mentor.image}
                    alt={mentor.name}
                    className="w-16 h-16 rounded-full object-cover mr-4 shadow-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-s2p-dark-plum text-lg">
                      {mentor.name}
                    </h3>
                    <p className="text-s2p-primary font-medium text-sm">
                      {mentor.title}
                    </p>
                    <p className="text-gray-600 text-xs">
                      {mentor.company}
                    </p>
                  </div>
                </div>
                
                <p className="text-gray-700 text-sm leading-relaxed mb-4 flex-1">
                  {mentor.bio}
                </p>
                
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <div className="flex items-center text-s2p-primary">
                    <span className="text-sm mr-1">★ {mentor.rating}</span>
                  </div>
                  <div className="text-xs text-gray-500">
                    {mentor.students} students mentored
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {mentors.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-white scale-125' 
                    : 'bg-white/50 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MentorCarousel; 