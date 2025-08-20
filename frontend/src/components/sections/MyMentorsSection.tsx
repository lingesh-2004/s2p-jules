import { User } from "lucide-react";

import { Button } from "@/components/ui/button";

interface MyMentorsSectionProps {
  mentors: Array<{
    name: string;
    title: string;
    company: string;
    expertise: string;
    status: string;
    nextSession: string;
  }>;
}

const MyMentorsSection = ({ mentors }: MyMentorsSectionProps) => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-s2p-dark-plum">My Mentors</h2>
        <Button className="bg-s2p-primary hover:bg-s2p-medium">
          Find New Mentors
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mentors.map((mentor, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 shadow-lg hover-lift"
          >
            <div className="flex items-center mb-4">
              <div className="w-16 h-16 bg-s2p-primary rounded-full flex items-center justify-center mr-4">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-s2p-dark-plum">{mentor.name}</h3>
                <p className="text-s2p-primary text-sm">{mentor.title}</p>
                <p className="text-gray-600 text-sm">{mentor.company}</p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Expertise:</span>
                <span className="text-s2p-dark-plum font-medium">
                  {mentor.expertise}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    mentor.status === "Active"
                      ? "bg-green-100 text-green-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {mentor.status}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Next Session:</span>
                <span className="text-s2p-primary font-medium">
                  {mentor.nextSession}
                </span>
              </div>
            </div>

            <div className="flex space-x-2">
              <Button
                size="sm"
                className="flex-1 bg-s2p-primary hover:bg-s2p-medium"
              >
                Message
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="flex-1 border-s2p-primary text-s2p-primary"
              >
                Schedule
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Mentorship Progress */}
      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <h3 className="text-2xl font-bold text-s2p-dark-plum mb-6">
          Mentorship Progress
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-s2p-primary mb-2">24</div>
            <div className="text-gray-600">Total Sessions</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">18</div>
            <div className="text-gray-600">Completed Sessions</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">6</div>
            <div className="text-gray-600">Upcoming Sessions</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyMentorsSection;
