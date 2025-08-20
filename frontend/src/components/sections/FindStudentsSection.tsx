import { User } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface FindStudentsSectionProps {
  students: Array<{
    name: string;
    email: string;
    course: string;
    university: string;
    year: string;
    skills: string[];
    lookingFor: string;
  }>;
}

const FindStudentsSection = ({ students }: FindStudentsSectionProps) => {
  const courses = [
    "All",
    "Computer Science",
    "Engineering",
    "Business",
    "Design",
    "Data Science",
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-s2p-dark-plum mb-6">
          Find Students
        </h2>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <Input
              placeholder="Search students by name or skills..."
              className="rounded-xl"
            />
          </div>

          <div className="flex flex-wrap gap-2">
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
        </div>
      </div>

      {/* Students Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {students.map((student, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 shadow-lg hover-lift"
          >
            <div className="flex items-center mb-4">
              <div className="w-16 h-16 bg-s2p-primary rounded-full flex items-center justify-center mr-4">
                <User className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-s2p-dark-plum text-lg">
                  {student.name}
                </h3>
                <p className="text-s2p-primary font-medium text-sm">
                  {student.course}
                </p>
                <p className="text-gray-600 text-xs">{student.university}</p>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between">
                <span className="text-gray-600 text-sm">Email:</span>
                <span className="text-gray-800 font-medium text-sm">
                  {student.email}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 text-sm">Year:</span>
                <span className="text-gray-800 font-medium text-sm">
                  {student.year}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 text-sm">Looking for:</span>
                <span className="text-s2p-primary font-medium text-sm">
                  {student.lookingFor}
                </span>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-gray-600 text-sm mb-2">Skills:</p>
              <div className="flex flex-wrap gap-1">
                {student.skills.slice(0, 3).map((skill, index) => (
                  <span
                    key={index}
                    className="bg-s2p-pale text-s2p-primary px-2 py-1 rounded-full text-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex space-x-2">
              <Button
                size="sm"
                className="flex-1 bg-s2p-primary hover:bg-s2p-medium"
              >
                Connect
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="flex-1 border-s2p-primary text-s2p-primary"
              >
                View Profile
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FindStudentsSection;
