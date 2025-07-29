import { useState } from "react";
import { BasicInfoSection } from "./BasicInfoSection";
import { FocusAreasSection } from "./FocusAreaSection";
import { ExperienceSection } from "./ExperienceSection";
import { EducationSection } from "./EducationSection";
import { HighlightsSection } from "./HighlightsSection";
import { AvailabilitySection } from "./AvailabilitySection";
import { ResourcesSection } from "./ResourcesSection";

interface Section {
  id: string;
  title: string;
  icon: React.ComponentType<any>;
  isOpen: boolean;
}

const MentorProfile = () => {
  const [sections, setSections] = useState<Section[]>([
    { id: "basic", title: "Basic Information", icon: () => null, isOpen: true },
    {
      id: "focus",
      title: "Mentorship Focus Areas",
      icon: () => null,
      isOpen: true,
    },
    {
      id: "experience",
      title: "Professional Experience",
      icon: () => null,
      isOpen: true,
    },
    {
      id: "education",
      title: "Education & Certifications",
      icon: () => null,
      isOpen: true,
    },
    {
      id: "highlights",
      title: "Mentor Highlights",
      icon: () => null,
      isOpen: false,
    },
    {
      id: "availability",
      title: "Availability",
      icon: () => null,
      isOpen: false,
    },
    {
      id: "resources",
      title: "Shared Resources",
      icon: () => null,
      isOpen: false,
    },
  ]);

  const toggleSection = (id: string) => {
    setSections((prev) =>
      prev.map((section) =>
        section.id === id ? { ...section, isOpen: !section.isOpen } : section
      )
    );
  };

  const profileCompleteness = 85;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-pale-lavender to-lavender">
      <div className="max-w-7xl mx-auto p-6">
        {/* Profile Header with Banner */}
        <BasicInfoSection profileCompleteness={profileCompleteness} />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Mentorship Focus Areas */}
            <FocusAreasSection
              sections={sections}
              toggleSection={toggleSection}
            />

            {/* Professional Experience */}
            <ExperienceSection
              sections={sections}
              toggleSection={toggleSection}
            />

            {/* Education & Certifications */}
            <EducationSection
              sections={sections}
              toggleSection={toggleSection}
            />

            {/* Mentor Highlights */}
            <HighlightsSection
              sections={sections}
              toggleSection={toggleSection}
            />

            {/* Availability */}
            <AvailabilitySection
              sections={sections}
              toggleSection={toggleSection}
            />

            {/* Shared Resources */}
            <ResourcesSection
              sections={sections}
              toggleSection={toggleSection}
            />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Contact Card */}
            <div className="bg-background/80 backdrop-blur-sm rounded-lg p-4 border shadow-sm">
              <h3 className="font-semibold mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full text-left p-2 text-sm hover:bg-muted rounded transition-colors">
                  Book a Session
                </button>
                <button className="w-full text-left p-2 text-sm hover:bg-muted rounded transition-colors">
                  Send Message
                </button>
                <button className="w-full text-left p-2 text-sm hover:bg-muted rounded transition-colors">
                  View Calendar
                </button>
              </div>
            </div>

            {/* Stats Card */}
            <div className="bg-background/80 backdrop-blur-sm rounded-lg p-4 border shadow-sm">
              <h3 className="font-semibold mb-3">Mentorship Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">
                    Total Sessions
                  </span>
                  <span className="font-medium">127</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">
                    Success Rate
                  </span>
                  <span className="font-medium">96%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Rating</span>
                  <span className="font-medium">4.9/5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">
                    Response Time
                  </span>
                  <span className="font-medium">&lt; 2 hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorProfile;
