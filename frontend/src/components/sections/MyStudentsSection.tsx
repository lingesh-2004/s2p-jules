import { User } from "lucide-react";

import { Button } from "@/components/ui/button";

interface MyStudentsSectionProps {
  students: Array<{
    name: string;
    email: string;
    course: string;
    university: string;
    status: string;
    lastSession: string;
    progress: string;
  }>;
}

const MyStudentsSection = ({ students }: MyStudentsSectionProps) => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-s2p-dark-plum">My Students</h2>
        <Button className="bg-s2p-primary hover:bg-s2p-medium">
          Find New Students
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {students.map((student, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 shadow-lg hover-lift"
          >
            <div className="flex items-center mb-4">
              <div className="w-16 h-16 bg-s2p-primary rounded-full flex items-center justify-center mr-4">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-s2p-dark-plum">{student.name}</h3>
                <p className="text-s2p-primary text-sm">{student.course}</p>
                <p className="text-gray-600 text-sm">{student.university}</p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Email:</span>
                <span className="text-s2p-dark-plum font-medium text-sm">
                  {student.email}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    student.status === "Active"
                      ? "bg-green-100 text-green-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {student.status}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Last Session:</span>
                <span className="text-s2p-primary font-medium text-sm">
                  {student.lastSession}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Progress:</span>
                <span className="text-s2p-primary font-medium">
                  {student.progress}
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
    </div>
  );
};

export default MyStudentsSection;
