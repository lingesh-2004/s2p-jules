import { useGlobalAlert } from "@/components/ui/GlobalAlertDialog";
import { useContext, useState } from "react";
import { useQuery } from '@tanstack/react-query';
import { Button } from "@/components/ui/button";
import { UserContext } from "@/context/UserContext";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { CustomPagination } from "@/components/ui/CustomPagination";

const MyEvents = () => {
  const { showAlert } = useGlobalAlert();
  const { user } = useContext(UserContext);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [detailsModalEvent, setDetailsModalEvent] = useState(null);
  const [page, setPage] = useState(1);
  const limit = 5; //
  // React Query for student and events
  const {
    data: eventsData,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["myEvents", user?.email, page, limit],
    queryFn: async () => {
      if (!user?.email) return { registeredEvents: [], pastEvents: [], totalPages: 1 };
      // Fetch student data to get registered event IDs
      const studentRes = await fetch(`/api/students/by-email/${user.email}`);
      const student = studentRes.ok ? await studentRes.json() : null;
      if (!student || !student.registeredevents) return { registeredEvents: [], pastEvents: [], totalPages: 1 };

      // Fetch paginated events
      const eventRes = await fetch(`/api/events/my-events?page=${page}&limit=${limit}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ eventIds: student.registeredevents }),
      });

      if (!eventRes.ok) {
        throw new Error('Failed to fetch events');
      }

      const { events, totalPages } = await eventRes.json();

      // Separate events into registered and past
      const registeredEvents = events.filter(
        (ev) => ev.status !== "completed" && ev.status !== "cancelled"
      );
      const pastEvents = events.filter(
        (ev) => ev.status === "completed"
      );

      return { registeredEvents, pastEvents, totalPages };
    },
    enabled: !!user?.email,
  });

  const registeredEventsList = eventsData?.registeredEvents || [];
  const pastEventsList = eventsData?.pastEvents || [];
  const totalPages = eventsData?.totalPages || 1;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-s2p-dark-plum">My Events</h2>

      {/* Upcoming Events */}
      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <h3 className="text-2xl font-bold text-s2p-dark-plum mb-6">
          Upcoming Events
        </h3>
        {isLoading ? (
          <div className="text-center">
            <LoadingSpinner />
          </div>
        ) : isError ? (
          <div className="text-center text-lg text-red-500">
            Error loading events.
          </div>
        ) : registeredEventsList.length === 0 ? (
          <div className="text-center text-lg text-gray-500">
            No upcoming events.
          </div>
        ) : (
          <div className="space-y-4">
            {registeredEventsList.map((event) => (
              <div
                key={event._id}
                className="border border-s2p-lavender/30 rounded-xl p-6 transition-shadow hover:shadow-xl hover:border-s2p-primary/60 bg-white"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-s2p-dark-plum">
                      {event.eventTitle}
                    </h4>
                    <p className="text-s2p-primary font-medium">
                      {event.eventType}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      event.status === "active"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {event.status.charAt(0).toUpperCase() +
                      event.status.slice(1)}
                  </span>
                </div>

                <div className="grid md:grid-cols-5 gap-4 mb-2">
                  <div>
                    <span className="text-gray-600 text-sm">Mentor:</span>
                    <div className="font-medium">{event.hostMentor}</div>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Date:</span>
                    <div className="font-medium">
                      {event.startDate
                        ? new Date(event.startDate).toLocaleDateString()
                        : "-"}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Time:</span>
                    <div className="font-medium">
                      {typeof event.startTime === 'object' && event.startTime !== null
                        ? `${event.startTime.hours ?? 0}:${event.startTime.minutes?.toString().padStart(2, '0') ?? '00'} - ${event.endTime.hours ?? 0}:${event.endTime.minutes?.toString().padStart(2, '0') ?? '00'}`
                        : event.startTime}
                    </div>
                  </div>

                  {event.eventType !== 'Internship' && (
                    <div>
                      <span className="text-gray-600 text-sm">Duration:</span>
                      <div className="font-medium">
                        {typeof event.duration === 'object' && event.duration !== null
                          ? `${event.duration.hours ?? 0}h ${event.duration.minutes ?? 0}m`
                          : `${event.duration} hours`}
                      </div>

                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mt-4">

                  {event.eventLink ? (
                    <a
                      href={event.eventLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center bg-s2p-primary hover:bg-s2p-medium text-white px-4 py-2 rounded-xl text-sm font-semibold"
                    >
                      Join Event
                    </a>
                  ) : (
                    <span className="flex-1 text-center text-gray-400 italic px-4 py-2 rounded-xl text-sm">
                      Link Coming Soon
                    </span>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 border-red-300 text-red-600 hover:bg-red-50"
                    onClick={async () => {
                      if (!user?.email) return;
                      try {
                        const res = await fetch(
                          `/api/admin/events/${event._id}/cancel-registration`,
                          {
                            method: "PUT",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ email: user.email }),
                          }
                        );
                        if (!res.ok) {
                          const data = await res.json().catch(() => ({}));
                          showAlert(data.error || "Failed to cancel registration");
                        } else {
                          // Refetch events to sync state
                          refetch();
                        }
                      } catch (err) {
                        showAlert(err.message || "Error cancelling registration");
                      }
                    }}
                  >
                    Cancel Registration
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 border-s2p-primary text-s2p-primary"
                    onClick={() => {
                      setDetailsModalEvent(event);
                      setDetailsModalOpen(true);
                    }}
                  >
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Past Events */}
      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <h3 className="text-2xl font-bold text-s2p-dark-plum mb-6">
          Past Events
        </h3>
        {isLoading ? (
          <div className="text-center">
            <LoadingSpinner />
          </div>
        ) : isError ? (
          <div className="text-center text-lg text-red-500">
            Error loading events.
          </div>
        ) : pastEventsList.length === 0 ? (
          <div className="text-center text-lg text-gray-500">
            No past events.
          </div>
        ) : (
          <div className="space-y-4">
            {pastEventsList.map((event) => (
              <div
                key={event._id}
                className="border border-gray-200 rounded-xl p-6 transition-shadow hover:shadow-xl hover:border-s2p-primary/60 bg-white"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-gray-700">
                      {event.eventTitle}
                    </h4>
                    <p className="text-gray-500">{event.eventType}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">
                      {event.startDate
                        ? new Date(event.startDate).toLocaleDateString()
                        : "-"}
                    </div>
                    <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                      Completed
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    {/* Show mentor and description stacked vertically for past events */}
                    <div className="flex flex-col gap-1">
                      <div>
                        <span className="text-gray-600 text-sm">Mentor:</span>
                        <span className="font-medium ml-2">
                          {event.hostMentor}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-700">
                          Description:
                        </span>
                        <span className="ml-2">{event.description}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Event Details Modal */}
      {detailsModalOpen && detailsModalEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-2xl p-8 shadow-xl w-full max-w-lg">
            <h2 className="text-2xl font-bold text-s2p-dark-plum mb-4">
              {detailsModalEvent.eventTitle}
            </h2>
            <div className="mb-4">
              <span className="font-semibold text-s2p-primary">Type:</span>{" "}
              {detailsModalEvent.eventType}
            </div>
            <div className="mb-4">
              <span className="font-semibold text-gray-700">Description:</span>
              <div>{detailsModalEvent.description}</div>
            </div>
            <div className="mb-4">
              <span className="font-semibold text-gray-700">
                Target Audience:
              </span>
              <div>{detailsModalEvent.targetAudience}</div>
            </div>
            <div className="mb-4">
              <span className="font-semibold text-gray-700">Requirements:</span>
              <div>{detailsModalEvent.requirements}</div>
            </div>
            <div className="mb-4">
              <span className="font-semibold text-gray-700">
                Certification:
              </span>
              <span
                className={
                  detailsModalEvent.certificate
                    ? "text-green-600 font-semibold"
                    : "text-red-600 font-semibold"
                }
              >
                {detailsModalEvent.certificate ? "Provided" : "Not Provided"}
              </span>
            </div>
            <div className="flex justify-end">
              <Button
                variant="outline"
                onClick={() => setDetailsModalOpen(false)}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
       <div className="mt-8">
        <CustomPagination
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
};

export default MyEvents;
