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

  // Only two top-level nav items: Home (with dropdown) and Join Us
  const homeSections = [
    { id: "home", label: "Home" },
    { id: "mission", label: "Our Mission" },
    { id: "analytics", label: "Analytics" },
    { id: "institutions", label: "Institutions" },
    { id: "why-join", label: "Why Join" },
    { id: "benefits", label: "Benefits" },
    { id: "testimonials", label: "Testimonials" },
    { id: "events", label: "Events" },
    { id: "mentors", label: "Mentors" },
  ];
  const navItems = [
    { id: "home", label: "Home", sections: homeSections },
    { id: "events", label: "Events", isPage: true },
    { id: "mentors", label: "Mentors", isPage: true },
    { id: "join-us", label: "Join Us", isPage: true },
  ];

  const [activeSection, setActiveSection] = useState("home");
  const [homeDropdown, setHomeDropdown] = useState(false);

  // Highlight 'Join Us' as active when on /JoinUs
  useEffect(() => {
    const path = window.location.pathname.toLowerCase();
    if (path === "/joinus") {
      setActiveSection("join-us");
    } else if (path === "/events") {
      setActiveSection("events");
    } else if (path === "/mentors") {
      setActiveSection("mentors");
    } else {
      setActiveSection("home");
    }
  }, [window.location.pathname]);

  // Remove scroll-based section highlight for top-level nav
  // (do not update activeSection on scroll for home sections)
  // Comment out or remove the scroll-based setActiveSection logic below
  const [isOpen, setIsOpen] = useState(false);

  // useEffect(() => {
  //   const handleScroll = () => {
  //     const sections = navItems.map((item) => document.getElementById(item.id));
  //     const scrollPosition = window.scrollY + 100;
  //     for (let i = sections.length - 1; i >= 0; i--) {
  //       const section = sections[i];
  //       if (section && section.offsetTop <= scrollPosition) {
  //         setActiveSection(navItems[i].id);
  //         break;
  //       }
  //     }
  //   };
  //   window.addEventListener("scroll", handleScroll);
  //   return () => window.removeEventListener("scroll", handleScroll);
  //   // eslint-disable-next-line
  // }, []);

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
          <div
            className="text-3xl font-extrabold text-white tracking-wide cursor-pointer"
            onClick={() => navigate("/")}
          >
            S2P
          </div>
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-10">
            {/* Home Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setHomeDropdown((open) => !open);
                  if (window.location.pathname !== "/") navigate("/");
                }}
                className={`text-lg font-semibold transition-colors hover:text-s2p-pale ${
                  activeSection === "home"
                    ? "text-s2p-pale border-b-2 border-s2p-pale pb-1"
                    : "text-white/80"
                }`}
              >
                Home
              </button>
              {homeDropdown && (
                <div className="absolute left-0 mt-2 w-56 bg-white text-s2p-dark-plum rounded-xl shadow-lg z-50">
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
                      className="block w-full text-left px-4 py-2 hover:bg-s2p-pale/20"
                    >
                      {section.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {/* Events */}
            <button
              onClick={() => {
                setHomeDropdown(false);
                navigate("/Events");
              }}
              className={`text-lg font-semibold transition-colors hover:text-s2p-pale ${
                activeSection === "events"
                  ? "text-s2p-pale border-b-2 border-s2p-pale pb-1"
                  : "text-white/80"
              }`}
            >
              Events
            </button>
            {/* Mentors */}
            <button
              onClick={() => {
                setHomeDropdown(false);
                navigate("/Mentors");
              }}
              className={`text-lg font-semibold transition-colors hover:text-s2p-pale ${
                activeSection === "mentors"
                  ? "text-s2p-pale border-b-2 border-s2p-pale pb-1"
                  : "text-white/80"
              }`}
            >
              Mentors
            </button>
            {/* Join Us */}
            <button
              onClick={() => {
                setHomeDropdown(false);
                navigate("/JoinUs");
              }}
              className={`text-lg font-semibold transition-colors hover:text-s2p-pale ${
                activeSection === "join-us"
                  ? "text-s2p-pale border-b-2 border-s2p-pale pb-1"
                  : "text-white/80"
              }`}
            >
              Join Us
            </button>
          </nav>
          {/* Desktop Login Button and Avatar */}
          <div className="hidden lg:flex items-center space-x-4">
            <LoginDialog />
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
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100"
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
        </div>
        {/* Mobile Navigation */}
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
              <div className="pt-2 mt-2 flex items-center space-x-4">
                <LoginDialog />
                <button
                  className="focus:outline-none"
                  onClick={() =>
                    document
                      .querySelector("[data-login-dialog-trigger]")
                      ?.dispatchEvent(
                        new MouseEvent("click", { bubbles: true })
                      )
                  }
                >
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
