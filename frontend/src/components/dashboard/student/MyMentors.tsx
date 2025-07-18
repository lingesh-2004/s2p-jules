import { useEffect, useState } from "react";
import { useUser } from "@/context/UserContext";
import { Button } from "@/components/ui/button";

interface Mentor {
  _id: string;
  fullName: string;
  email: string;
  company: string;
  jobTitle: string;
  expertise: string;
  education?: string;
  yearsOfExperience?: string;
  about?: string;
  status?: string;
  profileImage?: string;
  mentorStatus?: "active" | "pending";
}

const MyMentors = () => {
  const { user } = useUser();
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.email) return;
    setLoading(true);
    fetch(`/api/mymentors/${user.email}`)
      .then((res) => (res.ok ? res.json() : []))
      .then((mentors) => setMentors(Array.isArray(mentors) ? mentors : []))
      .finally(() => setLoading(false));
  }, [user?.email]);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-s2p-dark-plum">My Mentors</h2>
      </div>

      {loading ? (
        <div>Loading mentors...</div>
      ) : mentors.length === 0 ? (
        <div className="text-gray-500">No mentors found.</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mentors.map((mentor) => (
            <div
              key={mentor._id}
              className="bg-gradient-to-br from-s2p-pale to-white p-6 rounded-2xl shadow-lg hover-lift border border-s2p-lavender/30 flex flex-col h-full"
            >
              <div className="flex items-center mb-6 justify-between">
                <div className="flex items-center">
                  {mentor.profileImage ? (
                    <img
                      src={mentor.profileImage}
                      alt={mentor.fullName}
                      className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-s2p-primary"
                    />
                  ) : (
                    <div className="w-16 h-16 bg-s2p-primary rounded-full flex items-center justify-center mr-4">
                      <span className="text-2xl text-white font-bold">
                        {mentor.fullName?.charAt(0).toUpperCase() || "?"}
                      </span>
                    </div>
                  )}
                  <div>
                    <h3 className="font-bold text-s2p-dark-plum text-lg">
                      {mentor.fullName}
                    </h3>
                    <p className="text-s2p-primary text-sm">
                      {mentor.jobTitle}
                    </p>
                    <p className="text-gray-600 text-sm">{mentor.company}</p>
                  </div>
                </div>
                <span
                  className={`ml-2 px-3 py-1 rounded-full text-xs font-medium ${
                    mentor.mentorStatus === "pending"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-green-100 text-green-800"
                  }`}
                >
                  {mentor.mentorStatus === "pending" ? "Pending" : "Active"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                {/* Row 1: Email, Expertise */}
                <div>
                  <span className="block text-gray-600 text-xs">Email</span>
                  <span className="text-s2p-dark-plum font-medium break-all">
                    {mentor.email}
                  </span>
                </div>
                <div>
                  <span className="block text-gray-600 text-xs">Expertise</span>
                  <span className="text-s2p-dark-plum font-medium">
                    {mentor.expertise}
                  </span>
                </div>
                {/* Row 2: Education, Years of Experience */}
                <div>
                  <span className="block text-gray-600 text-xs">Education</span>
                  <span className="text-s2p-dark-plum font-medium">
                    {mentor.education || "-"}
                  </span>
                </div>
                <div>
                  <span className="block text-gray-600 text-xs">
                    Years of Experience
                  </span>
                  <span className="text-s2p-dark-plum font-medium">
                    {mentor.yearsOfExperience || "-"}
                  </span>
                </div>
              </div>

              {/* Row 3: About (spanning both columns) */}
              <div className="mb-6 col-span-2">
                <span className="block text-gray-600 text-xs mb-1">About</span>
                <span className="text-s2p-dark-plum font-medium block whitespace-pre-line">
                  {mentor.about || "-"}
                </span>
              </div>

              <div className="flex-1" />
              <div className="flex space-x-2 mt-auto">
                <Button
                  size="sm"
                  className="flex-1 bg-s2p-primary hover:bg-s2p-medium"
                  disabled={mentor.mentorStatus === "pending"}
                >
                  Message
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 border-s2p-primary text-s2p-primary"
                  disabled={mentor.mentorStatus === "pending"}
                >
                  Schedule
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyMentors;
