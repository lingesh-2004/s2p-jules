import React, { useState } from "react";
import { useUser } from "@/context/UserContext";
import StudentHeader from "@/components/dashboard/student/StudentHeader";
import MentorHeader from "@/components/dashboard/mentor/MentorHeader";
import { useNavigate } from "react-router-dom";
import LoginDialog from "@/components/auth/LoginDialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [homeDropdown, setHomeDropdown] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const { user } = useUser();
  const navigate = useNavigate();
  const homeSections = [
    { id: "home", label: "Home" },
    { id: "mission", label: "Our Mission" },
    { id: "analytics", label: "Analytics" },
    { id: "institutions", label: "Institutions" },
    { id: "why-join", label: "Why Join" },
    { id: "benefits", label: "Benefits" },
    { id: "testimonials", label: "Testimonials" },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
    }
    setIsOpen(false);
  };

  // Show student/mentor header if logged in
  if (user?.role === "student") return <StudentHeader />;
  if (user?.role === "mentor") return <MentorHeader />;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-[#3B0060] to-[#8B5CF6] text-white backdrop-blur-md border-b border-s2p-primary shadow-lg w-full h-20 lg:h-20 h-14">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Mobile: Hamburger left, login and avatar right, no logo. Desktop: logo center */}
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
              className="h-10 w-10 mr-2 object-contain rounded-full"
              style={{ minWidth: 40 }}
            />
          </div>
          {/* Mobile: login and avatar rightmost */}
          <div className="lg:hidden flex items-center ml-auto space-x-2">
            <span
              className="text-white font-semibold cursor-pointer select-none"
              onClick={() =>
                document
                  .querySelector("[data-login-dialog-trigger]")
                  ?.dispatchEvent(new MouseEvent("click", { bubbles: true }))
              }
            >
              Login
            </span>
            <button
              className="focus:outline-none"
              onClick={() =>
                document
                  .querySelector("[data-login-dialog-trigger]")
                  ?.dispatchEvent(new MouseEvent("click", { bubbles: true }))
              }
            >
              <Avatar>
                <AvatarFallback>👤</AvatarFallback>
              </Avatar>
            </button>
          </div>
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-10">
            {/* Home Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setHomeDropdown((open) => !open);
                  setActiveSection("home");
                  if (window.location.pathname !== "/") navigate("/");
                }}
                className={`text-lg font-semibold transition-colors hover:text-s2p-pale ${
                  activeSection === "home" && window.location.pathname === "/"
                    ? "text-s2p-pale border-b-2 border-s2p-pale pb-1"
                    : "text-white/80"
                }`}
              >
                Home
              </button>
            </div>
            {/* Events */}
            <button
              onClick={() => {
                setHomeDropdown(false);
                setActiveSection("events");
                navigate("/Events");
              }}
              className={`text-lg font-semibold transition-colors hover:text-s2p-pale ${
                activeSection === "events" ||
                window.location.pathname.toLowerCase() === "/events"
                  ? "text-s2p-pale border-b-2 border-s2p-pale pb-1"
                  : "text-white/80"
              }`}
            >
              Events
            </button>
            <button
              onClick={() => {
                setHomeDropdown(false);
                setActiveSection("mentors");
                navigate("/Mentors");
              }}
              className={`text-lg font-semibold transition-colors hover:text-s2p-pale ${
                activeSection === "mentors" ||
                window.location.pathname.toLowerCase() === "/mentors"
                  ? "text-s2p-pale border-b-2 border-s2p-pale pb-1"
                  : "text-white/80"
              }`}
            >
              Mentors
            </button>
            <button
              onClick={() => {
                setHomeDropdown(false);
                setActiveSection("join-us");
                navigate("/JoinUs");
              }}
              className={`text-lg font-semibold transition-colors hover:text-s2p-pale ${
                activeSection === "join-us" ||
                window.location.pathname.toLowerCase() === "/joinus"
                  ? "text-s2p-pale border-b-2 border-s2p-pale pb-1"
                  : "text-white/80"
              }`}
            >
              Join Us
            </button>
            {/* Privacy Policy link removed */}
          </nav>
          {/* Desktop Login Button and Avatar */}
          <div className="hidden lg:flex items-center space-x-4">
            {!user && (
              <>
                <LoginDialog />
                {/* Only one Login button, left side */}
              </>
            )}
            {user && (
              <button className="focus:outline-none">
                <Avatar>
                  <AvatarFallback>👤</AvatarFallback>
                </Avatar>
              </button>
            )}
          </div>
        </div>
        {/* Mobile Navigation Sidebar (no login/avatar) */}
        {isOpen && (
          <div className="lg:hidden py-4 bg-s2p-dark-plum">
            <nav className="flex flex-col space-y-2">
              {/* Home Dropdown for mobile */}
              <div className="relative">
                <button
                  onClick={() => setHomeDropdown((open) => !open)}
                  className={`text-left py-2 px-4 text-sm font-medium transition-colors hover:text-s2p-pale hover:bg-s2p-dark-plum rounded-md ${
                    activeSection === "home"
                      ? "text-s2p-pale bg-s2p-dark-plum"
                      : "text-white"
                  }`}
                >
                  Home
                </button>
                {homeDropdown && (
                  <div className="absolute left-0 mt-2 w-56 bg-s2p-dark-plum text-white rounded-xl shadow-lg z-50">
                    {homeSections.map((section) => (
                      <button
                        key={section.id}
                        onClick={() => {
                          setHomeDropdown(false);
                          if (window.location.pathname !== "/") {
                            window.location.assign("/#" + section.id);
                          } else {
                            scrollToSection(section.id);
                          }
                        }}
                        className="block w-full text-left px-4 py-2 hover:bg-s2p-primary hover:text-white"
                      >
                        {section.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {/* Events for mobile */}
              <button
                onClick={() => {
                  setHomeDropdown(false);
                  navigate("/Events");
                }}
                className={`text-left py-2 px-4 text-sm font-medium transition-colors hover:text-s2p-pale hover:bg-s2p-dark-plum rounded-md ${
                  activeSection === "events"
                    ? "text-s2p-pale bg-s2p-dark-plum"
                    : "text-white"
                }`}
              >
                Events
              </button>
              {/* Mentors for mobile */}
              <button
                onClick={() => {
                  setHomeDropdown(false);
                  navigate("/Mentors");
                }}
                className={`text-left py-2 px-4 text-sm font-medium transition-colors hover:text-s2p-pale hover:bg-s2p-dark-plum rounded-md ${
                  activeSection === "mentors"
                    ? "text-s2p-pale bg-s2p-dark-plum"
                    : "text-white"
                }`}
              >
                Mentors
              </button>
              {/* Join Us for mobile */}
              <button
                onClick={() => {
                  setHomeDropdown(false);
                  navigate("/JoinUs");
                }}
                className={`text-left py-2 px-4 text-sm font-medium transition-colors hover:text-s2p-pale hover:bg-s2p-dark-plum rounded-md ${
                  activeSection === "join-us"
                    ? "text-s2p-pale bg-s2p-dark-plum"
                    : "text-white"
                }`}
              >
                Join Us
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
