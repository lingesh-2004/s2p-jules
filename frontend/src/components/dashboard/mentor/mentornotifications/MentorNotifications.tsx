import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  UserCheck,
  UserX,
  Handshake,
  CalendarCheck,
  Clock,
  Ban,
  RefreshCw,
  PartyPopper,
  Frown,
} from "lucide-react";
import { useUser } from "@/context/UserContext";
import StudentProfileViewOnly from "../../shared/StudentProfileViewOnly";

interface Notification {
  _id: string;
  type: string;
  response: boolean; // now tracks accept/reject
  read: boolean; // tracks if notification has been seen
  from: string;
  to: string;
  payload?: any;
  createdAt: string;
}

interface StudentProfile {
  fullName: string;
  email: string;
  phone: string;
  university: string;
  course: string;
  field: string;
  graduationYear: string;
  goals: string;
  profileImage?: string;
}

const getNotificationBg = (type: string) => {
  switch (type) {
    case "mentor_request":
      return "bg-s2p-pale border-s2p-lavender";
    case "event-request-accepted":
      return "bg-green-50 border-green-200";
    case "event-request-denied":
      return "bg-red-50 border-red-200";
    default:
      return "bg-gray-50 border-gray-200";
  }
};

const MentorNotifications = () => {
  const { user } = useUser();
  const [successMessage, setSuccessMessage] = useState("");
  const [page, setPage] = useState(1);
  const limit = 10; // Set a limit for notifications per page

  // React Query for notifications
  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useQuery<{ notifications: Notification[]; totalPages: number } | undefined>({
    queryKey: ["mentor-notifications", user?.email, page, limit],
    queryFn: async () => {
      if (!user?.email) return { notifications: [], totalPages: 1 };
      const res = await fetch(`/api/notifications/to/${user.email}?page=${page}&limit=${limit}`);
      if (!res.ok) return { notifications: [], totalPages: 1 };
      const data = await res.json();
      // Mark all notifications as read when opening the page
      fetch(`/api/notifications/mark-read/${user.email}`, { method: "PATCH" });
      return data;
    },
    enabled: !!user?.email,
    refetchOnWindowFocus: false,
  });

  const notifications = (data?.notifications || []).filter((n) => !n.response);
  const totalPages = data?.totalPages || 1;


  const handleAccept = async (id: string, studentEmail: string) => {
    // Mark mentor's notification as responded (do not change type)
    await fetch(`/api/notifications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ response: true }),
    });
    await refetch();

    // Create a new notification for the student
    await fetch(`/api/notifications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "mentor-request-accepted",
        from: user?.email,
        to: studentEmail,
        response: false,
        read: false,
        payload: {
          mentorName: user?.name || user?.email,
          studentName: studentEmail,
        },
      }),
    });

    // Add student to mentor's mystudents list
    await fetch(`/api/mentor_students/add-student`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mentorEmail: user?.email, studentEmail }),
    });

    setSuccessMessage("You have a new student!");
    setTimeout(() => setSuccessMessage(""), 3000);
    await refetch();
  };

  const handleRefuse = async (id: string, studentEmail: string) => {
    // Mark mentor's notification as responded (do not change type)
    await fetch(`/api/notifications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ response: true }),
    });
    await refetch();

    // Create a new notification for the student (mentor request refused)
    await fetch(`/api/notifications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "mentor-request-refused",
        from: user?.email,
        to: studentEmail,
        response: false,
        read: false,
        payload: {
          mentorName: user?.name || user?.email,
          studentName: studentEmail,
        },
      }),
    });
    await refetch();
  };

  // Use React Router navigation
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleViewProfile = (studentEmail: string) => {
    window.location.href = `/mentor/student-profile/${encodeURIComponent(
      studentEmail
    )}`;
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-s2p-dark-plum">Notifications</h2>
      </div>
      <div className="space-y-4">
        {isLoading ? (
          <div>Loading notifications...</div>
        ) : isError ? (
          <div className="text-red-500">Failed to load notifications.</div>
        ) : notifications.length === 0 ? (
          <div className="text-gray-500">No notifications.</div>
        ) : (
          notifications.map((notification) => {
            // New notification types: mentor-offer-accepted and mentor-offer-rejected
            if (notification.type === "student_inactive") {
              return (
                <div
                  key={notification._id}
                  className={`p-6 rounded-2xl border transition-all duration-200 hover:shadow-lg !border-2 ${
                    !notification.read
                      ? 'bg-yellow-50 border-yellow-200'
                      : 'bg-white border-yellow-200'
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-2xl">
                      <Ban className="text-yellow-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-yellow-800">Student Inactive</h3>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-500">{new Date(notification.createdAt).toLocaleString()}</span>
                          {!notification.read && (<div className="w-3 h-3 bg-yellow-500 rounded-full"></div>)}
                        </div>
                      </div>
                      <p className="leading-relaxed text-gray-800">
                        Your student <span className="font-bold">{notification.payload?.studentName || notification.payload?.studentEmail || "A student"}</span> is no longer active in the S2P community.
                      </p>
                    </div>
                  </div>
                </div>
              );
            }
            if (notification.type === "mentor-offer-accepted") {
              return (
                <div
                  key={notification._id}
                  className={`p-6 rounded-2xl border transition-all duration-200 hover:shadow-lg !border-2 ${
                    !notification.read
                      ? 'bg-green-50 border-green-200'
                      : 'bg-white border-green-200'
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-2xl">
                      <UserCheck className="text-green-700" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-green-800">Mentorship Offer Accepted</h3>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-500">{new Date(notification.createdAt).toLocaleString()}</span>
                          {!notification.read && (<div className="w-3 h-3 bg-green-500 rounded-full"></div>)}
                        </div>
                      </div>
                      <p className="leading-relaxed text-gray-800">
                        Student <span className="font-bold">{notification.payload?.studentName || notification.to}</span> has accepted your mentorship offer!
                      </p>
                    </div>
                  </div>
                </div>
              );
            }
            if (notification.type === "mentor-offer-rejected") {
              return (
                <div
                  key={notification._id}
                  className={`p-6 rounded-2xl border transition-all duration-200 hover:shadow-lg !border-2 ${
                    !notification.read
                      ? 'bg-red-50 border-red-200'
                      : 'bg-white border-red-200'
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-2xl">
                      <UserX className="text-red-500" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-red-800">Mentorship Offer Rejected</h3>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-500">{new Date(notification.createdAt).toLocaleString()}</span>
                          {!notification.read && (<div className="w-3 h-3 bg-red-500 rounded-full"></div>)}
                        </div>
                      </div>
                      <p className="leading-relaxed text-gray-800">
                        Student <span className="font-bold">{notification.payload?.studentName || notification.to}</span> has rejected your mentorship offer.
                      </p>
                    </div>
                  </div>
                </div>
              );
            }
            if (notification.type === "event-request-accepted") {
              return (
                <div
                  key={notification._id}
                  className={`p-6 rounded-2xl border transition-all duration-200 hover:shadow-lg !border-2 ${
                    !notification.read
                      ? getNotificationBg(notification.type)
                      : 'bg-white ' + getNotificationBg(notification.type).replace(/bg-[^ ]+ ?/, '')
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-2xl">
                      <UserCheck className="text-green-700" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3
                          className={`font-bold ${
                            !notification.read
                              ? "text-green-800"
                              : "text-gray-700"
                          }`}
                        >
                          Event Request Accepted
                        </h3>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-500">
                            {new Date(notification.createdAt).toLocaleString()}
                          </span>
                          {!notification.read && (
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          )}
                        </div>
                      </div>
                      <p
                        className={`leading-relaxed ${
                          !notification.read ? "text-gray-800" : "text-gray-600"
                        }`}
                      >
                        The Admin has accepted your event request for{" "}
                        <span className="font-bold">
                          {notification.payload?.eventName || "your event"}
                        </span>
                        . Your event is now active!
                      </p>
                    </div>
                  </div>
                </div>
              );
            }
            if (notification.type === "event-request-denied") {
              return (
                <div
                  key={notification._id}
                  className={`p-6 rounded-2xl border transition-all duration-200 hover:shadow-lg !border-2 ${
                    !notification.read
                      ? getNotificationBg(notification.type)
                      : 'bg-white ' + getNotificationBg(notification.type).replace(/bg-[^ ]+ ?/, '')
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-2xl">
                      <UserX className="text-red-500" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3
                          className={`font-bold ${
                            !notification.read
                              ? "text-red-800"
                              : "text-gray-700"
                          }`}
                        >
                          Event Request Denied
                        </h3>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-500">
                            {new Date(notification.createdAt).toLocaleString()}
                          </span>
                          {!notification.read && (
                            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          )}
                        </div>
                      </div>
                      <p
                        className={`leading-relaxed ${
                          !notification.read ? "text-gray-800" : "text-gray-600"
                        }`}
                      >
                        The Admin has denied your event request for{" "}
                        <span className="font-bold">
                          {notification.payload?.eventName || "your event"}
                        </span>
                        .
                      </p>
                    </div>
                  </div>
                </div>
              );
            }
            // Default: mentor_request
            return (
              <div
                key={notification._id}
                className={`p-6 rounded-2xl border transition-all duration-200 hover:shadow-lg !border-2 ${
                  !notification.read
                    ? getNotificationBg(notification.type)
                    : 'bg-white ' + getNotificationBg(notification.type).replace(/bg-[^ ]+ ?/, '')
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className="text-2xl">
                    <Handshake className="text-s2p-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3
                        className={`font-bold ${
                          !notification.read
                            ? "text-s2p-dark-plum"
                            : "text-gray-700"
                        }`}
                      >
                        Mentor Request
                      </h3>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500">
                          {new Date(notification.createdAt).toLocaleString()}
                        </span>
                        {!notification.read && (
                          <div className="w-3 h-3 bg-s2p-primary rounded-full"></div>
                        )}
                      </div>
                    </div>
                    <p
                      className={`leading-relaxed ${
                        !notification.read ? "text-gray-800" : "text-gray-600"
                      }`}
                    >
                      Student{" "}
                      <span className="font-bold">{notification.from}</span> has
                      requested you as a mentor.
                    </p>
                    <div className="flex gap-2 mt-4">
                      <button
                        type="button"
                        className="h-9 rounded-md px-3 border border-s2p-dark-plum text-s2p-dark-plum bg-inherit hover:bg-s2p-pale transition-colors"
                        onClick={() => handleViewProfile(notification.from)}
                      >
                        View Profile
                      </button>
                      <button
                        type="button"
                        className="h-9 rounded-md px-3 border border-green-600 text-green-600 bg-inherit hover:bg-green-50 transition-colors flex items-center gap-2"
                        onClick={() =>
                          handleAccept(notification._id, notification.from)
                        }
                      >
                        <UserCheck className="w-4 h-4" /> Accept
                      </button>
                      <button
                        type="button"
                        className="h-9 rounded-md px-3 border border-red-500 text-red-500 bg-inherit hover:bg-red-50 transition-colors flex items-center gap-2"
                        onClick={() =>
                          handleRefuse(notification._id, notification.from)
                        }
                      >
                        <UserX className="w-4 h-4" /> Reject
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
      {/* Pagination Controls (ExploreEvents style with numbered buttons) */}
      <div className="flex justify-center items-center gap-2 mt-8">
        <button
          className="border rounded px-3 py-1 text-sm"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
        >
          Prev
        </button>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={`border rounded px-3 py-1 text-sm ${page === i + 1 ? "bg-s2p-primary text-white font-bold" : "bg-white"}`}
            onClick={() => setPage(i + 1)}
            disabled={page === i + 1}
          >
            {i + 1}
          </button>
        ))}
        <button
          className="border rounded px-3 py-1 text-sm"
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
      {/* Modal removed; profile now opens in a new page via route navigation */}
      {successMessage && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 bg-green-100 border border-green-400 text-green-800 px-6 py-3 rounded-xl shadow-lg z-50 transition-all">
          {successMessage}
        </div>
      )}
    </div>
  );
};

export default MentorNotifications;
