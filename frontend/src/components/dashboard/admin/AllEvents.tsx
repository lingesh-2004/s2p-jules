import { useGlobalAlert } from "@/components/ui/GlobalAlertDialog";
import { useContext, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AddEvent from "./AddEvent";
import EditEventModal from "./EditEventModal";
import { UserContext } from "@/context/UserContext";
import LoadingSpinner from "@/components/shared/LoadingSpinner";

const AllEvents = () => {
  const { showAlert } = useGlobalAlert();
  const { user } = useContext(UserContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Pagination state (must be before React Query hook)
  const [page, setPage] = useState(1);
  const [limit] = useState(12); // events per page

  // React Query for events
  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useQuery<{ events: any[]; total: number } | undefined>({
    queryKey: ["admin-events", page, limit, searchTerm, statusFilter],
    queryFn: async () => {
      const res = await fetch(`/api/admin/events?page=${page}&limit=${limit}&search=${searchTerm}&status=${statusFilter}`);
      if (!res.ok) return { events: [], total: 0 };
      return res.json();
    },
    refetchOnWindowFocus: false,
  });

  const events = data?.events || [];
  const totalEvents = data?.total || 0;
  const totalPages = Math.ceil(totalEvents / limit);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const statusOptions = ["All", "active", "completed", "cancelled"];

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "completed":
        return "bg-gray-100 text-gray-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleEditClick = (event) => {
    setSelectedEvent(event);
    setEditModalOpen(true);
  };

  const handleEditSave = async (updatedEvent) => {
    try {
      // Only send fields the backend expects
      const payload = {
        eventType: updatedEvent.eventType,
        eventTitle: updatedEvent.eventTitle,
        hostMentor: updatedEvent.hostMentor,
        startDate: updatedEvent.startDate
          ? updatedEvent.startDate.slice(0, 10)
          : "",
        startTime: updatedEvent.startTime,
        duration: Number(updatedEvent.duration),
        maxParticipants: Number(updatedEvent.maxParticipants),
        description: updatedEvent.description,
        targetAudience: updatedEvent.targetAudience,
        requirements: updatedEvent.requirements,
        eventLink: updatedEvent.eventLink,
        featured: !!updatedEvent.featured,
        certificate: !!updatedEvent.certificate,
        status: updatedEvent.status,
        registrations: updatedEvent.registrations,
        _id: updatedEvent._id,
        updatedBy: user?.email || "admin@s2p.com",
      };
      const res = await fetch(`/api/admin/events/${updatedEvent._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to update event");
      await refetch();
      setEditModalOpen(false);
      setSelectedEvent(null);
    } catch (err) {
      showAlert(err.message || "Error updating event");
    }
  };

  const handleDelete = async (event) => {
    try {
      const res = await fetch(`/api/admin/events/${event._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "cancelled" }),
      });
      if (!res.ok) throw new Error("Failed to cancel event");
      await refetch();
    } catch (err) {
      showAlert(err.message || "Error cancelling event");
    }
  };

  const handleActivate = async (event) => {
    try {
      const res = await fetch(`/api/admin/events/${event._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "active" }),
      });
      if (!res.ok) throw new Error("Failed to activate event");
      await refetch();
    } catch (err) {
      showAlert(err.message || "Error activating event");
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-4xl font-bold text-s2p-dark-plum">All Events</h2>
        <div className="flex gap-4">
        </div>
      </div>
      {/* Search and Filters */}
      <div className="bg-white rounded-2xl p-6 shadow-lg">
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <Input
            placeholder="Search events by title or mentor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="rounded-xl text-lg py-3"
          />
        </div>
        <div className="flex flex-wrap gap-2 mb-6">
          {statusOptions.map((status) => (
            <Button
              key={status}
              variant={statusFilter === status ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter(status)}
              className={`rounded-full text-base px-5 py-2 font-semibold ${
                statusFilter === status
                  ? "bg-s2p-primary text-white"
                  : "border-s2p-primary text-s2p-primary hover:bg-s2p-pale"
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </Button>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full table-fixed divide-y divide-gray-200 text-sm">
            <thead>
              <tr>
                <th className="px-6 py-4 text-left text-base font-semibold text-gray-600">
                  Title
                </th>
                <th className="px-6 py-4 text-left text-base font-semibold text-gray-600">
                  Mentor
                </th>
                <th className="px-6 py-4 text-left text-base font-semibold text-gray-600">
                  Date
                </th>
                <th className="px-6 py-4 text-left text-base font-semibold text-gray-600">
                  Time
                </th>
                <th className="px-6 py-4 text-left text-base font-semibold text-gray-600">
                  Duration
                </th>
                <th className="px-6 py-4 text-left text-base font-semibold text-gray-600">
                  Reg
                </th>
                <th className="px-6 py-4 text-left text-base font-semibold text-gray-600">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-base font-semibold text-gray-600">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {isLoading ? (
                <tr>
                  <td colSpan={8} className="text-center py-8">
                    <LoadingSpinner />
                  </td>
                </tr>
              ) : isError ? (
                <tr><td colSpan={8} className="text-center py-8 text-red-500">Failed to load events.</td></tr>
              ) : events.length === 0 && !isLoading ? (
                <tr><td colSpan={8} className="text-center py-8 text-gray-500">No events found.</td></tr>
              ) : (
                events.map((event) => (
                <tr key={event._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-bold text-s2p-dark-plum text-lg">
                        {event.eventTitle}
                      </div>
                      <div className="text-base text-gray-500">
                        {event.eventType}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-700 text-lg">
                    {event.hostMentor}
                  </td>
                  <td className="px-6 py-4 text-gray-700 text-lg">
                    {event.startDate
                      ? new Date(event.startDate).toLocaleDateString()
                      : "-"}
                  </td>
                  <td className="px-6 py-4 text-gray-700 text-lg">
                    {event.startTime}
                  </td>
                  <td className="px-6 py-4 text-gray-700 text-lg">
                    {(() => {
                      if (!event.duration) return "-";
                      const d = event.duration;
                      const parts = [];
                      if (d.months && d.months !== "0" && d.months !== "") parts.push(`${d.months} mo`);
                      if (d.weeks && d.weeks !== "0" && d.weeks !== "") parts.push(`${d.weeks} wk`);
                      if (d.hours && d.hours !== "0" && d.hours !== "") parts.push(`${d.hours} hr`);
                      if (d.minutes && d.minutes !== "0" && d.minutes !== "") parts.push(`${d.minutes} min`);
                      return parts.length ? parts.join(" ") : "-";
                    })()}
                  </td>
                  <td className="px-6 py-4 text-lg">
                    <div className="text-base">
                      <div className="font-medium">
                        {event.registrations}/{event.maxParticipants}
                      </div>
                      <div className="text-gray-500">
                        {event.maxParticipants
                          ? Math.round(
                              (event.registrations / event.maxParticipants) *
                                100
                            )
                          : 0}
                        % full
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-base font-semibold ${getStatusColor(
                        event.status
                      )}`}
                    >
                      {event.status.charAt(0).toUpperCase() +
                        event.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-blue-300 text-red-600 text-base font-semibold px-4 py-2"
                        onClick={() => handleEditClick(event)}
                        disabled={event.status === "completed"}
                      >
                        Edit
                      </Button>
                      {event.status === "cancelled" ? (
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-green-300 text-green-600 text-base font-semibold px-4 py-2"
                          onClick={() => handleActivate(event)}
                          disabled={event.status === "completed"}
                        >
                          Activate
                        </Button>
                      ) : event.status === "completed" ? null : (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-red-300 text-red-600 text-base font-semibold px-4 py-2"
                            onClick={() => handleDelete(event)}
                          >
                            Cancel
                          </Button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
            </tbody>
          </table>
        </div>
      </div>
      <EditEventModal
        event={selectedEvent}
        open={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        onSave={handleEditSave}
      />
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
        </div>
      )}
    </div>
  );
};

export default AllEvents;
