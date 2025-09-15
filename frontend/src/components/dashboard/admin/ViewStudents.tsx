type RemoveStudentDialogProps = {
  student: Student;
  onClose: () => void;
  onSuccess: () => void;
};

function RemoveStudentDialog(props: RemoveStudentDialogProps) {
  const { student, onClose, onSuccess } = props;
  const { showAlert } = useGlobalAlert();
  const mutation = useMutation({
    mutationFn: async () => {
      const res = await fetch(`/api/admin/students/inactive`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: student.email }),
      });
      if (!res.ok) throw new Error("Failed to set user inactive");
      return res.json();
    },
    onSuccess,
    onError: () => showAlert("Failed to set user inactive."),
  });
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-2xl p-8 shadow-xl w-full max-w-sm relative">
        <button
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
          onClick={onClose}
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
            This will set their status to inactive and they will not be able to
            login anymore.
          </p>
          <div className="flex justify-center gap-4">
            <Button
              className="bg-red-500 hover:bg-red-600 text-white"
              disabled={mutation.isPending}
              onClick={() => mutation.mutate()}
            >
              Yes
            </Button>
            <Button
              variant="outline"
              onClick={onClose}
              disabled={mutation.isPending}
            >
              No
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
import { useGlobalAlert } from "@/components/ui/GlobalAlertDialog";
import { AlertTriangle } from "lucide-react";
import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AdminHeader from "@/components/dashboard/admin/AdminHeader";
import LoadingSpinner from "@/components/shared/LoadingSpinner";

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
  areasOfInterest?: string[];
}

const ViewStudents = () => {
  const { showAlert } = useGlobalAlert();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const limit = 12;
  const [showProfile, setShowProfile] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [showRemove, setShowRemove] = useState(false);
  const [removingStudent, setRemovingStudent] = useState<Student | null>(null);
  const [removing, setRemoving] = useState(false);

  // React Query for students
<<<<<<< HEAD
  type StudentsResponse = {
    students: Student[];
    totalPages: number;
    total: number;
    totalActive: number;
    totalInactive: number;
  };
  const { data, isLoading, isError, error, refetch } = useQuery<
    StudentsResponse,
    Error
  >({
    queryKey: ["admin-students", statusFilter, page, limit, searchTerm],
    queryFn: async () => {
      let url = `/api/admin/students?status=${encodeURIComponent(
        statusFilter.toLowerCase()
      )}&page=${page}&limit=${limit}`;
=======
  type StudentsResponse = { students: Student[]; total: number };
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery<StudentsResponse, Error>({
    queryKey: ["admin-students", statusFilter, page, limit, searchTerm],
    queryFn: async () => {
      let url = `/api/admin/students?page=${page}&limit=${limit}&status=${statusFilter}`;
>>>>>>> a7118fa7733568df2df3a076d321756156955ec5
      if (searchTerm.trim()) {
        url += `&search=${encodeURIComponent(searchTerm.trim())}`;
      }
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch students");
      return res.json();
    },
  });
  const students = data?.students || [];
<<<<<<< HEAD
  const totalPages = data?.totalPages || 1;
  const statusOptions = ["Active", "Inactive", "Graduated"];
  // Only filter out students with status not matching filter (backend already filters by status)
  const filteredStudents = students.filter((student) => {
    const matchesStatus =
      student.status?.toLowerCase() === statusFilter.toLowerCase();
    return matchesStatus;
  });
=======
  const totalStudents = data?.total || 0;
  const totalPages = Math.ceil(totalStudents / limit);

  const statusOptions = ["All", "Active", "Inactive", "Graduated"];

>>>>>>> a7118fa7733568df2df3a076d321756156955ec5
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "inactive":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };
<<<<<<< HEAD
  // Dynamic statistics from backend
  const activeCount = data?.totalActive ?? 0;
  const inactiveCount = data?.totalInactive ?? 0;
  const totalStudents = activeCount + inactiveCount;
  const graduatedCount = students.filter(
    (s) => s.status?.toLowerCase() === "graduated"
  ).length;
=======

  // Dynamic statistics
  const activeCount = students.filter((s) => s.status?.toLowerCase() === "active").length;
  const inactiveCount = students.filter((s) => s.status?.toLowerCase() === "inactive").length;
>>>>>>> a7118fa7733568df2df3a076d321756156955ec5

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
<<<<<<< HEAD
      </div>
      {/* Students Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {isLoading ? (
          <div className="col-span-3 text-center text-gray-500">Loading...</div>
        ) : isError ? (
          <div className="col-span-3 text-center text-red-500">
            {(error as Error).message}
          </div>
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
=======
        {/* Students Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {isLoading ? (
            <div className="col-span-3 text-center">
              <LoadingSpinner />
            </div>
          ) : isError ? (
            <div className="col-span-3 text-center text-red-500">{(error as Error).message}</div>
          ) : students.length === 0 && !isLoading ? (
            <div className="col-span-3 text-center text-gray-500">No students found.</div>
          ) : (
            students.map((student) => (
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
>>>>>>> a7118fa7733568df2df3a076d321756156955ec5
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                        <div>
                    <span className="text-gray-600">Areas of Interest:</span>
                    <div className="font-bold text-s2p-primary">
                      {Array.isArray(student.areasOfInterest) && student.areasOfInterest.length > 0
                        ? student.areasOfInterest.join(", ")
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
        <RemoveStudentDialog
          student={removingStudent}
          onClose={() => setShowRemove(false)}
          onSuccess={() => {
            setShowRemove(false);
            refetch();
          }}
        />
      )}

      {/* Pagination Controls (ExploreEvents style with numbered buttons) */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            Prev
          </Button>
          {Array.from({ length: totalPages }, (_, i) => (
            <Button
              key={i}
              variant={page === i + 1 ? "default" : "outline"}
              size="sm"
              onClick={() => setPage(i + 1)}
              className={page === i + 1 ? "font-bold" : ""}
            >
              {i + 1}
            </Button>
          ))}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
          >
            Next
          </Button>
<<<<<<< HEAD
        ))}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
        >
          Next
        </Button>
      </div>
      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-10">
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
          <div className="text-3xl font-bold text-s2p-primary">
            {totalStudents}
          </div>
          <div className="text-lg font-semibold text-gray-700 mt-2">
            Total Students
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
          <div className="text-3xl font-bold text-green-600">{activeCount}</div>
          <div className="text-lg font-semibold text-gray-700 mt-2">Active</div>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
          <div className="text-3xl font-bold text-yellow-600">
            {inactiveCount}
          </div>
          <div className="text-lg font-semibold text-gray-700 mt-2">
            Inactive
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
          <div className="text-3xl font-bold text-blue-600">
            {graduatedCount}
          </div>
          <div className="text-lg font-semibold text-gray-700 mt-2">
            Graduated
          </div>
        </div>
      </div>
=======
        </div>
      )}
>>>>>>> a7118fa7733568df2df3a076d321756156955ec5
    </div>
  );
};

export default ViewStudents;
