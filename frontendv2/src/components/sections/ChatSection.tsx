
import React, { useEffect, useRef, useState } from 'react';

const ChatSection = () => {
  const [visibleMessages, setVisibleMessages] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  const conversations = [
    {
      id: 1,
      question: "Will I be eligible for the training and internship progrograms as a newbie?",
      answer: "Yes! Our focus is to train young aspirants with a strong desire to learn and provide comprehensive support throughout their journey."
    },
    {
      id: 2,
      question: "What kind of mentorship can I expect?",
      answer: "Our experienced mentors provide 1-on-1 guidance, skill development, portfolio reviews, and career counseling tailored to your goals."
    },
    {
      id: 3,
      question: "How does S2P bridge the academic-industry gap?",
      answer: "We provide hands-on projects, industry connections, and practical skills training that complement your academic learning."
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate messages in sequence
            conversations.forEach((_, index) => {
              setTimeout(() => {
                setVisibleMessages(prev => [...prev, index]);
              }, index * 1000);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 gradient-purple overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Why Join S2P?
            </h2>
            <p className="text-xl text-s2p-lavender">
              Real questions from students, real answers from our community
            </p>
          </div>
          
          <div className="space-y-12">
            {conversations.map((conversation, index) => (
              <div key={conversation.id} className="space-y-6">
                {/* Student Question */}
                <div 
                  className={`flex items-start space-x-4 transform transition-all duration-700 ${
                    visibleMessages.includes(index) 
                      ? 'translate-x-0 opacity-100' 
                      : '-translate-x-full opacity-0'
                  }`}
                >
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                    <span className="text-white font-semibold text-lg">S</span>
                  </div>
                  <div className="bg-white rounded-2xl rounded-tl-none p-6 shadow-xl flex-1 max-w-md hover-lift">
                    <p className="text-gray-800 text-lg font-medium">
                      "{conversation.question}"
                    </p>
                  </div>
                </div>
                
                {/* Mentor Response */}
                <div 
                  className={`flex items-start space-x-4 justify-end transform transition-all duration-700 delay-300 ${
                    visibleMessages.includes(index) 
                      ? 'translate-x-0 opacity-100' 
                      : 'translate-x-full opacity-0'
                  }`}
                >
                  <div className="bg-s2p-lavender rounded-2xl rounded-tr-none p-6 shadow-xl flex-1 max-w-lg hover-lift">
                    <p className="text-s2p-dark-plum text-lg font-medium">
                      {conversation.answer}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-s2p-primary rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                    <span className="text-white font-semibold text-lg">M</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChatSection;
