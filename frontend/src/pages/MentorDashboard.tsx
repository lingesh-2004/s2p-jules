import { Routes, Route } from "react-router-dom";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import MentorProfile from "@/components/dashboard/mentor/mentor profile/mentorProfile";
import MyStudents from "@/components/dashboard/mentor/MyStudents";
import FindStudents from "@/components/dashboard/mentor/FindStudents";
import MentorEvents from "@/components/dashboard/mentor/MentorEvents";
import CreateEvent from "@/components/dashboard/mentor/CreateEvent";
import MentorNotifications from "@/components/dashboard/mentor/mentornotifications/MentorNotifications";
import WhatsAppCommunity from "@/components/dashboard/shared/WhatsAppCommunity";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import StudentProfileViewOnly from "@/components/dashboard/mentor/StudentProfileViewOnly";

const MentorDashboard = () => {
  const navItems = [
    { title: "My Profile", path: "/mentor/profile", component: MentorProfile },
    { title: "My Students", path: "/mentor/students", component: MyStudents },
    {
      title: "Find Students",
      path: "/mentor/find-students",
      component: FindStudents,
    },
    { title: "My Events", path: "/mentor/events", component: MentorEvents },
    {
      title: "Create Event",
      path: "/mentor/create-event",
      component: CreateEvent,
    },
    {
      title: "Notifications",
      path: "/mentor/notifications",
      component: MentorNotifications,
    },
    {
      title: "WhatsApp Community",
      path: "/mentor/community",
      component: WhatsAppCommunity,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 pt-16">
        <DashboardLayout
          title="Mentor Dashboard"
          navItems={navItems}
          userType="mentor"
        >
          <Routes>
            <Route path="/" element={<MentorProfile />} />
            <Route path="/profile" element={<MentorProfile />} />
            <Route path="/students" element={<MyStudents />} />
            <Route path="/find-students" element={<FindStudents />} />
            <Route path="/events" element={<MentorEvents />} />
            <Route path="/create-event" element={<CreateEvent />} />
            <Route path="/notifications" element={<MentorNotifications />} />
            <Route path="/community" element={<WhatsAppCommunity />} />
            <Route
              path="/student-profile/:email"
              element={<StudentProfileViewOnly />}
            />
          </Routes>
        </DashboardLayout>
      </div>
      <Footer />
    </div>
  );
};

export default MentorDashboard;
