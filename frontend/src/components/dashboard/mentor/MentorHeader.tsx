import { User } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useMentorUnreadNotifications } from "./useMentorUnreadNotifications";
import { useNavigate, useLocation } from "react-router-dom";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useUser } from "@/context/UserContext";

const mentorNavItems = [
  { label: "Home", path: "/" },
  { label: "Students", path: "/mentor/find-students" },
  { label: "My Students", path: "/mentor/students" },
  { label: "Create Event", path: "/mentor/create-event" },
  { label: "My Events", path: "/mentor/events" },
  { label: "Notifications", path: "/mentor/notifications" },
];

const MentorHeader = () => {
  const [isOpen, setIsOpen] = useState(false);
  const unreadCount = useMentorUnreadNotifications();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useUser();

  const isActive = (path: string) => location.pathname === path;
  // removed duplicate declaration

  // unreadCount is now provided by the useMentorUnreadNotifications hook

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-[#3B0060] to-[#8B5CF6] text-white backdrop-blur-md border-b border-s2p-primary shadow-lg w-full h-20 lg:h-20 h-14">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20 lg:h-20 h-14 w-full">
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
          <div className="flex items-center justify-end w-full space-x-4 lg:space-x-10">
            <nav className="hidden lg:flex items-center space-x-10">
              {mentorNavItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`relative text-lg font-semibold transition-colors hover:text-s2p-pale ${
                    isActive(item.path)
                      ? "text-s2p-pale border-b-2 border-s2p-pale pb-1"
                      : "text-white/80"
                  }`}
                >
                  {item.label}
                  {item.label === "Notifications" && unreadCount > 0 && (
                    <span className="absolute -top-2 -right-4 bg-red-600 text-white text-xs font-bold rounded-full px-1.5 py-0.5 min-w-[20px] flex items-center justify-center shadow-lg">
                      {unreadCount}
                    </span>
                  )}
                </button>
              ))}
            </nav>
            {/* Logout/Login as plain text in mobile, button in desktop */}
            <span className="hidden lg:inline-block">
              <button
                className="px-4 py-2 rounded bg-s2p-pale text-s2p-dark-plum font-semibold hover:bg-s2p-light-plum transition-colors"
                onClick={logout}
              >
                Logout
              </button>
              <button
                className="focus:outline-none ml-2"
                onClick={() => navigate("/mentor")}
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
            </span>
            <span className="lg:hidden flex items-center">
              <span
                className="text-white font-semibold cursor-pointer select-none mr-2"
                onClick={logout}
              >
                Logout
              </span>
              <button
                className="focus:outline-none"
                onClick={() => navigate("/mentor")}
                title="Profile"
              >
                <Avatar>
                  {user?.profileImage &&
                  typeof user.profileImage === "string" &&
                  user.profileImage.trim() !== "" ? (
                    <img
                      src={user.profileImage}
                      alt="Profile"
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <AvatarFallback className="bg-[#3B0060] text-white">
                      {user?.name?.[0]?.toUpperCase() ||
                        user?.email?.[0]?.toUpperCase() || (
                          <User className="w-6 h-6" />
                        )}
                    </AvatarFallback>
                  )}
                </Avatar>
              </button>
            </span>
            {/* Mobile Navigation Sidebar */}
            {isOpen && (
              <div
                className="lg:hidden absolute left-4 right-4 mt-2 rounded-xl shadow-xl z-50"
                style={{ background: "rgba(91, 33, 182, 0.85)", top: "100%" }}
              >
                <nav className="flex flex-col divide-y divide-white/10">
                  {mentorNavItems.map((item, idx) => (
                    <button
                      key={item.path}
                      onClick={() => {
                        setIsOpen(false);
                        navigate(item.path);
                      }}
                      className={`text-left py-3 px-5 text-base font-semibold text-white hover:bg-white/10 transition-colors ${
                        idx === 0 ? "rounded-t-xl" : ""
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      logout();
                    }}
                    className="text-left py-3 px-5 text-base font-semibold text-white hover:bg-white/10 transition-colors rounded-b-xl"
                  >
                    Logout
                  </button>
                </nav>
              </div>
            )}
          </div>
        </div>
        {/* Mobile Navigation can be added here if needed */}
      </div>
    </header>
  );
};

export default MentorHeader;
