function StudentProfileViewOnlyRoute() {
  const { email } = useParams();
  if (!email) {
    return (
      <div className="py-8 text-center text-gray-500">Profile not found.</div>
    );
  }
  return <StudentProfileViewOnly studentEmail={email} />;
}
import { useLocation } from "react-router-dom";

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
import { Toaster } from "@/components/ui/toaster";
import React, { useEffect, useState } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "@/pages/Index";
import StudentDashboard from "@/pages/StudentDashboard";
import MentorDashboard from "@/pages/MentorDashboard";
import AdminDashboard from "@/pages/AdminDashboard";
import NotFound from "@/pages/Notfound";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfService from "@/pages/TermsOfService";
import CookiePolicy from "@/pages/CookiePolicy";
import StudentProfileViewOnly from "@/components/dashboard/shared/StudentProfileViewOnly";
import MentorProfileViewOnly from "@/components/dashboard/shared/MentorProfileViewOnly";
import AdminHeader from "@/components/dashboard/admin/AdminHeader";
import { useParams } from "react-router-dom";
function MentorProfileViewOnlySkeleton() {
  return (
    <div className="max-w-3xl mx-auto py-8 animate-pulse">
      <div className="section-card mb-8 mt-7">
        <div className="relative -mx-6 mb-6">
          <div className="h-48 rounded-t-xl bg-gradient-to-r from-s2p-primary to-s2p-lavender" />
          <div className="absolute -bottom-16 left-8">
            <div className="w-32 h-32 rounded-full bg-gray-200 shadow-strong border-4 border-background" />
          </div>
        </div>
        <div className="pt-16">
          <div className="h-8 w-1/3 bg-gray-200 rounded mb-4" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="h-5 w-2/3 bg-gray-200 rounded" />
            <div className="h-5 w-2/3 bg-gray-200 rounded" />
            <div className="h-5 w-2/3 bg-gray-200 rounded" />
            <div className="h-5 w-2/3 bg-gray-200 rounded" />
          </div>
          <div className="h-4 w-1/2 bg-gray-200 rounded mb-2" />
          <div className="h-4 w-1/3 bg-gray-200 rounded mb-2" />
        </div>
      </div>
      <div className="section-card mb-8">
        <div className="h-6 w-1/4 bg-gray-200 rounded mb-4" />
        <div className="space-y-4">
          <div className="h-4 w-2/3 bg-gray-200 rounded" />
          <div className="h-4 w-1/2 bg-gray-200 rounded" />
        </div>
      </div>
      <div className="section-card mb-8">
        <div className="h-6 w-1/4 bg-gray-200 rounded mb-4" />
        <div className="space-y-4">
          <div className="h-4 w-2/3 bg-gray-200 rounded" />
          <div className="h-4 w-1/2 bg-gray-200 rounded" />
        </div>
      </div>
    </div>
  );
}

function MentorProfileViewOnlyRoute() {
  const { email } = useParams();
  const [mentorData, setMentorData] = React.useState(null);
  const [experienceData, setExperienceData] = React.useState([]);
  const [educationData, setEducationData] = React.useState([]);
  const [certificates, setCertificates] = React.useState([]);
  const [highlights, setHighlights] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (!email) return;
    setLoading(true);
    fetch(`/api/mentors/by-email/${encodeURIComponent(email)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        setMentorData({
          name: data.fullName || data.name || "",
          email: data.email || "",
          phone: data.phone || "",
          designation: data.designation || "",
          institution: data.institution || "",
          yearsOfExperience: data.yearsOfExperience || 0,
          bio: data.bio || "",
          expertise: data.expertise || [],
          mentorshipAreas:
            (data.mentorshipAreas || []).map((a) => a.name || a) || [],
          linkedinUrl: data.linkedinUrl || "",
          calendlyUrl: data.calendlyUrl || "",
          hourlyRate: data.hourlyRate || 0,
          currency: data.currency || "",
          languages: data.languages || [],
          location: data.location || "",
          timeZone: data.timeZone || "",
          profileImage: data.profileImage || "",
          bannerImage: data.bannerImage || "",
        });
        setExperienceData(data.professionalExperience || []);
        setEducationData(data.education || []);
        setCertificates(data.certificates || []);
        setHighlights(data.professionalHighlights || []);
      })
      .finally(() => setLoading(false));
  }, [email]);

  if (loading) return <MentorProfileViewOnlySkeleton />;
  if (!mentorData)
    return (
      <div className="py-8 text-center text-gray-500">Profile not found.</div>
    );

  return <MentorProfileViewOnly mentorId={email || ""} />;
}
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import JoinUsPage from "@/pages/JoinUs";
import Contact from "@/pages/Contact";
import EventsPage from "@/pages/Events";

import JoinUsPopup from "@/components/sections/JoinUsPopup";

import { UserProvider } from "@/context/UserContext";

function GlobalJoinUsPopup() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("openJoinUsPopup", handler);
    return () => window.removeEventListener("openJoinUsPopup", handler);
  }, []);
  return <JoinUsPopup open={open} onClose={() => setOpen(false)} />;
}
import { GlobalAlertProvider } from "@/components/ui/GlobalAlertDialog";
const queryClient = new QueryClient();
import ResetPassword from "@/components/auth/ResetPassword";

const App = () => (
  <GlobalAlertProvider>
    <UserProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <GlobalJoinUsPopup />
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/Events" element={<EventsPage />} />
              <Route path="/JoinUs" element={<JoinUsPage />} />
              <Route path="/Contact" element={<Contact />} />
              <Route
                path="/PrivacyPolicy"
                element={
                  <>
                    <Header />
                    <PrivacyPolicy />
                    <Footer />
                  </>
                }
              />
              <Route
                path="/TermsOfService"
                element={
                  <>
                    <Header />
                    <TermsOfService />
                    <Footer />
                  </>
                }
              />
              <Route
                path="/CookiePolicy"
                element={
                  <>
                    <Header />
                    <CookiePolicy />
                    <Footer />
                  </>
                }
              />
              <Route path="/student/*" element={<StudentDashboard />} />
              <Route path="/mentor/*" element={<MentorDashboard />} />
              <Route
                path="/mentor/student-profile/:email"
                element={
                  <>
                    <Header />
                    <StudentProfileViewOnlyRoute />
                    <Footer />
                  </>
                }
              />
              <Route
                path="/mentor/mentor-profile/:email"
                element={
                  <>
                    <Header />
                    <MentorProfileViewOnlyRoute />
                    <Footer />
                  </>
                }
              />
              <Route
                path="/mentor-profile-view/:email"
                element={
                  <>
                    <Header />
                    <MentorProfileViewOnlyRoute />
                    <Footer />
                  </>
                }
              />
              <Route
                path="/admin/mentor-profile/:email"
                element={
                  <>
                    <Header />
                    <MentorProfileViewOnlyRoute />
                    <Footer />
                  </>
                }
              />
              <Route
                path="/admin/mentor-profile-view/:email"
                element={
                  <>
                    <AdminHeader />
                    <MentorProfileViewOnlyRoute />
                    <Footer />
                  </>
                }
              />
              <Route
                path="/reset-password/:token"
                element={<ResetPassword />}
              />
              <Route
                path="/admin/student-profile/:email"
                element={
                  <>
                    <AdminHeader />
                    <StudentProfileViewOnlyRoute />
                    <Footer />
                  </>
                }
              />
              <Route path="/admin/*" element={<AdminDashboard />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </UserProvider>
  </GlobalAlertProvider>
);

export default App;
