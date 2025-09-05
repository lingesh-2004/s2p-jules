import { useGlobalAlert } from "@/components/ui/GlobalAlertDialog";
import { useState, useEffect } from "react";
import { useQuery } from '@tanstack/react-query';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUser } from "@/context/UserContext";
import { useNavigate } from "react-router-dom";

const FindMentors = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [mentors, setMentors] = useState<any[]>([]); // for local updates only
  // Track mentor status by email: { [email]: 'pending' | 'active' }
  const navigate = useNavigate();
  const [mentorStatuses, setMentorStatuses] = useState<
    Record<string, "pending" | "active">
  >({});
  const { user } = useUser();
  const { showAlert } = useGlobalAlert();

  // Pagination state
  const [page, setPage] = useState(1);
  const [limit] = useState(6); // mentors per page
  // totalPages will come from query data

  // React Query for mentors
  const {
    data: mentorsData,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["mentors", page, limit],
    queryFn: async () => {
      const res = await fetch(`/api/student/mentors?page=${page}&limit=${limit}`);
      if (!res.ok) return { mentors: [], totalPages: 1 };
      return res.json();
    }
  });

  // Use mentors from query, fallback to local for instant updates
  const typedMentorsData = mentorsData as { mentors: any[]; totalPages: number } | undefined;
  const mentorsList = mentors.length > 0 ? mentors : (typedMentorsData?.mentors || []);
  const totalPages = typedMentorsData?.totalPages || 1;

  // Only hide mentors with 'active' status, show 'pending' and new mentors
  const filteredMentors = mentorsList
    // Exclude inactive mentors
    .filter(
      (mentor) => !mentor.status || mentor.status.toLowerCase() !== "inactive"
    )
    // Only hide mentors with 'active' status, show 'pending' and new mentors
    .filter((mentor) => mentorStatuses[mentor.email] !== "active")
    .filter((mentor) => {
      const term = searchTerm.toLowerCase();
      return (
        (mentor.fullName?.toLowerCase() || "").includes(term) ||
        (Array.isArray(mentor.expertise)
          ? mentor.expertise.join(", ").toLowerCase()
          : mentor.expertise?.toLowerCase() || ""
        ).includes(term) ||
        (mentor.company?.toLowerCase() || "").includes(term)
      );
    });
  useEffect(() => {
    if (!user?.email) return;
    fetch(`/api/mymentors/${user.email}`)
      .then((res) => (res.ok ? res.json() : []))
      .then((mentors) => {
        if (Array.isArray(mentors)) {
          const statusMap: Record<string, "pending" | "active"> = {};
          mentors.forEach((m) => {
            if (m.mentorStatus === "pending" || m.mentorStatus === "active") {
              statusMap[m.email] = m.mentorStatus;
            }
          });
          setMentorStatuses(statusMap);
        }
      });
  }, [user?.email]);

  const handleRequestMentor = async (mentor: any) => {
    if (!user) {
      showAlert("You must be logged in as a student to request a mentor.");
      return;
    }
    await fetch(`/api/notifications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "mentor_request",
        from: user.email,
        to: mentor.email,
        payload: {
          studentName: user.name,
          mentorName: mentor.fullName,
        },
      }),
    });
    setMentorStatuses((prev) => ({ ...prev, [mentor.email]: "pending" }));
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-s2p-dark-plum mb-6">
          Find Mentors
        </h2>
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
      </div>
      {/* Mentors Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {isLoading ? (
          <div className="col-span-3 text-center text-gray-500">Loading...</div>
        ) : isError ? (
          <div className="col-span-3 text-center text-red-500">Error loading mentors.</div>
        ) : filteredMentors.length === 0 ? (
          <div className="col-span-3 text-center text-gray-500">
            No mentors found.
          </div>
        ) : (
          filteredMentors.map((mentor, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-s2p-pale to-white p-6 rounded-2xl shadow-lg hover-lift border border-s2p-lavender/30 flex flex-col h-full"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-16 h-16 bg-s2p-dark-plum rounded-full flex items-center justify-center mr-4 overflow-hidden">
                    {mentor.profileImage ? (
                      <img
                        src={mentor.profileImage}
                        alt={mentor.fullName}
                        className="w-16 h-16 object-cover rounded-full"
                      />
                    ) : (
                      <span className="text-2xl text-white">
                        {(mentor.fullName || "?").charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-s2p-dark-plum text-lg">
                      {mentor.fullName}
                    </h3>
                    <p className="text-s2p-primary font-medium">
                      {Array.isArray(mentor.expertise)
                        ? mentor.expertise.join(", ")
                        : mentor.expertise}
                    </p>
                    <p className="text-gray-600 text-sm">{mentor.company}</p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800`}
                >
                  Available
                </span>
              </div>
              <div className="space-y-3 mb-6 text-sm flex-1">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-gray-600">Email:</span>
                    <div className="font-medium break-all">{mentor.email}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Company:</span>
                    <div className="font-medium">{mentor.company}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Job Title:</span>
                    <div className="font-medium">{mentor.jobTitle}</div>
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-600">Bio:</span>
                    <div className="font-medium text-s2p-dark-plum">
                      {mentor.about}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex space-x-3 mt-auto">
                {mentorStatuses[mentor.email] === "pending" ? (
                  <Button
                    className="flex-1 bg-s2p-primary text-white cursor-not-allowed"
                    disabled
                  >
                    Requested
                  </Button>
                ) : (
                  <Button
                    className="flex-1 bg-s2p-primary hover:bg-s2p-medium text-white"
                    onClick={() => handleRequestMentor(mentor)}
                  >
                    Request Mentor
                  </Button>
                )}
                <Button
                  className="flex-1 border-s2p-primary text-s2p-primary"
                  variant="outline"
                  onClick={() =>
                    navigate(
                      `/mentor-profile-view/${encodeURIComponent(mentor.email)}`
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
      {/* Pagination Controls */}
      <div className="flex justify-center items-center gap-2 mt-8">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
        >
          Prev
        </Button>
        <span className="px-3 text-sm text-gray-600">
          Page {page} of {totalPages}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
        >
          Next
        </Button>
      </div>
    </div>
  );
};

export default FindMentors;
