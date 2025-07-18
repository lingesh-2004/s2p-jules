import { useEffect, useState, ChangeEvent } from "react";
import { useUser } from "../../../context/UserContext";

interface Student {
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

const StudentProfile = () => {
  const { user, setUser } = useUser();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [imageInput, setImageInput] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState<Student | null>(null);

  useEffect(() => {
    if (!user?.email) return;
    setLoading(true);
    fetch(`/api/students/by-email/${user.email}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch student profile");
        return res.json();
      })
      .then((data) => {
        setStudent(data);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [user?.email]);

  const handleImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0] || !user?.email) return;
    const file = e.target.files[0];
    if (file.size > 10 * 1024 * 1024) {
      setError("Image must be less than 10MB.");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = async () => {
      setUploading(true);
      try {
        const res = await fetch(
          `${
            import.meta.env.VITE_API_URL
          }/students/profile-image/${encodeURIComponent(user.email)}`,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ imageUrl: reader.result }),
          }
        );
        if (res.status === 413) {
          setError(
            "Image is too large for the server. Please select a smaller file."
          );
          return;
        }
        if (!res.ok) {
          let errText = "Failed to upload image";
          try {
            errText = (await res.json()).error || errText;
          } catch {}
          setError(errText);
          return;
        }
        const data = await res.json();
        setStudent((prev) =>
          prev ? { ...prev, profileImage: data.profileImage } : prev
        );
        setError(null);
        // Update user context so header avatar updates immediately
        setUser((prev) => prev ? { ...prev, profileImage: data.profileImage } : prev);
        // Notify header to update avatar (for any listeners)
        window.dispatchEvent(new Event("student-profile-image-updated"));
      } catch (err: any) {
        setError(err.message);
      } finally {
        setUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleImageUrlSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageInput || !user?.email) return;
    setUploading(true);
    try {
      const res = await fetch(
        `/api/students/profile-image/${user.email}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageUrl: imageInput }),
        }
      );
      if (!res.ok) throw new Error("Failed to update image");
      const data = await res.json();
      setStudent((prev) =>
        prev ? { ...prev, profileImage: data.profileImage } : prev
      );
      setImageInput("");
      setError(null);
      // Notify header to update avatar
      window.dispatchEvent(new Event("student-profile-image-updated"));
    } catch (err: any) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleEditClick = () => {
    setEditData(student);
    setEditMode(true);
  };

  const handleEditChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (!editData) return;
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleEditSave = async () => {
    if (!user?.email || !editData) return;
    try {
      const res = await fetch(
        `/api/students/by-email/${encodeURIComponent(
          user.email
        )}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editData),
        }
      );
      if (!res.ok) throw new Error("Failed to update profile");
      const data = await res.json();
      setStudent(data);
      setEditMode(false);
      setError(null);
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (!student) return <div>No student data found.</div>;

  return (
    <>
      <div className="space-y-8">
        <div className="bg-gradient-to-br from-s2p-pale to-white p-8 rounded-2xl shadow-lg border border-s2p-lavender/30">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-s2p-dark-plum">My Profile</h2>
            {!editMode && (
              <button
                onClick={handleEditClick}
                className="bg-s2p-primary text-white px-4 py-2 rounded-lg text-sm font-semibold"
              >
                Edit Profile
              </button>
            )}
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Profile Picture & Basic Info */}
            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-4">
                {student.profileImage ? (
                  <img
                    src={student.profileImage}
                    alt="Profile"
                    className="w-32 h-32 rounded-full object-cover border"
                  />
                ) : (
                  <div className="w-32 h-32 bg-s2p-dark-plum rounded-full flex items-center justify-center border-2 border-s2p-dark-plum">
                    <span className="text-white text-5xl font-bold">
                      {student.fullName?.charAt(0).toUpperCase() || "S"}
                    </span>
                  </div>
                )}
                <label
                  className="absolute bottom-0 right-0 bg-s2p-primary text-white rounded-full p-2 cursor-pointer shadow-lg border-2 border-white"
                  title="Upload profile image"
                >
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageChange}
                    disabled={uploading}
                  />
                  <span className="text-xs">📷</span>
                </label>
                {uploading && (
                  <div className="text-xs text-gray-500 absolute left-1/2 top-full -translate-x-1/2 mt-1">Uploading...</div>
                )}
              </div>
              <h3 className="text-2xl font-bold text-s2p-dark-plum">
                {student.fullName}
              </h3>
              <p className="text-s2p-primary">{student.course} Student</p>
              <p className="text-gray-600">{student.university}</p>
            </div>
            {/* Profile Details */}
            <div className="space-y-4">
              {editMode ? (
                <>
                  <div className="border-l-4 border-s2p-primary pl-4">
                    <h4 className="font-semibold text-s2p-dark-plum">Email</h4>
                    <input
                      name="email"
                      value={editData?.email || ""}
                      onChange={handleEditChange}
                      className="border rounded px-2 py-1 w-full"
                      disabled
                    />
                  </div>
                  <div className="border-l-4 border-s2p-primary pl-4">
                    <h4 className="font-semibold text-s2p-dark-plum">Phone</h4>
                    <input
                      name="phone"
                      value={editData?.phone || ""}
                      onChange={handleEditChange}
                      className="border rounded px-2 py-1 w-full"
                    />
                  </div>
                  <div className="border-l-4 border-s2p-primary pl-4">
                    <h4 className="font-semibold text-s2p-dark-plum">Year</h4>
                    <input
                      name="graduationYear"
                      value={editData?.graduationYear || ""}
                      onChange={handleEditChange}
                      className="border rounded px-2 py-1 w-full"
                    />
                  </div>
                  <div className="border-l-4 border-s2p-primary pl-4">
                    <h4 className="font-semibold text-s2p-dark-plum">Field</h4>
                    <input
                      name="field"
                      value={editData?.field || ""}
                      onChange={handleEditChange}
                      className="border rounded px-2 py-1 w-full"
                    />
                  </div>
                  <div className="border-l-4 border-s2p-primary pl-4">
                    <h4 className="font-semibold text-s2p-dark-plum">Goals</h4>
                    <textarea
                      name="goals"
                      value={editData?.goals || ""}
                      onChange={handleEditChange}
                      className="border rounded px-2 py-1 w-full"
                    />
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={handleEditSave}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditMode(false)}
                      className="bg-gray-400 text-white px-4 py-2 rounded-lg text-sm font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="border-l-4 border-s2p-primary pl-4">
                    <h4 className="font-semibold text-s2p-dark-plum">Email</h4>
                    <p className="text-gray-700">{student.email}</p>
                  </div>
                  <div className="border-l-4 border-s2p-primary pl-4">
                    <h4 className="font-semibold text-s2p-dark-plum">Phone</h4>
                    <p className="text-gray-700">{student.phone}</p>
                  </div>
                  <div className="border-l-4 border-s2p-primary pl-4">
                    <h4 className="font-semibold text-s2p-dark-plum">Year</h4>
                    <p className="text-gray-700">{student.graduationYear}</p>
                  </div>
                  <div className="border-l-4 border-s2p-primary pl-4">
                    <h4 className="font-semibold text-s2p-dark-plum">Field</h4>
                    <p className="text-gray-700">{student.field}</p>
                  </div>
                  <div className="border-l-4 border-s2p-primary pl-4">
                    <h4 className="font-semibold text-s2p-dark-plum">Goals</h4>
                    <p className="text-gray-700">{student.goals}</p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl">
            <div className="text-3xl text-blue-600 mb-2">0</div>
            <div className="text-blue-800 font-semibold">Active Mentors</div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
            <div className="text-3xl text-green-600 mb-2">0</div>
            <div className="text-green-800 font-semibold">Events Attended</div>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl">
            <div className="text-3xl text-purple-600 mb-2">0</div>
            <div className="text-purple-800 font-semibold">Upcoming Events</div>
          </div>
        </div>
      </div>
    </>
  );
}

export default StudentProfile;
