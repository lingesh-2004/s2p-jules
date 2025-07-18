import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import UserMenu from "@/components/ui/UserMenu";
import { useUser } from "@/context/UserContext";

const studentNav = [
  { id: "home", label: "Home", path: "/" },
  { id: "events", label: "Events", path: "/student/explore-events" },
  { id: "my-events", label: "My Events", path: "/student/events" },
  { id: "mentors", label: "Mentors", path: "/student/mentors" },
  { id: "find-mentors", label: "Find Mentors", path: "/student/find-mentors" },
  { id: "notifications", label: "Notifications", path: "/student/notifications" },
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
        const unread = Array.isArray(data) ? data.filter((n) => !n.read).length : 0;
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

  if (!user) return null;
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-s2p-primary text-white backdrop-blur-md border-b border-s2p-primary shadow-lg w-full">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Leftmost: S2P Logo */}
          <div className="text-3xl font-extrabold text-white tracking-wide cursor-pointer" onClick={() => navigate("/")}>S2P</div>
          {/* Right: Navigation, Profile, Logout */}
          <div className="flex-1 flex justify-end items-center">
            <nav className="hidden lg:flex items-center space-x-6">
              {studentNav.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.path)}
                  className={`relative text-lg font-semibold transition-colors hover:text-s2p-pale ${
                    location.pathname === item.path ? "text-s2p-pale border-b-2 border-s2p-pale pb-1" : "text-white/80"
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
          </div>
        </div>
      </div>
    </header>
  );
};

export default StudentHeader;
