import { Star } from "lucide-react";
import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      name: "Sai Sindhu Sri",
      role: "",
      feedback:
        "We Have Learnt So Many New Terms About Cloud Computing And Web Technologies Words. It Was Very Useful Session For Everyone .It Was Very Good Experience, Thank You.We Understood So Many Things Clearly.We Have Experienced With So Many Real Time Experiences.",
    },
    {
      name: "Raghul",
      role: "",
      feedback:
        "The value added session by tarcin was excellent. we came to know about new things in cloud computing,the staff who took the webinar mr.mohamed arsath was very kind and explaining everything calmly. overall the session was great experience.",
    },
    {
      name: "Bhavana",
      role: "",
      feedback:
        "The 20-day challenge at Tarcin was a meaningful experience. I learned new skills, worked with a great team, and improved my confidence. Each day brought something new, and the mentors were very supportive. I'm thankful for this opportunity and the growth it gave me.",
    },
    {
      name: "Nivetha Kirubakaran",
      role: "",
      feedback:
        "The Section Was Very Useful For Us. We Learned A Lot Of New Things. Our Mentor, Arshath Sir Did A Very Good Job. He Taught Us From The Basics Which Helped Us To Understand Things Clearly. All Of His Real Time Examples Made Us To Completely Understand The Concept Easily. We Are Now Eagerly Waiting To Learn New Things. We Got Motivated To Do Things Efficiently.Thankyou.",
    },
    {
      name: "Noorul Ayesha",
      role: "",
      feedback:
        "Thank you for taking the time to share your positive experience with us and it is good and easy to understand we want more to learn nd understand about emerging technologies such as AI,python,digital marketing.",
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
            Testimonials from our students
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
                className="bg-white p-8 rounded-2xl shadow-xl hover-lift animate-fade-in h-[500px] flex flex-col justify-between"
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

                <div className="flex-1 mb-4">
                  <p className="text-gray-700 leading-relaxed italic">
                    "{testimonial.feedback}"
                  </p>
                </div>

                <div className="flex text-s2p-primary">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-xl">
                      <Star
                        className="w-5 h-5 text-s2p-primary"
                        fill="currentColor"
                      />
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
