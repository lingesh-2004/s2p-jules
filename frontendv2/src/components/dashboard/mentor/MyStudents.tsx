import { useEffect, useState } from "react";
import { useUser } from "@/context/UserContext";
import { Button } from "@/components/ui/button";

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
  goals?: string; // Add goals field
  // Add more fields as needed
}

const getProgressColor = (progress: number) => {
  if (progress >= 80) return "bg-green-500";
  if (progress >= 60) return "bg-yellow-500";
  return "bg-red-500";
};

const MyStudents = () => {
  const { user } = useUser();
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyStudents = async () => {
      if (!user?.email) return;
      setLoading(true);
      // 1. Get mentor by email to get mystudents (array of student IDs)
      const mentorRes = await fetch(
        `${import.meta.env.VITE_API_URL}/mentors/by-email/${user.email}`
      );
      if (!mentorRes.ok) return setLoading(false);
      const mentor = await mentorRes.json();
      if (!mentor.mystudents || mentor.mystudents.length === 0) {
        setStudents([]);
        setLoading(false);
        return;
      }
      // 2. Fetch all student data by IDs
      const studentsRes = await fetch(
        `${import.meta.env.VITE_API_URL}/students/by-ids`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ids: mentor.mystudents }),
        }
      );
      if (!studentsRes.ok) return setLoading(false);
      const studentsData = await studentsRes.json();
      setStudents(studentsData);
      setLoading(false);
    };
    fetchMyStudents();
  }, [user?.email]);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-s2p-dark-plum">My Students</h2>
      </div>
      {/* Students Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {loading ? (
            <div>Loading...</div>
        ) : students.length === 0 ? (
          <div className="text-gray-500 col-span-3">No students yet.</div>
          ) : (
          students.map((student) => (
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
                    <p className="text-gray-600 text-sm">{student.university}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                  <div>
                    <span className="text-gray-600">Course:</span>
                    <div className="font-medium">{student.course}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Grad Year:</span>
                    <div className="font-medium">{student.graduationYear}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Email:</span>
                    <div className="font-medium">{student.email}</div>
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-600">Goals:</span>
                    <div className="font-medium break-words">{student.goals}</div>
                  </div>
                </div>
                <div className="flex-1" />
                <div className="flex space-x-2 mt-auto">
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
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-gray-300 text-gray-600"
                  >
                    ⚙️
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
  );
};

export default MyStudents;
