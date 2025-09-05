import { User } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface FindMentorsSectionProps {
  mentors: Array<{
    name: string;
    title: string;
    company: string;
    expertise: string;
    rating: number;
    sessions: number;
    availability: string;
    bio: string;
  }>;
  hideViewProfileButton?: boolean;
}

const FindMentorsSection = ({
  mentors,
  hideViewProfileButton,
}: FindMentorsSectionProps) => {
  const expertiseAreas = [
    "All",
    "Web Development",
    "Mobile Development",
    "Data Science",
    "AI/ML",
    "DevOps",
    "UI/UX",
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-s2p-dark-plum mb-6">
          Find Mentors
        </h2>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <Input
              placeholder="Search mentors by name or expertise..."
              className="rounded-xl"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {expertiseAreas.map((area) => (
              <Button
                key={area}
                variant="outline"
                size="sm"
                className="rounded-full border-s2p-primary text-s2p-primary hover:bg-s2p-pale"
              >
                {area}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Mentors Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {mentors.map((mentor, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 shadow-lg hover-lift"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <div className="w-16 h-16 bg-s2p-primary rounded-full flex items-center justify-center mr-4">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-s2p-dark-plum text-lg">
                    {mentor.name}
                  </h3>
                  <p className="text-s2p-primary font-medium">{mentor.title}</p>
                  <p className="text-gray-600 text-sm">{mentor.company}</p>
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  mentor.availability === "Available"
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {mentor.availability}
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Expertise:</span>
                <span className="bg-s2p-pale text-s2p-primary px-2 py-1 rounded-full text-sm font-medium">
                  {mentor.expertise}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Rating:</span>
                <div className="flex items-center">
                  <span className="text-yellow-500 mr-1">⭐</span>
                  <span className="font-medium">{mentor.rating}</span>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Sessions:</span>
                <span className="font-medium">{mentor.sessions}+</span>
              </div>
            </div>

            <p className="text-gray-700 text-sm mb-6 leading-relaxed">
              {mentor.bio}
            </p>

            <div className="flex space-x-2">
              <Button
                className="flex-1 bg-s2p-primary hover:bg-s2p-medium"
                disabled={mentor.availability === "Busy"}
                onClick={() =>
                  alert(
                    "You must be logged in as a student to request a mentor."
                  )
                }
              >
                Connect
              </Button>
              {!hideViewProfileButton && (
                <Button
                  variant="outline"
                  className="flex-1 border-s2p-primary text-s2p-primary"
                  onClick={() => {
                    console.log("View Profile button clicked");
                    alert(
                      "You must be logged in as a student to view a mentor."
                    );
                  }}
                >
                  View Profile
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FindMentorsSection;
