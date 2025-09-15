import { useState } from "react";
import { useQuery } from '@tanstack/react-query';
import ChatDialog from "./ChatDialog";
import { Input } from "@/components/ui/input";
import { useUser } from "@/context/UserContext";
import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/shared/LoadingSpinner";

interface Education {
  degree?: string;
  institution?: string;
  year?: string;
}

interface Mentor {
  _id: string;
  fullName: string;
  email: string;
  company: string;
  jobTitle: string;
  expertise: string | string[];
  education?: string | Education | Education[];
  yearsOfExperience?: string;
  about?: string;
  status?: string;
  profileImage?: string;
  mentorStatus?: "active" | "pending";
}

const MyMentors = () => {
  const { user } = useUser();
  const [mentors, setMentors] = useState<Mentor[]>([]); // for local updates only
  const [searchTerm, setSearchTerm] = useState("");
  const [chatOpen, setChatOpen] = useState(false);
  const [activeMentor, setActiveMentor] = useState<Mentor | null>(null);
  const [messages, setMessages] = useState<
    Array<{ sender: "mentor" | "student"; text: string; timestamp: string }>
  >([
    {
      sender: "mentor",
      text: "Hi! How can I help you today?",
      timestamp: "09:00",
    },
    {
      sender: "student",
      text: "Hello! I have a question about my project.",
      timestamp: "09:01",
    },
  ]);

  // React Query for mentors
  const {
    data: mentorsData,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["myMentors", user?.email],
    queryFn: async () => {
      if (!user?.email) return [];
      const res = await fetch(`/api/mymentors/${user.email}`);
      if (!res.ok) return [];
      const data = await res.json();
      return Array.isArray(data) ? data : [];
    },
    enabled: !!user?.email,
  });

  const mentorsList = mentors.length > 0 ? mentors : (mentorsData || []);

  // Filter mentors by search term (name, expertise, company)
  const filteredMentors = mentorsList
    .filter((mentor) => mentor.mentorStatus !== "pending")
    .filter((mentor) => mentor.status !== "inactive")
    .filter((mentor) => {
      const term = searchTerm.toLowerCase();
      return (
        (mentor.fullName || "").toLowerCase().includes(term) ||
        (Array.isArray(mentor.expertise)
          ? mentor.expertise.join(", ").toLowerCase()
          : mentor.expertise?.toLowerCase() || ""
        ).includes(term) ||
        (mentor.company || "").toLowerCase().includes(term)
      );
    });

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-s2p-dark-plum">My Mentors</h2>
      </div>
      {/* Search Only */}
      <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
        <div className="mb-4">
          <Input
            placeholder="Search mentors by name, expertise or company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="rounded-xl"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="text-center">
          <LoadingSpinner />
        </div>
      ) : isError ? (
        <div className="text-red-500">Error loading mentors.</div>
      ) : filteredMentors.length === 0 ? (
        <div className="text-gray-500">No mentors found.</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMentors.map((mentor) => (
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
                    {Array.isArray(mentor.expertise)
                      ? mentor.expertise.join(", ")
                      : mentor.expertise || "-"}
                  </span>
                </div>
                {/* Row 2: Education, Years of Experience */}
                <div>
                  <span className="block text-gray-600 text-xs">Education</span>
                  <span className="text-s2p-dark-plum font-medium">
                    {typeof mentor.education === "string"
                      ? mentor.education
                      : Array.isArray(mentor.education)
                      ? mentor.education
                          .map((edu) =>
                            edu && typeof edu === "object" && "degree" in edu
                              ? edu.degree
                              : "-"
                          )
                          .join(", ")
                      : mentor.education &&
                        typeof mentor.education === "object" &&
                        "degree" in mentor.education
                      ? mentor.education.degree
                      : "-"}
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
              <div className="flex mt-auto">
                <Button
                  size="sm"
                  className="flex-1 bg-s2p-primary hover:bg-s2p-medium"
                  disabled={mentor.mentorStatus === "pending"}
                  onClick={() => {
                    setActiveMentor(mentor);
                    setChatOpen(true);
                  }}
                >
                  Message
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
      {chatOpen && activeMentor && (
        <ChatDialog
          open={chatOpen}
          onClose={() => setChatOpen(false)}
          mentor={{
            fullName: activeMentor.fullName,
            profileImage: activeMentor.profileImage,
            status:
              activeMentor.mentorStatus === "active" ? "active" : "offline",
          }}
          messages={messages}
          onSend={(text) => {
            setMessages((prev) => [
              ...prev,
              {
                sender: "student",
                text,
                timestamp: new Date().toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
              },
            ]);
          }}
        />
      )}
    </div>
  );
};

export default MyMentors;
