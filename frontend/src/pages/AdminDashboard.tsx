import { Routes, Route } from "react-router-dom";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import AddEvent from "@/components/dashboard/admin/AddEvent";
import AllEvents from "@/components/dashboard/admin/AllEvents";
import PendingMentors from "@/components/dashboard/admin/PendingMentors";
import ViewMentors from "@/components/dashboard/admin/ViewMentors";
import ViewStudents from "@/components/dashboard/admin/ViewStudents";
import PartnerRequests from "@/components/dashboard/admin/PartnerRequests";
import EventRequests from "@/components/dashboard/admin/EventRequests";
import AdminHeader from "@/components/dashboard/admin/AdminHeader";
import Footer from "@/components/sections/Footer";
import StudentProfileViewOnly from "@/components/dashboard/shared/StudentProfileViewOnly";
import MentorProfileViewOnly from "@/components/dashboard/shared/MentorProfileViewOnly";

const AdminDashboard = () => {
  const navItems = [
    { title: "Add Event", path: "/admin/add-event", component: AddEvent },
    { title: "All Events", path: "/admin/events", component: AllEvents },
    {
      title: "Pending Mentors",
      path: "/admin/pending-mentors",
      component: PendingMentors,
    },
    { title: "View Mentors", path: "/admin/mentors", component: ViewMentors },
    {
      title: "View Students",
      path: "/admin/students",
      component: ViewStudents,
    },
    {
      title: "Partner Requests",
      path: "/admin/partners",
      component: PartnerRequests,
    },
    {
      title: "Event Requests",
      path: "/admin/event-requests",
      component: EventRequests,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <AdminHeader />
      <div className="flex-1 pt-16">
        <DashboardLayout
          title="Admin Dashboard"
          navItems={navItems}
          userType="admin"
        >
          <Routes>
            <Route path="/" element={<AddEvent />} />
            <Route path="/add-event" element={<AddEvent />} />
            <Route path="/events" element={<AllEvents />} />
            <Route path="/pending-mentors" element={<PendingMentors />} />
            <Route path="/mentors" element={<ViewMentors />} />
            <Route path="/students" element={<ViewStudents />} />
            <Route path="/partners" element={<PartnerRequests />} />
            <Route path="/event-requests" element={<EventRequests />} />
            {/* Add route for admin student profile view */}
            <Route
              path="/student-profile/:email"
              element={<AdminStudentProfileRoute />}
            />
            {/* Add route for admin mentor profile view */}
            <Route
              path="/mentor-profile-view/:mentorId"
              element={<AdminMentorProfileRoute />}
            />
          </Routes>
        </DashboardLayout>
      </div>
      <Footer />
    </div>
  );
};

export default AdminDashboard;

// Helper component to use useParams correctly
import { useParams } from "react-router-dom";
function AdminStudentProfileRoute() {
  const { email } = useParams();
  return <StudentProfileViewOnly studentEmail={email} />;
}

function AdminMentorProfileRoute() {
  const { mentorId } = useParams();
  return <MentorProfileViewOnly mentorId={mentorId} />;
}
