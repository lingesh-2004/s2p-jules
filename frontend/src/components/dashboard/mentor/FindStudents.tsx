import { useGlobalAlert } from "@/components/ui/GlobalAlertDialog";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUser } from "@/context/UserContext";

const FindStudents = () => {
  const { showAlert } = useGlobalAlert();
  const [searchTerm, setSearchTerm] = useState("");
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [pendingOffers, setPendingOffers] = useState<string[]>([]);
  const [mentorId, setMentorId] = useState<string>("");
  const [myStudents, setMyStudents] = useState<string[]>([]);
  const { user } = useUser();

  // Pagination state
  const [page, setPage] = useState(1);
  const [limit] = useState(10); // students per page
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    setLoading(true);
    let url = `/api/mentor/students?page=${page}&limit=${limit}`;
    if (searchTerm.trim()) {
      url += `&search=${encodeURIComponent(searchTerm.trim())}`;
    }
    fetch(url)
      .then((res) => (res.ok ? res.json() : { students: [], totalPages: 1 }))
      .then((data) => {
        if (data && Array.isArray(data.students)) {
          setStudents(data.students);
          setTotalPages(data.totalPages || 1);
        } else if (Array.isArray(data)) {
          setStudents(data);
          setTotalPages(1);
        } else {
          setStudents([]);
          setTotalPages(1);
        }
      })
      .finally(() => setLoading(false));
  }, [page, limit, searchTerm]);

  useEffect(() => {
    setLoading(true);
    fetch("/api/mentor/students")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        console.log("Fetched students:", data);
        setStudents(data);
      })
      .finally(() => setLoading(false));
  }, []);

  // Fetch mentorId and pendingOffers
  useEffect(() => {
    if (!user?.email) return;
    fetch(`/api/mentors/by-email/${encodeURIComponent(user.email)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((mentorData) => {
        if (mentorData && mentorData._id) {
          setMentorId(mentorData._id);
          setPendingOffers(
            Array.isArray(mentorData.pendingoffers)
              ? mentorData.pendingoffers.map((id: any) => id.toString())
              : []
          );
          // mystudents is an array of ObjectId strings
          setMyStudents(
            Array.isArray(mentorData.mystudents)
              ? mentorData.mystudents.map((id: any) => id.toString())
              : []
          );
        }
      });
  }, [user?.email]);

  // Defensive: always use array for students
  const safeStudents = Array.isArray(students) ? students : [];
  const filteredStudents = safeStudents.filter((student) => {
    // Exclude students already in myStudents by ID or email
    const studentId =
      typeof student._id === "object" && student._id.$oid
        ? student._id.$oid
        : student._id?.toString();
    if (myStudents.includes(studentId) || myStudents.includes(student.email))
      return false;
    // Filter out inactive students (assume active if status missing)
    if (student.status && student.status !== "active") return false;
    const term = searchTerm.toLowerCase();
    return (
      (student.fullName || "").toLowerCase().includes(term) ||
      (student.field || "").toLowerCase().includes(term) ||
      (student.university || "").toLowerCase().includes(term)
    );
  });

  const navigate = useNavigate();

  const handleConnect = async (student: any) => {
    if (!user?.name || !user?.email || !mentorId) return;
    // Use student email as identifier for pendingoffers
    const studentEmail = student.email;
    console.log("mentorId:", mentorId, "studentEmail:", studentEmail);
    if (!mentorId || !studentEmail) {
      showAlert(
        "Mentor or student email missing. Please wait for data to load."
      );
      return;
    }
    // Send notification
    await fetch(`/api/notifications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "mentor_connect",
        from: user.email,
        to: student.email,
        payload: {
          mentorName: user.name,
          message: `Mentor ${user.name} wants to connect with you!`,
        },
        read: false,
      }),
    });

    // Add studentEmail to mentor's pendingoffers array
    const res = await fetch(`/api/mentors/add-pendingoffer`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mentorId: mentorId.toString(),
        studentEmail: studentEmail,
      }),
    });
    if (res.ok) {
      // Refetch mentor data to get updated pendingOffers
      const mentorRes = await fetch(
        `/api/mentors/by-email/${encodeURIComponent(user.email)}`
      );
      if (mentorRes.ok) {
        const mentorData = await mentorRes.json();
        setPendingOffers(
          Array.isArray(mentorData.pendingoffers)
            ? mentorData.pendingoffers.map((id: any) => id.toString())
            : []
        );
      }
    }
    // Optionally show a toast/snackbar here instead of alert
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-s2p-dark-plum mb-6">
          Find new Students and Offer Mentorship
        </h2>
        {/* Search Only */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
          <div className="mb-4">
            <Input
              placeholder="Search students by name, field, or university..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="rounded-xl"
            />
          </div>
        </div>
      </div>
      {/* Students Grid */}
      <div className="grid md:grid-cols-3 gap-6 items-stretch">
        {loading ? (
          <div className="col-span-3 text-center text-gray-500">Loading...</div>
        ) : filteredStudents.length === 0 ? (
          <div className="col-span-3 text-center text-gray-500">
            No students found.
          </div>
        ) : (
          filteredStudents.map((student, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-s2p-pale to-white p-6 rounded-2xl shadow-lg hover-lift border border-s2p-lavender/30 flex flex-col h-full"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-16 h-16 bg-s2p-dark-plum rounded-full flex items-center justify-center mr-4 overflow-hidden">
                    {student.profileImage ? (
                      <img
                        src={
                          student.profileImage.startsWith("data:image")
                            ? student.profileImage
                            : student.profileImage.length > 100
                            ? `data:image/jpeg;base64,${student.profileImage}`
                            : student.profileImage.startsWith("http")
                            ? student.profileImage
                            : `http://localhost:5000/uploads/${student.profileImage}`
                        }
                        alt={student.fullName}
                        className="w-16 h-16 object-cover rounded-full"
                      />
                    ) : (
                      <span className="text-2xl text-white">
                        {(student.fullName || "?").charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-s2p-dark-plum text-lg">
                      {student.fullName}
                    </h3>
                    <p className="text-s2p-primary font-medium">
                      {student.field}
                    </p>
                    <p className="text-gray-600 text-sm">
                      {student.university}
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Available
                </span>
              </div>
              <div className="space-y-3 mb-6 text-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-gray-600">Email:</span>
                    <div className="font-medium break-all">{student.email}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">University:</span>
                    <div className="font-medium">{student.university}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Course:</span>
                    <div className="font-medium">{student.course}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Field:</span>
                    <div className="font-medium">{student.field}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Graduation Year:</span>
                    <div className="font-medium">{student.graduationYear}</div>
                  </div>
                  <div className="col-span-2 flex flex-wrap gap-2 items-center">
                    <span className="text-gray-600">Areas of Interest:</span>
                    {Array.isArray(student.areasOfInterest) &&
                    student.areasOfInterest.length > 0 ? (
                      student.areasOfInterest.map(
                        (area: string, idx: number) => (
                          <span
                            key={idx}
                            className="inline-block bg-s2p-lavender/40 text-s2p-dark-plum px-2 py-1 rounded-full text-xs font-medium"
                          >
                            {area}
                          </span>
                        )
                      )
                    ) : (
                      <span className="text-gray-400 text-xs ml-2">None</span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex space-x-3 mt-auto">
                <Button
                  className="flex-1 bg-s2p-primary hover:bg-s2p-medium"
                  onClick={() => handleConnect(student)}
                  disabled={pendingOffers.includes(student.email)}
                >
                  {pendingOffers.includes(student.email)
                    ? "Offer Sent"
                    : "Offer Mentorship"}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 border-s2p-primary text-s2p-primary"
                  onClick={() =>
                    navigate(
                      `/mentor/student-profile/${encodeURIComponent(
                        student.email
                      )}`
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
  {/* ...existing code... */}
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

export default FindStudents;
