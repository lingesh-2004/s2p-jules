import { Toaster } from "@/components/ui/toaster";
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
import { useParams } from "react-router-dom";
function StudentProfileViewOnlyRoute() {
  const { email } = useParams();
  return <StudentProfileViewOnly studentEmail={email} />;
}
function MentorProfileViewOnlyRoute() {
  const { email } = useParams();
  return <MentorProfileViewOnly mentorEmail={email} />;
}
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import JoinUsPage from "@/pages/JoinUs";
import EventsPage from "@/pages/Events";
import MentorsPage from "@/pages/Mentors";

import JoinUsPopup from "@/components/sections/JoinUsPopup";
import { useEffect, useState } from "react";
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
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/Events" element={<EventsPage />} />
              <Route path="/Mentors" element={<MentorsPage />} />
              <Route path="/JoinUs" element={<JoinUsPage />} />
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
                    <Header />
                    <MentorProfileViewOnlyRoute />
                    <Footer />
                  </>
                }
              />
              <Route path="/reset-password/:token" element={<ResetPassword />} />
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
