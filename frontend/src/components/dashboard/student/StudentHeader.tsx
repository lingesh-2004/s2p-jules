import { User } from "lucide-react";
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import UserMenu from "@/components/ui/UserMenu";
import { useUser } from "@/context/UserContext";

const studentNav = [
  { id: "home", label: "Home", path: "/" },
  { id: "events", label: "Events", path: "/student/explore-events" },
  { id: "find-mentors", label: "Mentors", path: "/student/find-mentors" },
  { id: "my-events", label: "My Events", path: "/student/events" },
  { id: "mentors", label: "My Mentors", path: "/student/mentors" },
  {
    id: "notifications",
    label: "Notifications",
    path: "/student/notifications",
  },
];

const StudentHeader = () => {
  const { user, logout } = useUser();
  const [profileImage, setProfileImage] = useState<string | undefined>();
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const navigate = useNavigate();
  const location = useLocation();

  // Fetch unread notification count
  useEffect(() => {
    if (!user?.email) return;
    fetch(`/api/notifications/to/${user.email}`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        const unread = Array.isArray(data)
          ? data.filter((n) => !n.read).length
          : 0;
        setUnreadCount(unread);
      });
  }, [user?.email]);

  useEffect(() => {
    if (!user?.email) return;
    fetch(`/api/students/by-email/${encodeURIComponent(user.email)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setProfileImage(data?.profileImage))
      .catch(() => setProfileImage(undefined));
  }, [user?.email]);

  const [isOpen, setIsOpen] = useState(false);
  if (!user) return null;
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-[#3B0060] to-[#8B5CF6] text-white backdrop-blur-md border-b border-s2p-primary shadow-lg w-full h-20 lg:h-20 h-14">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20 lg:h-20 h-14">
          {/* Leftmost: Mobile menu bar, hide logo on mobile */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100 mr-2"
            style={{ height: "40px", width: "40px" }}
          >
            <span className="sr-only">Toggle menu</span>
            <svg
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="feather feather-menu"
            >
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
          <div
            className="hidden lg:flex cursor-pointer items-center h-20"
            onClick={() => navigate("/")}
          >
            <img
              src="/logo.png"
              alt="S2P Logo"
              className="h-10 w-10 mr-2 object-contain rounded-full shadow"
              style={{ minWidth: 40 }}
            />
          </div>
          {/* Right: Navigation, Profile, Logout */}
          <div className="flex-1 flex justify-end items-center">
            <nav className="hidden lg:flex items-center space-x-6">
              {studentNav.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.path)}
                  className={`relative text-lg font-semibold transition-colors hover:text-s2p-pale ${
                    location.pathname === item.path
                      ? "text-s2p-pale border-b-2 border-s2p-pale pb-1"
                      : "text-white/80"
                  }`}
                >
                  {item.label}
                  {item.id === "notifications" && unreadCount > 0 && (
                    <span className="absolute -top-2 -right-4 bg-red-600 text-white text-xs font-bold rounded-full px-1.5 py-0.5 min-w-[20px] flex items-center justify-center shadow-lg">
                      {unreadCount}
                    </span>
                  )}
                </button>
              ))}
              {/* Profile Icon and Logout Button */}
              <UserMenu />
            </nav>
            {/* Mobile: Logout as plain text, avatar rightmost */}
            <span
              className="lg:hidden text-white font-semibold cursor-pointer select-none mr-2"
              onClick={logout}
            >
              Logout
            </span>
            <button
              className="focus:outline-none lg:hidden"
              onClick={() => navigate("/student")}
              title="Profile"
            >
              <Avatar>
                <AvatarFallback className="bg-[#3B0060] text-white">
                  {user?.name?.[0]?.toUpperCase() ||
                    user?.email?.[0]?.toUpperCase() || (
                      <User className="w-6 h-6" />
                    )}
                </AvatarFallback>
              </Avatar>
            </button>
          </div>
          {/* Mobile Navigation Sidebar */}
          {isOpen && (
            <div className="fixed inset-0 z-50 flex lg:hidden">
              {/* Overlay */}
              <div
                className="fixed inset-0 bg-black bg-opacity-40"
                onClick={() => setIsOpen(false)}
              ></div>
              {/* Sidebar */}
              <div className="relative w-64 max-w-full h-full bg-s2p-dark-plum shadow-xl flex flex-col justify-between">
                <nav className="flex flex-col pt-8 px-6 space-y-4">
                  {studentNav.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setIsOpen(false);
                        navigate(item.path);
                      }}
                      className={`text-lg font-semibold transition-colors text-left hover:text-s2p-pale ${
                        location.pathname === item.path
                          ? "text-s2p-pale border-b-2 border-s2p-pale pb-1"
                          : "text-white/80"
                      }`}
                    >
                      {item.label}
                      {item.id === "notifications" && unreadCount > 0 && (
                        <span className="ml-2 bg-red-600 text-white text-xs font-bold rounded-full px-1.5 py-0.5 min-w-[20px] flex items-center justify-center shadow-lg">
                          {unreadCount}
                        </span>
                      )}
                    </button>
                  ))}
                </nav>
                <div className="px-6 pb-8 flex flex-col items-center space-y-4">
                  <UserMenu />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default StudentHeader;
