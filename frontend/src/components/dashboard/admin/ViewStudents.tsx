import { useGlobalAlert } from "@/components/ui/GlobalAlertDialog";
import { AlertTriangle } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AdminHeader from "@/components/dashboard/admin/AdminHeader";

interface Student {
  _id: string;
  fullName: string;
  email: string;
  university: string;
  field: string;
  graduationYear: string;
  mentors?: number;
  events?: number;
  mymentors?: any[];
  registeredevents?: any[];
  joinDate?: string;
  status?: string;
  course?: string;
  phone?: string;
  profileImage?: string;
  createdAt?: string;
}

const ViewStudents = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Active"); // Default status filter
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showRemove, setShowRemove] = useState(false);
  const [removingStudent, setRemovingStudent] = useState<Student | null>(null);
  const [removing, setRemoving] = useState(false);

  const statusOptions = ["Active", "Inactive", "Graduated"];

  useEffect(() => {
    setLoading(true);
    fetch(`/api/admin/students`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch students");
        return res.json();
      })
      .then((data) => {
        setStudents(data);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // Filter by status and search term on the frontend
  const filteredStudents = students.filter((student) => {
    const matchesStatus =
      student.status?.toLowerCase() === statusFilter.toLowerCase();
    const matchesSearch =
      (student.fullName?.toLowerCase() || "").includes(
        searchTerm.toLowerCase()
      ) ||
      (student.university?.toLowerCase() || "").includes(
        searchTerm.toLowerCase()
      ) ||
      (student.field?.toLowerCase() || "").includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "inactive":
        return "bg-yellow-100 text-yellow-800";
      case "graduated":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Dynamic statistics
  const totalStudents = students.length;
  const activeCount = students.filter(
    (s) => s.status?.toLowerCase() === "active"
  ).length;
  const inactiveCount = students.filter(
    (s) => s.status?.toLowerCase() === "inactive"
  ).length;
  const graduatedCount = students.filter(
    (s) => s.status?.toLowerCase() === "graduated"
  ).length;

  // Remove GPA/progress, show joined date, show profile image, popups for profile/remove
  return (
    <div className="space-y-8">
      <AdminHeader />
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-s2p-dark-plum">All Students</h2>
      </div>
      {/* Search and Filters */}
      <div className="bg-white rounded-2xl p-6 shadow-lg">
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <Input
            placeholder="Search students by name, university, or field..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="rounded-xl"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {statusOptions.map((status) => (
            <Button
              key={status}
              variant={statusFilter === status ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter(status)}
              className={`rounded-full border-s2p-dark-plum ${
                statusFilter === status
                  ? "bg-s2p-dark-plum text-white border-s2p-dark-plum"
                  : "text-s2p-dark-plum hover:bg-s2p-dark-plum/10"
              }`}
            >
              {status}
            </Button>
          ))}
        </div>
      </div>
      {/* Students Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-3 text-center text-gray-500">Loading...</div>
        ) : error ? (
          <div className="col-span-3 text-center text-red-500">{error}</div>
        ) : filteredStudents.length === 0 ? (
          <div className="col-span-3 text-center text-gray-500">
            No students found.
          </div>
        ) : (
          filteredStudents.map((student) => (
            <div
              key={student._id}
              className="bg-gradient-to-br from-s2p-pale to-white p-6 rounded-2xl shadow-lg border border-s2p-lavender/30 text-left flex flex-col h-full"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center">
                    {student.profileImage ? (
                      <img
                        src={student.profileImage}
                        alt={student.fullName}
                        className="w-16 h-16 rounded-full object-cover mr-4 border"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-s2p-dark-plum rounded-full flex items-center justify-center mr-4">
                        <span className="text-2xl text-white">
                          {(student.fullName || "?").charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <div>
                      <h3 className="font-bold text-s2p-dark-plum text-lg">
                        {student.fullName}
                      </h3>
                      <p className="text-blue-500 font-medium">
                        {student.field}
                      </p>
                      <p className="text-gray-600 text-sm">
                        {student.university}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                      student.status || ""
                    )}`}
                  >
                    {student.status || "-"}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div>
                    <span className="text-gray-600">Year:</span>
                    <div className="font-bold text-s2p-primary">
                      {student.graduationYear}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600">Mentors:</span>
                    <div className="font-bold text-purple-600">
                      {student.mymentors ? student.mymentors.length : "-"}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600">Events:</span>
                    <div className="font-bold text-orange-600">
                      {student.registeredevents
                        ? student.registeredevents.length
                        : "-"}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600">Joined:</span>
                    <div className="font-bold text-gray-700">
                      {student.createdAt
                        ? new Date(student.createdAt).toLocaleDateString()
                        : "-"}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex space-x-2 mt-auto">
                <Button
                  size="sm"
                  className="flex-1 bg-s2p-primary hover:bg-s2p-medium text-white"
                  onClick={() => {
                    window.location.href = `/admin/student-profile/${encodeURIComponent(
                      student.email
                    )}`;
                  }}
                >
                  View Profile
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="border-red-500 text-red-600 hover:bg-red-50"
                  onClick={() => {
                    setRemovingStudent(student);
                    setShowRemove(true);
                  }}
                >
                  Remove
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
      {/* Remove Popup */}
      {showRemove && removingStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-2xl p-8 shadow-xl w-full max-w-sm relative">
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
              onClick={() => setShowRemove(false)}
            >
              &times;
            </button>
            <div className="text-center">
              <div className="mb-4 text-3xl">
                <AlertTriangle className="w-8 h-8 text-yellow-500" />
              </div>
              <h3 className="text-xl font-bold mb-2">
                Are you sure you want to delete this user?
              </h3>
              <p className="text-gray-600 mb-6">
                This will set their status to inactive and they will not be able
                to login anymore.
              </p>
              <div className="flex justify-center gap-4">
                <Button
                  className="bg-red-500 hover:bg-red-600 text-white"
                  disabled={removing}
                  onClick={async () => {
                    setRemoving(true);
                    try {
                      await fetch(`/api/admin/students/inactive`, {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          email: removingStudent.email,
                        }),
                      });
                      setStudents((prev) =>
                        prev.map((s) =>
                          s.email === removingStudent.email
                            ? { ...s, status: "inactive" }
                            : s
                        )
                      );
                      setShowRemove(false);
                    } catch {
                      const { showAlert } = useGlobalAlert();
                      showAlert("Failed to set user inactive.");
                    } finally {
                      setRemoving(false);
                    }
                  }}
                >
                  Yes
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowRemove(false)}
                  disabled={removing}
                >
                  No
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Summary Stats (dynamic) */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <div className="text-3xl font-bold text-s2p-primary mb-2">
            {totalStudents}
          </div>
          <div className="text-gray-600">Total Students</div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">
            {activeCount}
          </div>
          <div className="text-gray-600">Active</div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <div className="text-3xl font-bold text-yellow-600 mb-2">
            {inactiveCount}
          </div>
          <div className="text-gray-600">Inactive</div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">
            {graduatedCount}
          </div>
          <div className="text-gray-600">Graduated</div>
        </div>
      </div>
    </div>
  );
};

export default ViewStudents;
