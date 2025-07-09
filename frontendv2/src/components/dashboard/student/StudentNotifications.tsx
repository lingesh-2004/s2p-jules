import { useEffect, useState } from "react";
import { useUser } from "@/context/UserContext";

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

const getNotificationBg = (type: string, read: boolean) => {
  if (!read) {
    switch (type) {
      case "mentor_request_accepted":
        return "bg-green-50 border-green-200";
      case "mentor_request_refused":
        return "bg-red-50 border-red-200";
      case "system":
        return "bg-orange-50 border-orange-200";
      default:
        return "bg-s2p-pale border-s2p-lavender";
    }
  }
  return "bg-white border-gray-200";
};

const StudentNotifications = () => {
  const { user } = useUser();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  // Helper to normalize notifications: ensure payload, mentorName, studentName always exist
  const normalizeNotification = (n: Notification): Notification => {
    let payload = n.payload || {};
    // If mentorName or studentName missing, try to infer from from/to
    if (!payload.mentorName && n.type?.includes("mentor")) {
      payload.mentorName = n.type.includes("request") ? n.from : n.to;
    }
    if (!payload.studentName && n.type?.includes("mentor")) {
      payload.studentName = n.type.includes("request") ? n.to : n.from;
    }
    return { ...n, payload };
  };

  useEffect(() => {
    if (!user?.email) return;
    setLoading(true);
    // Mark all notifications as read for this student
    fetch(`${import.meta.env.VITE_API_URL}/notifications/mark-read/${user.email}`, {
      method: "PATCH"
    })
      .then(() =>
        fetch(`${import.meta.env.VITE_API_URL}/notifications/to/${user.email}`)
      )
      .then((res) => (res && res.ok ? res.json() : []))
      .then((data) => setNotifications(data.map(normalizeNotification)))
      .finally(() => setLoading(false));
  }, [user?.email]);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-s2p-dark-plum">Notifications</h2>
      </div>
      <div className="space-y-4">
        {loading ? (
          <div>Loading notifications...</div>
        ) : notifications.length === 0 ? (
          <div className="text-gray-500">No notifications.</div>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification._id}
              className={`p-6 rounded-2xl border transition-all duration-200 hover:shadow-lg ${getNotificationBg(
                notification.type,
                notification.read
              )}`}
            >
              <div className="flex items-start space-x-4">
                <div className="text-2xl">🔔</div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3
                      className={`font-bold ${
                        !notification.read
                          ? "text-s2p-dark-plum"
                          : "text-gray-700"
                      }`}
                    >
                      {(["mentor_request_accepted", "mentor-request-accepted"]).includes(notification.type)
                        ? "Request Accepted!"
                        : (["mentor_request_refused", "mentor-request-refused"]).includes(notification.type)
                        ? "Request Declined"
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
                    {(["mentor_request_accepted", "mentor-request-accepted"]).includes(notification.type) && (
                      <>
                        Request Accepted! <span className="font-bold">{notification.payload?.mentorName || notification.from}</span> has accepted your mentor request!
                      </>
                    )}
                    {(["mentor_request_refused", "mentor-request-refused"]).includes(notification.type) && (
                      <>
                        Request Declined <span className="font-bold">{notification.payload?.mentorName || notification.from}</span> has declined your mentor request, but you can always try others.
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default StudentNotifications;
