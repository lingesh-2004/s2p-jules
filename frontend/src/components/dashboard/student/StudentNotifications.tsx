import { useEffect } from "react";
import { useState } from "react";
import { useQuery } from '@tanstack/react-query';
import {
  Bell,
  UserCheck,
  UserX,
  Handshake,
  CalendarCheck,
  Clock,
  Ban,
  RefreshCw,
} from "lucide-react";
import { useUser } from "@/context/UserContext";
import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/shared/LoadingSpinner";

interface Notification {
  _id: string;
  type: string;
  read: boolean;
  from: string;
  to: string;
  payload?: any;
  createdAt: string;
  response?: string;
}

const getNotificationBg = (type: string) => {
  if (["mentor_request_accepted", "mentor-request-accepted"].includes(type)) {
    return "bg-green-50 border-green-200";
  }
  if (["mentor_request_refused", "mentor-request-refused"].includes(type)) {
    return "bg-red-50 border-red-200";
  }
  if (type === "system") {
    return "bg-orange-50 border-orange-200";
  }
  if (type === "event-date-updated") {
    return "bg-blue-50 border-blue-200";
  }
  if (type === "event-time-updated") {
    return "bg-indigo-50 border-indigo-200";
  }
  if (type === "event-cancelled") {
    return "bg-red-50 border-red-200";
  }
  if (type === "event-reactivated") {
    return "bg-green-50 border-green-200";
  }
  if (type === "mentor_inactive") {
    return "bg-orange-50 border-orange-200";
  }
  if (type === "student_inactive") {
    return "bg-orange-50 border-orange-200";
  }
  return "bg-s2p-pale border-s2p-lavender";
};

