
import Header from "@/components/sections/Header";
import AdminHeader from "@/components/dashboard/admin/AdminHeader";
import { useUser } from "@/context/UserContext";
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
import JoinUsPopup from "@/components/sections/JoinUsPopup";
import LoginDialog from "@/components/auth/LoginDialog";
import { useState, useCallback } from "react";

const Index = () => {
  const { user } = useUser();
  const isAdmin = user?.role === "admin";
  const [joinUsOpen, setJoinUsOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  // Callback to open JoinUsPopup from LoginDialog
  const handleOpenJoinUs = useCallback(() => {
    setJoinUsOpen(true);
  }, []);

  return (
    <div className="min-h-screen">
      {isAdmin ? <AdminHeader /> : <Header />}
      {/* Place LoginDialog and JoinUsPopup at the top level */}
      <div className="fixed top-4 right-4 z-50">
        <LoginDialog open={loginOpen} onOpenChange={setLoginOpen} onOpenJoinUs={handleOpenJoinUs} />
      </div>
      <JoinUsPopup open={joinUsOpen} onClose={() => setJoinUsOpen(false)} />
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
        <div id="mentors">
          <MentorCarousel />
        </div>
        <div id="events">
          <EventsSection />
        </div>
        <div id="testimonials">
          <TestimonialsSection />
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
