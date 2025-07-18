import { Routes, Route } from "react-router-dom";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import StudentProfile from "@/components/dashboard/student/StudentProfile";
import MyMentors from "@/components/dashboard/student/MyMentors";
import FindMentors from "@/components/dashboard/student/FindMentors";
import MyEvents from "@/components/dashboard/student/MyEvents";
import ExploreEvents from "@/components/dashboard/student/ExploreEvents";
import MentorNotifications from "@/components/dashboard/mentor/mentornotifications/MentorNotifications";
import WhatsAppCommunity from "@/components/dashboard/shared/WhatsAppCommunity";
import StudentHeader from "@/components/dashboard/student/StudentHeader";
import Footer from "@/components/sections/Footer";
import StudentNotifications from "@/components/dashboard/student/StudentNotifications";

const StudentDashboard = () => {
  const navItems = [
    {
      title: "My Profile",
      path: "/student/profile",
      component: StudentProfile,
    },
    { title: "My Mentors", path: "/student/mentors", component: MyMentors },
    {
      title: "Find Mentors",
      path: "/student/find-mentors",
      component: FindMentors,
    },
    { title: "My Events", path: "/student/events", component: MyEvents },
    {
      title: "Explore Events",
      path: "/student/explore-events",
      component: ExploreEvents,
    },
    {
      title: "Notifications",
      path: "/student/notifications",
      component: StudentNotifications,
    },
    {
      title: "WhatsApp Community",
      path: "/student/community",
      component: WhatsAppCommunity,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <StudentHeader />
      <div className="flex-1 pt-16">
        <DashboardLayout
          title="Student Dashboard"
          navItems={navItems}
          userType="student"
        >
          <Routes>
            <Route path="/" element={<StudentProfile />} />
            <Route path="/profile" element={<StudentProfile />} />
            <Route path="/mentors" element={<MyMentors />} />
            <Route path="/find-mentors" element={<FindMentors />} />
            <Route path="/events" element={<MyEvents />} />
            <Route path="/explore-events" element={<ExploreEvents />} />
            <Route path="/notifications" element={<StudentNotifications />} />
            <Route path="/community" element={<WhatsAppCommunity />} />
          </Routes>
        </DashboardLayout>
      </div>
      <Footer />
    </div>
  );
};

export default StudentDashboard;
