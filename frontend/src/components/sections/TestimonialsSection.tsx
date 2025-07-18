import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Data Science Student at Thiagarajar College of Engineering",
      image:
        "https://images.unsplash.com/photo-1494790108755-2616b612c04e?ixlib=rb-4.0.3&auto=format&w=150&h=150&fit=crop",
      feedback:
        "S2P transformed my career trajectory. The mentorship and real-world projects gave me the confidence and skills I needed to land my dream job.",
    },
    {
      name: "Rahul Sharma",
      role: "Student at Fatima College",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&w=150&h=150&fit=crop",
      feedback:
        "The structured approach and industry connections through S2P were invaluable. I went from student to professional in record time.",
    },
    {
      name: "Emily Johnson",
      role: "Former Intern at Tarcin",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&w=150&h=150&fit=crop",
      feedback:
        "S2P's community and mentorship program provided the support system I needed. The personalized guidance made all the difference.",
    },
    {
      name: "David Park",
      role: "Student from LDC",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&w=150&h=150&fit=crop",
      feedback:
        "The hands-on projects and expert mentorship at S2P prepared me for the challenges of the tech industry better than any classroom could.",
    },
    {
      name: "Maria Rodriguez",
      role: "Computer Engineering Student at TCE",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&w=150&h=150&fit=crop",
      feedback:
        "S2P didn't just teach me technical skills - it gave me the professional network and confidence to succeed in competitive tech roles.",
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, currentIndex]);

  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % testimonials.length;
      visible.push({ ...testimonials[index], originalIndex: index });
    }
    return visible;
  };

  return (
    <section
      className="py-20 gradient-purple relative"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What Our Members Say
          </h2>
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

          {/* Testimonials */}
          <div className="grid md:grid-cols-3 gap-8">
            {getVisibleTestimonials().map((testimonial, index) => (
              <div
                key={`${testimonial.originalIndex}-${currentIndex}`}
                className="bg-white p-8 rounded-2xl shadow-xl hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 rounded-full bg-s2p-primary flex items-center justify-center mr-4 shadow-lg">
                    <span className="text-white font-bold text-2xl select-none">
                      {testimonial.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-s2p-dark-plum text-lg">
                      {testimonial.name}
                    </h3>
                    <p className="text-s2p-primary font-medium">
                      {testimonial.role}
                    </p>
                  </div>
                </div>

                <p className="text-gray-700 leading-relaxed italic mb-4">
                  "{testimonial.feedback}"
                </p>

                <div className="flex text-s2p-primary">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-xl">
                      ★
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-white scale-125"
                    : "bg-white/50 hover:bg-white/75"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
