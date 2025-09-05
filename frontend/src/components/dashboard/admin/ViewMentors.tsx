import { useGlobalAlert } from "@/components/ui/GlobalAlertDialog";
import { AlertTriangle } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Mentor {
  _id: string;
  fullName?: string;
  name?: string;
  email: string;
  company?: string;
  jobTitle?: string;
  position?: string;
  students?: number;
  events?: number;
  mystudents?: any[];
  myevents?: any[];
  joinDate?: string;
  status?: string;
  createdAt?: string;
  profileImage?: string;
  expertise?: string[];
}

const ViewMentors = () => {
  const { showAlert } = useGlobalAlert();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Active");
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showRemove, setShowRemove] = useState(false);
  const [removingMentor, setRemovingMentor] = useState<Mentor | null>(null);
  const [removing, setRemoving] = useState(false);

  // Pagination state
  const [page, setPage] = useState(1);
  const [limit] = useState(10); // mentors per page
  const [totalPages, setTotalPages] = useState(1);

  const statusOptions = ["Active", "Inactive", "Rejected"];

  useEffect(() => {
    setLoading(true);
    let url = `/api/admin/mentors?status=${encodeURIComponent(
      statusFilter.toLowerCase()
    )}&page=${page}&limit=${limit}`;
    if (searchTerm.trim()) {
      url += `&search=${encodeURIComponent(searchTerm.trim())}`;
    }
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch mentors");
        return res.json();
      })
      .then((data) => {
        if (data && Array.isArray(data.mentors)) {
          setMentors(data.mentors);
          setTotalPages(data.totalPages || 1);
        } else if (Array.isArray(data)) {
          setMentors(data);
          setTotalPages(1);
        } else {
          setMentors([]);
          setTotalPages(1);
        }
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [statusFilter, page, limit, searchTerm]);

  // Remove approval pending mentors from client-side filtering as well (for safety)
  // Only filter by search term, backend already filters by status
  const filteredMentors = mentors.filter((mentor) => {
    // Exclude mentors with status 'pending' or 'approval pending'
    const status = mentor.status?.toLowerCase();
    if (status === "pending" || status === "approval pending") return false;
    const search = searchTerm.toLowerCase();
    const name = (mentor.fullName || mentor.name || "").toLowerCase();
    const company = (mentor.company || "").toLowerCase();
    const jobTitle = (mentor.jobTitle || mentor.position || "").toLowerCase();
    const expertise = Array.isArray(mentor.expertise)
      ? mentor.expertise.join(", ").toLowerCase()
      : ((mentor.expertise as string) || "").toLowerCase();
    return (
      name.includes(search) ||
      company.includes(search) ||
      jobTitle.includes(search) ||
      expertise.includes(search)
    );
  });

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "active":
        return "bg-green-100 text-green-800";
      case "inactive":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Dynamic statistics
  const totalMentors = mentors.length;
  const activeCount = mentors.filter(
    (m) => m.status?.toLowerCase() === "active"
  ).length;
  const inactiveCount = mentors.filter(
    (m) => m.status?.toLowerCase() === "inactive"
  ).length;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-s2p-dark-plum">All Mentors</h2>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl p-6 shadow-lg">
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <Input
            placeholder="Search mentors by name, company, expertise or position..."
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
              className={`rounded-full ${
                statusFilter === status
                  ? "bg-s2p-dark-plum text-white border-s2p-dark-plum"
                  : "border-s2p-dark-plum text-s2p-dark-plum hover:bg-s2p-pale"
              }`}
            >
              {status}
            </Button>
          ))}
        </div>
      </div>

      {/* Mentors Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-3 text-center text-gray-500">Loading...</div>
        ) : error ? (
          <div className="col-span-3 text-center text-red-500">{error}</div>
        ) : filteredMentors.length === 0 ? (
          <div className="col-span-3 text-center text-gray-500">
            No mentors found.
          </div>
        ) : (
          filteredMentors.map((mentor) => (
            <div
              key={mentor._id}
              className="bg-gradient-to-br from-s2p-pale to-white p-6 rounded-2xl shadow-lg hover-lift border border-s2p-lavender/30 text-left"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  {mentor.profileImage ? (
                    <img
                      src={mentor.profileImage}
                      alt={mentor.fullName || mentor.name}
                      className="w-16 h-16 rounded-full object-cover mr-4 border"
                    />
                  ) : (
                    <div className="w-16 h-16 bg-s2p-dark-plum rounded-full flex items-center justify-center mr-4">
                      <span className="text-2xl text-white">
                        {(mentor.fullName || mentor.name || "?")
                          .charAt(0)
                          .toUpperCase()}
                      </span>
                    </div>
                  )}
                  <div>
                    <h3 className="font-bold text-s2p-dark-plum text-lg">
                      {mentor.fullName || mentor.name}
                    </h3>
                    <p className="text-blue-500 font-medium">
                      {mentor.jobTitle || mentor.position}
                    </p>
                    <p className="text-gray-600 text-sm">{mentor.company}</p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                    mentor.status || ""
                  )}`}
                >
                  {mentor.status
                    ? mentor.status.charAt(0).toUpperCase() +
                      mentor.status.slice(1)
                    : "-"}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                <div>
                  <span className="text-gray-600">Students:</span>
                  <div className="font-bold text-purple-600">
                    {Array.isArray(mentor.mystudents)
                      ? mentor.mystudents.length
                      : "-"}
                  </div>
                </div>
                <div>
                  <span className="text-gray-600">Events:</span>
                  <div className="font-bold text-orange-600">
                    {Array.isArray(mentor.myevents)
                      ? mentor.myevents.length
                      : "-"}
                  </div>
                </div>
                <div>
                  <span className="text-gray-600">Joined:</span>
                  <div className="font-bold text-gray-700">
                    {mentor.createdAt
                      ? new Date(mentor.createdAt).toLocaleDateString()
                      : "-"}
                  </div>
                </div>
                <div>
                  <span className="text-gray-600">Expertise:</span>
                  <div className="font-bold text-s2p-primary">
                    {Array.isArray(mentor.expertise)
                      ? mentor.expertise.join(", ")
                      : mentor.expertise || "-"}
                  </div>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button
                  size="sm"
                  className="flex-1 bg-s2p-primary hover:bg-s2p-medium text-white"
                  onClick={() => {
                    window.location.href = `/admin/mentor-profile-view/${encodeURIComponent(
                      mentor.email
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
                    setRemovingMentor(mentor);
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

      {/* Profile Popup */}
      {showProfile && selectedMentor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-2xl p-8 shadow-xl w-full max-w-md relative">
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
              onClick={() => setShowProfile(false)}
            >
              &times;
            </button>
            <div className="flex flex-col items-center">
              {selectedMentor.profileImage ? (
                <img
                  src={selectedMentor.profileImage}
                  alt={selectedMentor.fullName || selectedMentor.name}
                  className="w-24 h-24 rounded-full object-cover border mb-4"
                />
              ) : (
                <div className="w-24 h-24 bg-s2p-dark-plum rounded-full flex items-center justify-center mb-4">
                  <span className="text-4xl text-white">
                    {(selectedMentor.fullName || selectedMentor.name || "?")
                      .charAt(0)
                      .toUpperCase()}
                  </span>
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">
                {selectedMentor.fullName || selectedMentor.name}
              </h3>
              <p className="text-gray-600 mb-1">{selectedMentor.email}</p>
              <p className="text-gray-600 mb-1">{selectedMentor.company}</p>
              <p className="text-gray-600 mb-1">
                {selectedMentor.jobTitle || selectedMentor.position}
              </p>
              <p className="text-gray-600 mb-1">
                Students:{" "}
                {Array.isArray(selectedMentor.mystudents)
                  ? selectedMentor.mystudents.length
                  : "-"}
              </p>
              <p className="text-gray-600 mb-1">
                Events:{" "}
                {Array.isArray(selectedMentor.myevents)
                  ? selectedMentor.myevents.length
                  : "-"}
              </p>
              <p className="text-gray-600 mb-1">
                Joined:{" "}
                {selectedMentor.createdAt
                  ? new Date(selectedMentor.createdAt).toLocaleDateString()
                  : "-"}
              </p>
              {selectedMentor.expertise && (
                <div className="mt-2">
                  <h4 className="font-semibold text-s2p-dark-plum">
                    Expertise
                  </h4>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {(Array.isArray(selectedMentor.expertise)
                      ? selectedMentor.expertise
                      : [selectedMentor.expertise]
                    ).map((skill, idx) => (
                      <span
                        key={idx}
                        className="bg-red-50 text-red-600 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Remove Popup */}
      {showRemove && removingMentor && (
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
                Are you sure you want to delete this mentor?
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
                      await fetch(`/api/admin/mentors/inactive`, {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ email: removingMentor.email }),
                      });
                      setMentors((prev) =>
                        prev.map((m) =>
                          m.email === removingMentor.email
                            ? { ...m, status: "inactive" }
                            : m
                        )
                      );
                      setShowRemove(false);
                    } catch {
                      showAlert("Failed to set mentor inactive.");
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

      {/* Pagination Controls (ExploreEvents style with numbered buttons) */}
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
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
          <div className="text-3xl font-bold text-s2p-primary">{totalMentors}</div>
          <div className="text-lg font-semibold text-gray-700 mt-2">Total Mentors</div>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
          <div className="text-3xl font-bold text-green-600">{activeCount}</div>
          <div className="text-lg font-semibold text-gray-700 mt-2">Active</div>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
          <div className="text-3xl font-bold text-yellow-600">{inactiveCount}</div>
          <div className="text-lg font-semibold text-gray-700 mt-2">Inactive</div>
        </div>
      </div>
    </div>
  );
};

export default ViewMentors;
