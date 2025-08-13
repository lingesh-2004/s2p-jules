import { useState } from "react";
import { Button } from "@/components/ui/button";
import JoinUsPopup from "@/components/sections/JoinUsPopup";

const HeroSection = () => {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <>
      <section className="min-h-screen gradient-purple flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20"></div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="animate-fade-in">
            <h1 className="block w-full text-7xl md:text-8xl font-bold text-white mb-10 leading-tight mx-auto">
              <span className="block w-full mx-auto">
                Bridge Your Path from
              </span>
              <span className="block w-full mx-auto text-s2p-lavender">
                Student to Professional
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-s2p-lavender mb-8 max-w-3xl mx-auto leading-relaxed">
              Join S2P's structured ecosystem for training, mentorship, and
              real-world experience. Transform your academic journey into
              professional success.
            </p>

            <Button
              onClick={() => setShowPopup(true)}
              size="lg"
              className="bg-white text-s2p-primary hover:bg-s2p-pale transition-all duration-300 text-lg px-8 py-6 rounded-xl shadow-xl hover-lift"
            >
              Get Started Today
            </Button>
            {showPopup && (
              <JoinUsPopup
                open={showPopup}
                onClose={() => setShowPopup(false)}
              />
            )}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-subtle">
          <div className="w-6 h-6 border-2 border-white rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>
      {/* Removed popup logic, now using navigation */}
    </>
  );
};

export default HeroSection;
