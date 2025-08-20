import { User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUser } from "@/context/UserContext";

interface ViewMentorsSectionProps {
  mentors: Array<{
    name: string;
    title: string;
    company: string;
    expertise: string;
    students: number;
    rating: number;
    status: string;
    joinDate: string;
  }>;
}

const ViewMentorsSection = ({ mentors }: ViewMentorsSectionProps) => {
  const expertiseAreas = [
    "All",
    "Web Development",
    "Mobile Development",
    "Data Science",
    "AI/ML",
    "DevOps",
    "UI/UX",
  ];
  const { user } = useUser();

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-s2p-dark-plum mb-6">
          View Mentors
        </h2>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <Input
              placeholder="Search mentors by name, company, positon or expertise..."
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
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mentors.map((mentor, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-s2p-pale to-white p-6 rounded-2xl shadow-lg hover-lift border border-s2p-lavender/30"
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
                  <p className="text-s2p-primary font-medium text-sm">
                    {mentor.title}
                  </p>
                  <p className="text-gray-600 text-xs">{mentor.company}</p>
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  mentor.status === "Active"
                    ? "bg-green-100 text-green-800"
                    : mentor.status === "Pending"
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {mentor.status}
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between">
                <span className="text-gray-600 text-sm">Expertise:</span>
                <span className="bg-s2p-pale text-s2p-primary px-2 py-1 rounded-full text-xs font-medium">
                  {mentor.expertise}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 text-sm">Students:</span>
                <span className="font-medium text-sm">{mentor.students}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 text-sm">Rating:</span>
                <div className="flex items-center">
                  <span className="text-yellow-500 mr-1 text-sm">⭐</span>
                  <span className="font-medium text-sm">{mentor.rating}</span>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 text-sm">Joined:</span>
                <span className="font-medium text-sm">{mentor.joinDate}</span>
              </div>
            </div>

            <div className="flex space-x-2">
              <Button
                size="sm"
                className="flex-1 bg-s2p-primary hover:bg-s2p-medium text-white"
              >
                View Details
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="flex-1 border-s2p-primary text-s2p-primary hover:bg-s2p-pale"
              >
                Message
              </Button>
            </div>
          </div>
        ))}
      </div>
      {/* More button only if not logged in */}
      {!user && (
        <div className="flex justify-end mt-8">
          <Button
            className="flex items-center gap-3 text-s2p-primary hover:text-s2p-dark-plum font-semibold text-lg px-6 py-3 rounded-full transition-colors group"
            aria-label="See more mentors"
          >
            More
            <svg
              className="w-7 h-7 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Button>
        </div>
      )}
    </div>
  );
};

export default ViewMentorsSection;
