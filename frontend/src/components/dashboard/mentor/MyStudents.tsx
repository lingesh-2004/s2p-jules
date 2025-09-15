import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ChatDialog } from "./ChatDialog";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { useUser } from "@/context/UserContext";
import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/shared/LoadingSpinner";

interface Student {
  _id: string;
  fullName: string;
  email: string;
  university: string;
  field: string;
  course: string;
  graduationYear: string;
  profileImage?: string;
  createdAt?: string;
  goals?: string;
  areasOfInterest?: string[];
  status?: string; // Added for filtering active students
  // Add more fields as needed
}

const getProgressColor = (progress: number) => {
  if (progress >= 80) return "bg-green-500";
  if (progress >= 60) return "bg-yellow-500";
  return "bg-red-500";
};

const MyStudents = () => {
  const { user } = useUser();
  const [searchTerm, setSearchTerm] = useState("");
  const [chatOpen, setChatOpen] = useState(false);
  const [activeStudent, setActiveStudent] = useState<Student | null>(null);
  const [chatMessages, setChatMessages] = useState<
    Array<{ sender: "mentor" | "student"; text: string }>
  >([
    { sender: "mentor", text: "Hi there! How can I help you today?" },
    { sender: "student", text: "Hello! I have a question about my project." },
    { sender: "mentor", text: "Sure, ask away!" },
  ]);

  const {
    data: students,
    isLoading,
    isError,
    refetch,
  } = useQuery<Student[]>({
    queryKey: ["mentor-students", user?.email],
    queryFn: async () => {
      if (!user?.email) return [];
      // 1. Get mentor by email to get mystudents (array of student IDs)
      const mentorRes = await fetch(`/api/mentors/by-email/${user.email}`);
      if (!mentorRes.ok) return [];
      const mentor = await mentorRes.json();
      if (!mentor.mystudents || mentor.mystudents.length === 0) {
        return [];
      }
      // 2. Fetch all student data by IDs
      const studentsRes = await fetch(`/api/students/by-ids`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: mentor.mystudents }),
      });
      if (!studentsRes.ok) return [];
      const studentsData = await studentsRes.json();
      return studentsData;
    },
    enabled: !!user?.email,
    refetchOnWindowFocus: false,
  });

  // Filter out inactive students, then filter by search term (name, field, university)
  // Only filter out students with status === 'inactive', show all others
  // Filter out students whose status contains 'inactive' (case-insensitive)
  const filteredStudents = (students || []).filter((student) => {
    // Filter out inactive students (assume active if status missing)
    if (student.status && student.status !== "active") return false;
    const term = searchTerm.toLowerCase();
    return (
      (student.fullName || "").toLowerCase().includes(term) ||
      (student.field || "").toLowerCase().includes(term) ||
      (student.university || "").toLowerCase().includes(term)
    );
  });

  const navigate = useNavigate();

  return (
    <>
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold text-s2p-dark-plum">My Students</h2>
        </div>
        {/* Search Only */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
          <div className="mb-4">
            <Input
              placeholder="Search students by name, field, or university..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="rounded-xl"
            />
          </div>
        </div>
        {/* Students Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {isLoading ? (
            <div className="col-span-3 text-center">
              <LoadingSpinner />
            </div>
          ) : isError ? (
            <div className="text-red-500 col-span-3">Failed to load students.</div>
          ) : filteredStudents.length === 0 ? (
            <div className="text-gray-500 col-span-3">No students yet.</div>
          ) : (
            filteredStudents.map((student) => (
              <div
                key={student._id}
                className="bg-gradient-to-br from-s2p-pale to-white p-6 rounded-2xl shadow-lg hover-lift border border-s2p-lavender/30 flex flex-col h-full"
              >
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 bg-s2p-primary rounded-full flex items-center justify-center mr-4 overflow-hidden">
                    {student.profileImage ? (
                      <img
                        src={student.profileImage}
                        alt="Profile"
                        className="w-16 h-16 object-cover rounded-full"
                      />
                    ) : (
                      <span className="text-2xl text-white font-bold">
                        {student.fullName?.charAt(0) || "?"}
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-s2p-dark-plum text-lg">
                      {student.fullName}
                    </h3>
                    <p className="text-s2p-primary text-sm">{student.field}</p>
                    <p className="text-gray-600 text-sm">
                      {student.university}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                  <div>
                    <span className="text-gray-600">Email:</span>
                    <div className="font-medium">{student.email}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Grad Year:</span>
                    <div className="font-medium">{student.graduationYear}</div>
                  </div>
                  <div className="col-span-2 flex flex-wrap gap-2 items-center">
                    <span className="text-gray-600">Areas of Interest:</span>
                    {Array.isArray(student.areasOfInterest) &&
                    student.areasOfInterest.length > 0 ? (
                      student.areasOfInterest.map(
                        (area: string, idx: number) => (
                          <span
                            key={idx}
                            className="inline-block bg-s2p-lavender/40 text-s2p-dark-plum px-2 py-1 rounded-full text-xs font-medium"
                          >
                            {area}
                          </span>
                        )
                      )
                    ) : (
                      <span className="text-gray-400 text-xs ml-2">None</span>
                    )}
                  </div>
                </div>
                <div className="flex-1" />
                <div className="flex space-x-2 mt-auto">
                  <Button
                    size="sm"
                    className="flex-1 bg-s2p-primary hover:bg-s2p-medium"
                    onClick={() => {
                      setActiveStudent(student);
                      setChatOpen(true);
                    }}
                  >
                    Message
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 border-s2p-primary text-s2p-primary"
                    onClick={() =>
                      navigate(
                        `/mentor/student-profile/${encodeURIComponent(
                          student.email
                        )}`
                      )
                    }
                  >
                    View Profile
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      {/* Chat Dialog */}
      <ChatDialog
        open={chatOpen}
        onClose={() => setChatOpen(false)}
        mentorName={activeStudent?.fullName || "Student"}
        activeStatus={
          activeStudent?.status === "active" ? "Active now" : "Offline"
        }
        messages={chatMessages}
        onSend={(text) =>
          setChatMessages((msgs) => [...msgs, { sender: "mentor", text }])
        }
      />
    </>
  );
};

export default MyStudents;
