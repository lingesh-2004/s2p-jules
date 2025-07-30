import React from "react";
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
  const [isOpen, setIsOpen] = React.useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useUser();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-[#3B0060] to-[#8B5CF6] text-white backdrop-blur-md border-b border-s2p-primary shadow-lg w-full h-20 lg:h-20 h-14">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20 lg:h-20 h-14 w-full">
          {/* Leftmost: S2P Logo */}
          <div
            className="cursor-pointer flex items-center h-20"
            onClick={() => navigate("/")}
          >
            <img
              src="/logo.png"
              alt="S2P Logo"
              className="h-12 w-12 rounded-full object-cover shadow"
              style={{ maxWidth: "48px", maxHeight: "48px" }}
            />
          </div>
          {/* All other content right-aligned */}
          <div className="flex items-center space-x-10">
            <nav className="hidden lg:flex items-center space-x-10">
              {mentorNavItems.map((item) => (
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
              <button
                className="focus:outline-none"
                onClick={() => navigate("/mentor")}
                title="Profile"
              >
                <Avatar>
                  <AvatarFallback className="bg-[#3B0060] text-white">
                    {user?.name?.[0]?.toUpperCase() ||
                      user?.email?.[0]?.toUpperCase() ||
                      "👤"}
                  </AvatarFallback>
                </Avatar>
              </button>
              <button
                className="px-4 py-2 rounded bg-s2p-pale text-s2p-dark-plum font-semibold hover:bg-s2p-light-plum transition-colors"
                onClick={logout}
              >
                Logout
              </button>
            </div>
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-md hover:bg-gray-100"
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
                    {mentorNavItems.map((item) => (
                      <button
                        key={item.path}
                        onClick={() => {
                          setIsOpen(false);
                          navigate(item.path);
                        }}
                        className={`text-lg font-semibold transition-colors text-left hover:text-s2p-pale ${
                          isActive(item.path)
                            ? "text-s2p-pale border-b-2 border-s2p-pale pb-1"
                            : "text-white/80"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </nav>
                  <div className="px-6 pb-8 flex flex-col items-center space-y-4">
                    <button
                      className="focus:outline-none"
                      onClick={() => navigate("/mentor")}
                      title="Profile"
                    >
                      <Avatar>
                        <AvatarFallback className="bg-[#3B0060] text-white">
                          {user?.name?.[0]?.toUpperCase() ||
                            user?.email?.[0]?.toUpperCase() ||
                            "👤"}
                        </AvatarFallback>
                      </Avatar>
                    </button>
                    <button
                      className="px-4 py-2 rounded bg-s2p-pale text-s2p-dark-plum font-semibold hover:bg-s2p-light-plum transition-colors"
                      onClick={logout}
                    >
                      Logout
                    </button>
                  </div>
                </div>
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
