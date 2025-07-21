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
import JoinUsPage from "@/pages/JoinUs";
import EventsPage from "@/pages/Events";
import MentorsPage from "@/pages/Mentors";
import { UserProvider } from "@/context/UserContext";

const queryClient = new QueryClient();

const App = () => (
  <UserProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/Events" element={<EventsPage />} />
            <Route path="/Mentors" element={<MentorsPage />} />
            <Route path="/JoinUs" element={<JoinUsPage />} />
            <Route path="/student/*" element={<StudentDashboard />} />
            <Route path="/mentor/*" element={<MentorDashboard />} />
            <Route path="/admin/*" element={<AdminDashboard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </UserProvider>
);

export default App;
