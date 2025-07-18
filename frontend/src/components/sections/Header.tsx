


import React, { useState, useEffect } from "react";
import { useUser } from "@/context/UserContext";
import StudentHeader from "@/components/dashboard/student/StudentHeader";
import MentorHeader from "@/components/dashboard/mentor/MentorHeader";
import { useNavigate } from "react-router-dom";
import LoginDialog from "@/components/auth/LoginDialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const Header = () => {
  const { user } = useUser();
  const navigate = useNavigate();

  // Guest nav items for landing page
  const navItems = [
    { id: "home", label: "Home" },
    { id: "mission", label: "Our Mission" },
    { id: "analytics", label: "Analytics" },
    { id: "institutions", label: "Institutions" },
    { id: "why-join", label: "Why Join" },
    { id: "benefits", label: "Benefits" },
    { id: "testimonials", label: "Testimonials" },
    { id: "events", label: "Events" },
    { id: "mentors", label: "Mentors" },
    { id: "join-us", label: "Join Us" },
  ];

  const [activeSection, setActiveSection] = useState("home");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
    // eslint-disable-next-line
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };


  // If logged in, show the correct header by role
  if (user?.role === "student") return <StudentHeader />;
  if (user?.role === "mentor") return <MentorHeader />;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-[#3B0060] to-[#8B5CF6] text-white backdrop-blur-md border-b border-s2p-primary shadow-lg w-full">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Leftmost: S2P Logo */}
          <div className="text-3xl font-extrabold text-white tracking-wide cursor-pointer" onClick={() => navigate("/")}>S2P</div>
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-10">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  window.location.pathname !== "/"
                    ? window.location.assign("/#" + item.id)
                    : scrollToSection(item.id);
                }}
                className={`text-lg font-semibold transition-colors hover:text-s2p-pale ${
                  activeSection === item.id
                    ? "text-s2p-pale border-b-2 border-s2p-pale pb-1"
                    : "text-white/80"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          {/* Desktop Login Button and Avatar */}
          <div className="hidden lg:flex items-center space-x-4">
            <LoginDialog />
            <button className="focus:outline-none" onClick={() => document.querySelector('[data-login-dialog-trigger]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }))}>
              <Avatar>
                <AvatarFallback>👤</AvatarFallback>
              </Avatar>
            </button>
          </div>
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100"
          >
            <span className="sr-only">Toggle menu</span>
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-menu"><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
          </button>
        </div>
        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    window.location.pathname !== "/"
                      ? window.location.assign("/#" + item.id)
                      : scrollToSection(item.id);
                  }}
                  className={`text-left py-2 px-4 text-sm font-medium transition-colors hover:text-s2p-primary hover:bg-gray-50 rounded-md ${
                    activeSection === item.id
                      ? "text-s2p-primary bg-s2p-pale"
                      : "text-gray-600"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-2 border-t border-gray-200 mt-2 flex items-center space-x-4">
                <LoginDialog />
                <button className="focus:outline-none" onClick={() => document.querySelector('[data-login-dialog-trigger]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }))}>
                  <Avatar>
                    <AvatarFallback>👤</AvatarFallback>
                  </Avatar>
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
