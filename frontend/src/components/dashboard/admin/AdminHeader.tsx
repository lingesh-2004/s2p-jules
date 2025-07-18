import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useUser } from "@/context/UserContext";

const adminNavLinks = [
  { label: "Home", path: "/" },
  { label: "Add Event", path: "/admin/add-event" },
  { label: "Events", path: "/admin/events" },
  { label: "Mentor Requests", path: "/admin/pending-mentors" },
  { label: "Event Requests", path: "/admin/event-requests" },
  { label: "Mentors", path: "/admin/mentors" },
  { label: "Students", path: "/admin/students" },
  { label: "Partner Requests", path: "/admin/partners" },
];

const AdminHeader: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useUser();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-[#3B0060] to-[#8B5CF6] text-white backdrop-blur-md border-b border-s2p-primary shadow-lg w-full">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20 w-full">
          {/* Leftmost: S2P Logo */}
          <div
            className="text-3xl font-extrabold text-white tracking-wide cursor-pointer"
            onClick={() => navigate("/")}
          >
            S2P
          </div>
          {/* All other content right-aligned */}
          <div className="flex items-center space-x-10">
            <nav className="hidden lg:flex items-center space-x-10">
              {adminNavLinks.map((item) => (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`text-lg font-semibold transition-colors hover:text-s2p-pale ${
                    isActive(item.path)
                      ? "text-s2p-pale border-b-2 border-s2p-pale pb-1"
                      : "text-white/80"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            {/* Profile Avatar and Logout */}
            <div className="hidden lg:flex items-center space-x-4">
              <span title="Admin" className="focus:outline-none">
                <Avatar>
                  <AvatarFallback className="bg-[#3B0060] text-white">
                    {user?.name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || "A"}
                  </AvatarFallback>
                </Avatar>
              </span>
              <button
                className="px-4 py-2 rounded bg-s2p-pale text-s2p-dark-plum font-semibold hover:bg-s2p-light-plum transition-colors"
                onClick={logout}
              >
                Logout
              </button>
            </div>
            {/* Mobile Menu Button */}
            <button
              onClick={() => {
                // Optionally implement mobile menu logic
              }}
              className="lg:hidden p-2 rounded-md hover:bg-gray-100"
            >
              <span className="sr-only">Toggle menu</span>
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-menu"><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
            </button>
          </div>
        </div>
        {/* Mobile Navigation can be added here if needed */}
      </div>
    </header>
  );
};

export default AdminHeader;
