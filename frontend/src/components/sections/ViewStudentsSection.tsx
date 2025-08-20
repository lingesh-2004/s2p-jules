import { User } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ViewStudentsSectionProps {
  students: Array<{
    name: string;
    email: string;
    course: string;
    university: string;
    year: string;
    status: string;
    mentor: string;
    joinDate: string;
  }>;
}

const ViewStudentsSection = ({ students }: ViewStudentsSectionProps) => {
  const courses = [
    "All",
    "Computer Science",
    "Engineering",
    "Business",
    "Design",
    "Data Science",
  ];
  const statuses = ["All", "Active", "Inactive", "Graduated"];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-s2p-dark-plum mb-6">
          View Students
        </h2>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <Input placeholder="Search students..." className="rounded-xl" />
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            {courses.map((course) => (
              <Button
                key={course}
                variant="outline"
                size="sm"
                className="rounded-full border-s2p-primary text-s2p-primary hover:bg-s2p-pale"
              >
                {course}
              </Button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {statuses.map((status) => (
              <Button
                key={status}
                variant="outline"
                size="sm"
                className="rounded-full border-gray-300 text-gray-600 hover:bg-gray-50"
              >
                {status}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Students Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {students.map((student, index) => (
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
                    {student.name}
                  </h3>
                  <p className="text-s2p-primary font-medium text-sm">
                    {student.course}
                  </p>
                  <p className="text-gray-600 text-xs">{student.university}</p>
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  student.status === "Active"
                    ? "bg-green-100 text-green-800"
                    : student.status === "Inactive"
                    ? "bg-red-100 text-red-800"
                    : "bg-blue-100 text-blue-800"
                }`}
              >
                {student.status}
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between">
                <span className="text-gray-600 text-sm">Email:</span>
                <span className="font-medium text-sm">{student.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 text-sm">Year:</span>
                <span className="font-medium text-sm">{student.year}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 text-sm">Mentor:</span>
                <span className="font-medium text-sm">{student.mentor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 text-sm">Joined:</span>
                <span className="font-medium text-sm">{student.joinDate}</span>
              </div>
            </div>

            <div className="flex space-x-2">
              <Button
                size="sm"
                className="flex-1 bg-s2p-primary hover:bg-s2p-medium"
              >
                View Profile
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="flex-1 border-s2p-primary text-s2p-primary"
              >
                Message
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ViewStudentsSection;
