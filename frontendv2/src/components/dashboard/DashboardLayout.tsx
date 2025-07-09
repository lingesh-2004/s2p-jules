import React, { useState, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface NavItem {
  title: string;
  path: string;
  component: React.ComponentType;
}

interface DashboardLayoutProps {
  title: string;
  navItems: NavItem[];
  userType: "student" | "mentor" | "admin";
  children: React.ReactNode;
}

const DashboardLayout = ({ title, navItems, userType, children }: DashboardLayoutProps) => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Allow external trigger (e.g., from header/avatar)
  React.useEffect(() => {
    // Listen for custom event to open sidebar
    const openSidebar = () => setSidebarOpen(true);
    window.addEventListener("open-dashboard-sidebar", openSidebar);
    return () => window.removeEventListener("open-dashboard-sidebar", openSidebar);
  }, []);

  const getIconForPath = (path: string) => {
    if (path.includes('profile')) return '👤';
    if (path.includes('mentors') || path.includes('students')) return '🤝';
    if (path.includes('find')) return '🔍';
    if (path.includes('events')) return '📅';
    if (path.includes('create')) return '➕';
    if (path.includes('notifications')) return '🔔';
    if (path.includes('community')) return '💬';
    if (path.includes('add')) return '✨';
    if (path.includes('pending')) return '⏳';
    if (path.includes('partners')) return '🤝';
    if (path.includes('requests')) return '📋';
    return '📄';
  };

  // Overlay click handler
  const handleOverlayClick = useCallback(() => setSidebarOpen(false), []);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </div>
      
      {/* Sidebar and Overlay */}
      {sidebarOpen && (
        <div>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black bg-opacity-30 z-40"
            onClick={handleOverlayClick}
            aria-label="Close sidebar"
          />
          {/* Sidebar */}
          <div className="fixed top-0 right-0 h-full w-64 bg-white shadow-2xl z-50 animate-slide-in">
            <div className="bg-s2p-primary p-6">
              <h1 className="text-xl font-bold text-white mb-2">{title}</h1>
              <div className="text-white/80 text-sm">
                Welcome back! 👋
              </div>
            </div>
            
            <nav className="p-4 space-y-2">
              {navItems.map((item, index) => {
                const isActive = location.pathname === item.path || 
                  (location.pathname.includes(item.path.split('/')[2]) && item.path !== `/${userType}/`);
                
                return (
                  <Link
                    key={index}
                    to={item.path}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                      isActive
                        ? 'bg-s2p-primary text-white shadow-lg'
                        : 'text-gray-700 hover:bg-s2p-pale hover:text-s2p-primary'
                    }`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <span className="text-lg">{getIconForPath(item.path)}</span>
                    <span className="font-medium">{item.title}</span>
                  </Link>
                );
              })}
              
              <div className="pt-4 border-t border-gray-200">
                <Link
                  to="/"
                  className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-xl transition-all duration-200"
                  onClick={() => setSidebarOpen(false)}
                >
                  <span className="text-lg">🏠</span>
                  <span className="font-medium">Back to Home</span>
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;
