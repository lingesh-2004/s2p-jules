import { User } from "lucide-react";
import { Button } from "@/components/ui/button";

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
  const [showLogin, setShowLogin] = useState(false);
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
          {/* Mobile: No login or avatar in header */}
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
              Contact Us
            </button>
            {/* Privacy Policy link removed */}
          </nav>
          {/* Desktop Login Button (no avatar if not logged in) */}
          <div className="hidden lg:flex items-center space-x-4">
            {!user && (
              <Button
                variant="default"
                className="bg-white text-s2p-dark-plum font-semibold hover:bg-s2p-pale hover:text-s2p-dark-plum focus:outline-none"
                onClick={() => setShowLogin(true)}
              >
                Login
              </Button>
            )}
            {user && (
              <button className="focus:outline-none">
                <Avatar>
                  <AvatarFallback>
                    <User className="w-6 h-6" />
                  </AvatarFallback>
                </Avatar>
              </button>
            )}
          </div>
        </div>
        {/* Mobile Navigation Dropdown (compact, transparent purple, white text) */}
        {isOpen && (
          <div
            className="lg:hidden absolute left-4 right-4 mt-2 rounded-xl shadow-xl z-50"
            style={{ background: "rgba(91, 33, 182, 0.85)" }}
          >
            <nav className="flex flex-col divide-y divide-white/10">
              <button
                onClick={() => {
                  setIsOpen(false);
                  setActiveSection("home");
                  if (window.location.pathname !== "/") {
                    navigate("/");
                  } else {
                    scrollToSection("home");
                  }
                }}
                className="text-left py-3 px-5 text-base font-semibold text-white hover:bg-white/10 transition-colors rounded-t-xl"
              >
                Home
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  setActiveSection("events");
                  navigate("/Events");
                }}
                className="text-left py-3 px-5 text-base font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Events
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  setActiveSection("mentors");
                  navigate("/Mentors");
                }}
                className="text-left py-3 px-5 text-base font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Mentors
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  setActiveSection("join-us");
                  navigate("/JoinUs");
                }}
                className="text-left py-3 px-5 text-base font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Contact Us
              </button>
              {/* Login button only if not logged in */}
              {!user && (
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setShowLogin(true);
                  }}
                  className="text-left py-3 px-5 text-base font-semibold text-white hover:bg-white/10 transition-colors rounded-b-xl"
                >
                  Login
                </button>
              )}
            </nav>
          </div>
        )}
      </div>
      {/* LoginDialog modal, always rendered and controlled by showLogin */}
      <LoginDialog open={showLogin} onOpenChange={setShowLogin} />
    </header>
  );
};

export default Header;
