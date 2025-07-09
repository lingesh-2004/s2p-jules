
import Header from "@/components/sections/Header";
import HeroSection from "@/components/sections/HeroSection";
import MissionSection from "@/components/sections/MissionSection";
import AnalyticsSection from "@/components/sections/AnalyticsSection";
import InstitutionCarousel from "@/components/sections/InstitutionCarousel";
import ChatSection from "@/components/sections/ChatSection";
import BenefitsSection from "@/components/sections/BenefitsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import EventsSection from "@/components/sections/EventsSection";
import MentorCarousel from "@/components/sections/MentorCarousel";
import JoinUsSection from "@/components/sections/JoinUsSection";
import Footer from "@/components/sections/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-16"> {/* Add padding to account for fixed header */}
        <div id="home">
          <HeroSection />
        </div>
        <div id="mission">
          <MissionSection />
        </div>
        <div id="analytics">
          <AnalyticsSection />
        </div>
        <div id="institutions">
          <InstitutionCarousel />
        </div>
        <div id="why-join">
          <ChatSection />
        </div>
        <div id="benefits">
          <BenefitsSection />
        </div>
        <div id="testimonials">
          <TestimonialsSection />
        </div>
        <div id="events">
          <EventsSection />
        </div>
        <div id="mentors">
          <MentorCarousel />
        </div>
        <div id="join-us">
          <JoinUsSection />
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