const StudentNotifications = () => {
  const { user } = useUser();

  // Pagination state
  const [page, setPage] = useState(1);
  const [limit] = useState(12); // notifications per page
  // totalPages now comes from React Query data

  // Helper to normalize notifications: ensure payload, mentorName, studentName always exist
  const normalizeNotification = (n: Notification): Notification => {
    let payload = n.payload || {};
    if (!payload.mentorName && n.type?.includes("mentor")) {
      payload.mentorName = n.type.includes("request") ? n.from : n.to;
    }
    if (!payload.studentName && n.type?.includes("mentor")) {
      payload.studentName = n.type.includes("request") ? n.to : n.from;
    }
    return { ...n, payload };
  };

  // Accept/Reject button logic for mentor_connect notification
  const handleAcceptMentorOffer = async (notification: Notification) => {
    // 1. Mark the mentor_connect notification as responded (response: true)
    if (notification.type === "mentor_connect") {
      await fetch(`/api/notifications/${notification._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ response: true }),
      });
      await refetch();
    }
    // 2. Send notification to mentor
    await fetch(`/api/notifications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "mentor-offer-accepted",
        from: user?.email,
        to: notification.from,
        response: false,
        read: false,
        payload: {
          studentName: user?.name || user?.email,
          mentorName: notification.payload?.mentorName || notification.from,
        },
      }),
    });
    // 3. Add mentor to student's mymentors
    await fetch(`/api/students/add-mentor`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ studentEmail: user?.email, mentorEmail: notification.from }),
    });
    // 4. Add student to mentor's mystudents
    await fetch(`/api/mentor_students/add-student`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mentorEmail: notification.from, studentEmail: user?.email }),
    });
    await refetch();
  };

  const handleRejectMentorOffer = async (notification: Notification) => {
    // 1. Mark the mentor_connect notification as responded (response: true)
    if (notification.type === "mentor_connect") {
      await fetch(`/api/notifications/${notification._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ response: true }),
      });
      await refetch();
    }
    // 2. Send notification to mentor
    await fetch(`/api/notifications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "mentor-offer-rejected",
        from: user?.email,
        to: notification.from,
        response: false,
        read: false,
        payload: {
          studentName: user?.name || user?.email,
          mentorName: notification.payload?.mentorName || notification.from,
        },
      }),
    });
    await refetch();
  };

  // React Query for notifications
  const {
    data: notificationsData,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["studentNotifications", user?.email, page, limit],
    queryFn: async () => {
      if (!user?.email) return { notifications: [], totalPages: 1 };
      const res = await fetch(`/api/notifications?to=${user.email}&page=${page}&limit=${limit}`);
      if (!res.ok) return { notifications: [], totalPages: 1 };
      return res.json();
    },
    enabled: !!user?.email,
  });

  // Filter out notifications with response true
  const notificationsList = (notificationsData?.notifications || []).filter(n => n.response !== true);

  // Mark all unread notifications as read when notifications are loaded
  useEffect(() => {
    if (notificationsList.length > 0) {
      notificationsList.forEach((notification) => {
        if (!notification.read) {
          fetch(`/api/notifications/${notification._id}/read`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ read: true }),
          });
        }
      });
    }
  }, [notificationsList]);
  const totalPages = notificationsData?.totalPages || 1;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-s2p-dark-plum">Notifications</h2>
      </div>
      <div className="space-y-4">
        {isLoading ? (
          <div className="text-center">
            <LoadingSpinner />
          </div>
        ) : isError ? (
          <div className="text-red-500">Error loading notifications.</div>
        ) : notificationsList.length === 0 ? (
          <div className="text-gray-500">No notifications.</div>
        ) : (
          <>
            {notificationsList.map((notification) => (
              <div
                key={notification._id}
                className={`p-6 rounded-2xl border transition-all duration-200 hover:shadow-lg !border-2 ${
                  !notification.read
                    ? getNotificationBg(notification.type)
                    : 'bg-white ' + getNotificationBg(notification.type).replace(/bg-[^ ]+ ?/, '').replace(/bg-[^ ]+/, '')
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className="text-2xl">
                    {notification.type === "mentor_connect" ? (
                      <Handshake className="text-purple-700" />
                    ) : notification.type === "event-date-updated" ? (
                      <CalendarCheck className="text-blue-500" />
                    ) : notification.type === "event-time-updated" ? (
                      <Clock className="text-indigo-500" />
                    ) : notification.type === "event-cancelled" ? (
                      <Ban className="text-red-500" />
                    ) : notification.type === "event-reactivated" ? (
                      <RefreshCw className="text-green-600" />
                    ) : ["mentor_request_accepted", "mentor-request-accepted"].includes(notification.type) ? (
                      <UserCheck className="text-green-600" />
                    ) : ["mentor_request_refused", "mentor-request-refused"].includes(notification.type) ? (
                      <UserX className="text-red-500" />
                    ) : notification.type === "mentor_inactive" ? (
                      <Ban className="text-gray-500" />
                    ) : (
                      <Bell className="text-s2p-primary" />
                    )}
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
                        {notification.type === "mentor_connect"
                          ? "Mentorship Offer"
                        : notification.type === "event-date-updated"
                          ? "Event Date Updated"
                        : notification.type === "event-time-updated"
                          ? "Event Time Updated"
                        : notification.type === "event-cancelled"
                          ? "Event Cancelled"
                        : notification.type === "event-reactivated"
                          ? "Event Reactivated"
                        : [
                            "mentor_request_accepted",
                            "mentor-request-accepted",
                          ].includes(notification.type)
                          ? "Request Accepted!"
                        : [
                            "mentor_request_refused",
                            "mentor-request-refused",
                          ].includes(notification.type)
                          ? "Request Declined"
                        : notification.type === "mentor_inactive"
                          ? "Mentor Inactive"
                        : "Notification"}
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
                      {["mentor_request_accepted", "mentor-request-accepted"].includes(notification.type) && (
                        <>
                          Hurray!{" "}
                          <span className="font-bold">
                            {notification.payload?.mentorName || notification.from}
                          </span>{" "}
                          has accepted your mentor request!
                        </>
                      )}
                      {["mentor_request_refused", "mentor-request-refused"].includes(notification.type) && (
                        <>
                          Request Declined{" "}
                          <span className="font-bold">
                            {notification.payload?.mentorName || notification.from}
                          </span>{" "}
                          has declined your mentor request, but you can always try others.
                        </>
                      )}
                      {notification.type === "mentor_inactive" && (
                        <>
                          Your mentor <span className="font-bold">{notification.payload?.mentorName || notification.from}</span> is no longer active in the S2P Community.
                        </>
                      )}
                      {notification.type === "mentor_connect" && (
                        <>
                          Congratulations!{" "}
                          <span className="font-bold text-purple-700"> Mentor{" "}
                            {notification.payload?.mentorName}
                          </span>{" "}
                          is impressed by your profile and has offered you their Mentorship!{" "}
                          <div className="flex gap-2 mt-4">
                            <button
                              type="button"
                              className="h-9 rounded-md px-3 border border-green-600 text-green-600 bg-inherit hover:bg-green-50 transition-colors"
                              onClick={() => handleAcceptMentorOffer(notification)}
                            >
                              Accept
                            </button>
                            <button
                              type="button"
                              className="h-9 rounded-md px-3 border border-red-500 text-red-500 bg-inherit hover:bg-red-50 transition-colors"
                              onClick={() => handleRejectMentorOffer(notification)}
                            >
                              Reject
                            </button>
                          </div>
                        </>
                      )}
                      {notification.type === "event-date-updated" && (
                        <>
                          The event date has been updated for{" "}
                          <span className="font-bold">
                            {notification.payload?.eventTitle}
                          </span>
                          . The new date is{" "}
                          <span className="font-bold">
                            {notification.payload?.newDate
                              ? new Date(
                                  notification.payload.newDate
                                ).toLocaleDateString()
                              : ""}
                          </span>
                          .
                        </>
                      )}
                      {notification.type === "event-time-updated" && (
                        <>
                          The event time has been updated for{" "}
                          <span className="font-bold">
                            {notification.payload?.eventTitle}
                          </span>
                          . The new time is{" "}
                          <span className="font-bold">
                            {notification.payload?.newTime}
                          </span>
                          .
                        </>
                      )}
                      {notification.type === "event-cancelled" && (
                        <>
                          We are sorry to inform you that the <span className="font-bold">{notification.payload?.eventTitle}{notification.payload?.eventType ? ` ${notification.payload.eventType}` : ""}</span> you registered for has now been cancelled by the organisor. You will be notified if the event is reactivated.
                        </>
                      )}
                      {notification.type === "event-reactivated" && (
                        <>
                          Good news! The <span className="font-bold">{notification.payload?.eventTitle}{notification.payload?.eventType ? ` ${notification.payload.eventType}` : ""}</span> you registered for has been reactivated and is now scheduled again.
                        </>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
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
    </div>
  );
};

export default StudentNotifications;
