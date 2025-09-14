import { useGlobalAlert } from "@/components/ui/GlobalAlertDialog";
import { AlertTriangle } from "lucide-react";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
type PendingMentor = {
  _id: string;
  fullName?: string;
  name?: string;
  jobTitle?: string;
  position?: string;
  company?: string;
  createdAt?: string;
  status: string;
  email?: string;
  linkedin?: string;
  yearsOfExperience?: number;
  experience?: string;
  expertise?: string[] | string;
};

type PendingMentorsResponse = {
  mentors: PendingMentor[];
  totalPages: number;
};

const PendingMentors = () => {
  const { showAlert } = useGlobalAlert();
  const [actionMentor, setActionMentor] = useState<any | null>(null);
  const [actionType, setActionType] = useState<"approve" | "reject" | null>(null);
  const [processing, setProcessing] = useState(false);
  // Pagination state
  const [page, setPage] = useState(1);
  const limit = 12;

  const queryClient = useQueryClient();

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery<PendingMentorsResponse, Error>({
    queryKey: ["pending-mentors", page, limit],
    queryFn: async (): Promise<PendingMentorsResponse> => {
      const res = await fetch(`/api/admin/pending-mentors?page=${page}&limit=${limit}`);
      if (!res.ok) throw new Error("Failed to fetch mentors");
      return res.json();
    },
  });

  const pendingMentors = (data as PendingMentorsResponse | undefined)?.mentors || [];
  const totalPages = (data as PendingMentorsResponse | undefined)?.totalPages || 1;

  const approveMutation = useMutation<unknown, Error, string>({
    mutationFn: async (mentorId: string) => {
      const res = await fetch(`/api/admin/pending-mentors/approve`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mentorId }),
      });
      if (!res.ok) throw new Error("Failed to approve mentor");
      return res.json();
    },
    onSuccess: () => {
      refetch();
    },
    onError: () => {
      showAlert("Failed to update mentor status.");
    },
  });

  const rejectMutation = useMutation<unknown, Error, string>({
    mutationFn: async (mentorId: string) => {
      const res = await fetch(`/api/admin/pending-mentors/reject`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mentorId }),
      });
      if (!res.ok) throw new Error("Failed to reject mentor");
      return res.json();
    },
    onSuccess: () => {
      refetch();
    },
    onError: () => {
      showAlert("Failed to update mentor status.");
    },
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approval pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-s2p-dark-plum">
            Pending Mentors
          </h2>
          <p className="text-gray-600 mt-2">
            Mentor applications awaiting approval
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-s2p-dark-plum">
            {pendingMentors.length}
          </div>
          <div className="text-sm text-gray-600">Pending Applications</div>
        </div>
      </div>
      {/* Applications */}
      <div className="space-y-6">
        {isLoading ? (
          <div className="text-center">
            <LoadingSpinner />
          </div>
        ) : isError ? (
          <div className="text-center text-red-500">{(error as Error)?.message}</div>
        ) : pendingMentors.length === 0 ? (
          <div className="text-center text-gray-500">
            No pending mentor applications found.
          </div>
        ) : (
          pendingMentors
            .slice() // copy array
            .sort(
              (a, b) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime()
            )
            .map((mentor) => (
              <div
                key={mentor._id}
                className="bg-white rounded-2xl p-8 shadow-lg max-w-5xl mx-auto"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center">
                    <div className="w-20 h-20 bg-s2p-dark-plum rounded-full flex items-center justify-center mr-6">
                      <span className="text-3xl text-white">
                        {(mentor.fullName || mentor.name || "?")
                          .charAt(0)
                          .toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-s2p-dark-plum">
                        {mentor.fullName || mentor.name}
                      </h3>
                      <p className="text-s2p-dark-plum font-medium text-lg">
                        {mentor.jobTitle || mentor.position}
                      </p>
                      <p className="text-gray-600">{mentor.company}</p>
                      <p className="text-gray-500 text-sm">
                        Applied on{" "}
                        {mentor.createdAt
                          ? new Date(mentor.createdAt).toLocaleDateString()
                          : "-"}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(
                      mentor.status
                    )}`}
                  >
                    {mentor.status}
                  </span>
                </div>
                <div className="grid md:grid-cols-2 gap-8 mb-6">
                  <div className="space-y-4">
                    <div className="border-l-4 border-s2p-dark-plum pl-4">
                      <h4 className="font-semibold text-s2p-dark-plum">
                        Contact Information
                      </h4>
                      <p className="text-gray-700">{mentor.email}</p>
                      {mentor.linkedin && (
                        <a
                          href={
                            mentor.linkedin.startsWith("http")
                              ? mentor.linkedin
                              : `https://${mentor.linkedin}`
                          }
                          className="text-blue-600 hover:underline text-sm"
                        >
                          {mentor.linkedin}
                        </a>
                      )}
                    </div>
                    <div className="border-l-4 border-s2p-dark-plum pl-4">
                      <h4 className="font-semibold text-s2p-dark-plum">
                        Experience
                      </h4>
                      <p className="text-gray-700">
                        {mentor.yearsOfExperience === 1
                          ? `1 year${
                              mentor.jobTitle ? ` in ${mentor.jobTitle}` : ""
                            }`
                          : mentor.yearsOfExperience
                          ? `${mentor.yearsOfExperience} years${
                              mentor.jobTitle ? ` in ${mentor.jobTitle}` : ""
                            }`
                          : mentor.experience}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="border-l-4 border-s2p-dark-plum pl-4">
                      <h4 className="font-semibold text-s2p-dark-plum">
                        Areas of Expertise
                      </h4>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {(Array.isArray(mentor.expertise)
                          ? mentor.expertise
                          : mentor.expertise
                          ? [mentor.expertise]
                          : []
                        ).map((skill: string, index: number) => (
                          <span
                            key={index}
                            className="bg-s2p-pale text-s2p-dark-plum px-3 py-1 rounded-full text-sm font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                {/* Approve/Reject Buttons */}
                <div className="flex space-x-4 pt-6 border-t">
                  <button
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium"
                    onClick={() => {
                      setActionMentor(mentor);
                      setActionType("approve");
                    }}
                    disabled={processing}
                  >
                    Approve
                  </button>
                  <button
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium"
                    onClick={() => {
                      setActionMentor(mentor);
                      setActionType("reject");
                    }}
                    disabled={processing}
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))
        )}
      </div>
      {/* Pagination Controls (ExploreEvents style with numbered buttons) */}
      <div className="flex justify-center items-center gap-2 mt-8">
        <button
          className="border rounded px-3 py-1 text-sm"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1 || isLoading}
        >
          Prev
        </button>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={`border rounded px-3 py-1 text-sm ${
              page === i + 1
                ? "bg-s2p-primary text-white font-bold"
                : "bg-white"
            }`}
            onClick={() => setPage(i + 1)}
            disabled={page === i + 1 || isLoading}
          >
            {i + 1}
          </button>
        ))}
        <button
          className="border rounded px-3 py-1 text-sm"
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages || isLoading}
        >
          Next
        </button>
      </div>
      {/* Confirmation Popup */}
      {actionMentor && actionType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-2xl p-8 shadow-xl w-full max-w-sm relative">
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
              onClick={() => {
                setActionMentor(null);
                setActionType(null);
              }}
            >
              &times;
            </button>
            <div className="text-center">
              <div className="mb-4 text-3xl">
                <AlertTriangle className="w-8 h-8 text-yellow-500" />
              </div>
              <h3 className="text-xl font-bold mb-2">
                {actionType === "approve"
                  ? "Approve Mentor?"
                  : "Reject Mentor?"}
              </h3>
              <p className="text-gray-600 mb-6">
                {actionType === "approve"
                  ? "This will approve the mentor and grant them access as a user."
                  : "This will reject the mentor application."}
              </p>
              <div className="flex justify-center gap-4">
                <button
                  className={`px-4 py-2 rounded-lg font-medium ${
                    actionType === "approve"
                      ? "bg-green-600 text-white"
                      : "bg-red-500 text-white"
                  }`}
                  disabled={
                    processing || approveMutation.isPending || rejectMutation.isPending
                  }
                  onClick={async () => {
                    setProcessing(true);
                    try {
                      if (actionType === "approve") {
                        await approveMutation.mutateAsync(actionMentor._id);
                      } else {
                        await rejectMutation.mutateAsync(actionMentor._id);
                      }
                      setActionMentor(null);
                      setActionType(null);
                    } catch {
                      // error handled in mutation
                    } finally {
                      setProcessing(false);
                    }
                  }}
                >
                  Yes
                </button>
                <button
                  className="px-4 py-2 rounded-lg font-medium border border-gray-300"
                  onClick={() => {
                    setActionMentor(null);
                    setActionType(null);
                  }}
                  disabled={
                    processing || approveMutation.isPending || rejectMutation.isPending
                  }
                >
                  No
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PendingMentors;
