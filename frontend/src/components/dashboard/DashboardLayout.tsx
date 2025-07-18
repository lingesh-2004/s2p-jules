import React from "react";
import { Link, useLocation } from "react-router-dom";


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

const DashboardLayout = ({
  title,
  navItems,
  userType,
  children,
}: DashboardLayoutProps) => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">{children}</div>
      </div>
    </div>
  );
};

export default DashboardLayout;
