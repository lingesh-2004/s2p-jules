import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import LoginDialog from "@/components/auth/LoginDialog";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useUser } from "@/context/UserContext";
import { useNavigate, useLocation } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { user } = useUser();
  const [profileImage, setProfileImage] = useState<string | undefined>(
    undefined
  );
  // Reset profile image on logout
  useEffect(() => {
    if (!user) {
      setProfileImage(undefined);
    }
  }, [user]);
  const navigate = useNavigate();
  const location = useLocation();

  // Fetch profile image based on user role
  useEffect(() => {
    if (!user?.email || !user?.role) return;
    if (user.role === "student") {
      fetch(
        `${import.meta.env.VITE_API_URL}/students/by-email/${encodeURIComponent(
          user.email
        )}`
      )
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => setProfileImage(data?.profileImage))
        .catch(() => setProfileImage(undefined));
    } else if (user.role === "mentor") {
      fetch(
        `${
          import.meta.env.VITE_API_URL
        }/admin/mentors/by-email/${encodeURIComponent(user.email)}`
      )
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => setProfileImage(data?.profileImage))
        .catch(() => setProfileImage(undefined));
    } else {
      setProfileImage(undefined); // admin or other roles: use fallback
    }
  }, [user?.email, user?.role]);

  // Listen for profile image update event (from Profile pages)
  useEffect(() => {
    const handler = () => {
      if (!user?.email || !user?.role) return;
      if (user.role === "student") {
        fetch(
          `${
            import.meta.env.VITE_API_URL
          }/students/by-email/${encodeURIComponent(user.email)}`
        )
          .then((res) => (res.ok ? res.json() : null))
          .then((data) => setProfileImage(data?.profileImage))
          .catch(() => setProfileImage(undefined));
      } else if (user.role === "mentor") {
        fetch(
          `${
            import.meta.env.VITE_API_URL
          }/admin/mentors/by-email/${encodeURIComponent(user.email)}`
        )
          .then((res) => (res.ok ? res.json() : null))
          .then((data) => setProfileImage(data?.profileImage))
          .catch(() => setProfileImage(undefined));
      } else {
        setProfileImage(undefined);
      }
    };
    window.addEventListener("profile-image-updated", handler);
    return () => window.removeEventListener("profile-image-updated", handler);
  }, [user?.email, user?.role]);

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
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const getDashboardPath = () => {
    if (user?.role === "admin") return "/admin";
    if (user?.role === "mentor") return "/mentor";
    if (user?.role === "student") return "/student";
    return "/";
  };

  const isOnDashboard = () => {
    const dash = getDashboardPath();
    return location.pathname.startsWith(dash);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 gradient-purple text-white backdrop-blur-md border-b border-s2p-dark-plum shadow-lg w-full">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <div className="text-3xl font-extrabold text-white tracking-wide">
            S2P
          </div>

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

          {/* Login/User Button and Mobile Menu */}
          <div className="flex items-center space-x-6">
            <div className="hidden lg:block">
              <LoginDialog />
            </div>
            {/* Avatar that opens sidebar or navigates to dashboard */}
            <button
              className="focus:outline-none"
              onClick={() => {
                const dash = getDashboardPath();
                if (!isOnDashboard()) {
                  navigate(dash);
                } else {
                  window.dispatchEvent(new Event("open-dashboard-sidebar"));
                }
              }}
            >
              <Avatar>
                {profileImage ? (
                  <AvatarImage
                    src={profileImage}
                    alt={user?.name || "Profile"}
                  />
                ) : (
                  <AvatarFallback>
                    {user?.name?.[0]?.toUpperCase() ||
                      user?.email?.[0]?.toUpperCase() ||
                      "👤"}
                  </AvatarFallback>
                )}
              </Avatar>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-md hover:bg-gray-100"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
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
              <div className="pt-2 border-t border-gray-200 mt-2">
                <LoginDialog />
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
