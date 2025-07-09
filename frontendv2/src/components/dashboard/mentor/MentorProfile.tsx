import { useEffect, useState, ChangeEvent } from "react";
import { useUser } from "@/context/UserContext";

const MentorProfile = () => {
  const { user } = useUser();
  const [mentor, setMentor] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [imageInput, setImageInput] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState<any>(null);

  useEffect(() => {
    if (!user?.email) return;
    setLoading(true);
    fetch(
      `${
        import.meta.env.VITE_API_URL
      }/admin/mentors/by-email/${encodeURIComponent(user.email)}`
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        setMentor(data);
        setError("");
      })
      .catch(() => setError("Failed to fetch mentor profile"))
      .finally(() => setLoading(false));
  }, [user?.email]);

  const handleImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0] || !user?.email) return;
    const file = e.target.files[0];
    if (file.size > 2 * 1024 * 1024) {
      setError("Image must be less than 2MB.");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = async () => {
      setUploading(true);
      try {
        const res = await fetch(
          `${
            import.meta.env.VITE_API_URL
          }/admin/mentors/profile-image/${encodeURIComponent(user.email)}`,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ imageUrl: reader.result }),
          }
        );
        if (!res.ok) {
          let errText = "Failed to upload image";
          try {
            errText = (await res.json()).error || errText;
          } catch {}
          setError(errText);
          return;
        }
        const data = await res.json();
        setMentor((prev: any) =>
          prev ? { ...prev, profileImage: data.profileImage } : prev
        );
        setError("");
        window.dispatchEvent(new Event("profile-image-updated"));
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
        `${
          import.meta.env.VITE_API_URL
        }/admin/mentors/profile-image/${encodeURIComponent(user.email)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageUrl: imageInput }),
        }
      );
      if (!res.ok) throw new Error("Failed to update image");
      const data = await res.json();
      setMentor((prev: any) =>
        prev ? { ...prev, profileImage: data.profileImage } : prev
      );
      setImageInput("");
      setError("");
      window.dispatchEvent(new Event("profile-image-updated"));
    } catch (err: any) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleEditClick = () => {
    setEditData(mentor);
    setEditMode(true);
  };

  const handleEditChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleEditSave = async () => {
    if (!user?.email) return;
    try {
      const res = await fetch(
        `${
          import.meta.env.VITE_API_URL
        }/admin/mentors/by-email/${encodeURIComponent(user.email)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editData),
        }
      );
      if (!res.ok) throw new Error("Failed to update profile");
      const data = await res.json();
      setMentor(data);
      setEditMode(false);
      setError("");
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (loading) return <div className="text-center py-12">Loading...</div>;
  if (error)
    return <div className="text-center text-red-500 py-12">{error}</div>;

  return (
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
          {/* Profile Picture, About & Basic Info */}
          <div className="text-center flex flex-col items-center">
            <div className="relative w-32 h-32 mx-auto mb-4">
              {mentor?.profileImage ? (
                <img
                  src={mentor.profileImage}
                  alt={mentor.fullName || mentor.name}
                  className="w-32 h-32 rounded-full object-cover border"
                />
              ) : (
                <div className="w-32 h-32 bg-s2p-primary rounded-full flex items-center justify-center">
                  <span className="text-4xl text-white">👨‍💼</span>
                </div>
              )}
              <label
                className="absolute bottom-0 right-0 bg-s2p-primary text-white rounded-full p-2 cursor-pointer shadow-lg"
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
            </div>
            <form
              onSubmit={handleImageUrlSubmit}
              className="flex items-center justify-center gap-2 mb-2"
            >
              <input
                type="url"
                placeholder="Paste image URL..."
                value={imageInput}
                onChange={(e) => setImageInput(e.target.value)}
                className="border rounded px-2 py-1 text-sm"
                disabled={uploading}
              />
              <button
                type="submit"
                className="bg-s2p-primary text-white px-3 py-1 rounded text-sm"
                disabled={uploading}
              >
                Set
              </button>
            </form>
            {uploading && (
              <div className="text-xs text-gray-500">Uploading...</div>
            )}
            <h3 className="text-2xl font-bold text-s2p-dark-plum">
              {mentor?.fullName || mentor?.name || ""}
            </h3>
            <p className="text-s2p-primary">
              {mentor?.jobTitle || mentor?.position || ""}
            </p>
            <p className="text-gray-600">{mentor?.company || ""}</p>
            <div className="flex items-center justify-center mt-2">
              <span className="text-yellow-500 mr-1">⭐</span>
              <span className="font-bold">{mentor?.rating ?? "-"}</span>
              <span className="text-gray-500 ml-1">
                ({mentor?.reviews ?? 0} reviews)
              </span>
            </div>
            {/* About Me section moved here */}
            <div className="w-full mt-6 text-left">
              <h4 className="font-bold text-s2p-dark-plum mb-2">About Me</h4>
              {editMode ? (
                <textarea
                  name="about"
                  value={editData.about}
                  onChange={handleEditChange}
                  className="border rounded px-2 py-1 w-full min-h-[80px]"
                />
              ) : (
                <p className="text-gray-700 leading-relaxed mb-2">
                  {mentor?.about || ""}
                </p>
              )}
            </div>
          </div>
          {/* Profile Details */}
          <div className="space-y-4">
            {editMode ? (
              <>
                <div className="border-l-4 border-s2p-primary pl-4">
                  <h4 className="font-semibold text-s2p-dark-plum">Email</h4>
                  <input
                    name="email"
                    value={editData.email}
                    onChange={handleEditChange}
                    className="border rounded px-2 py-1 w-full"
                    disabled
                  />
                </div>
                <div className="border-l-4 border-s2p-primary pl-4">
                  <h4 className="font-semibold text-s2p-dark-plum">Company</h4>
                  <input
                    name="company"
                    value={editData.company}
                    onChange={handleEditChange}
                    className="border rounded px-2 py-1 w-full"
                  />
                </div>
                <div className="border-l-4 border-s2p-primary pl-4">
                  <h4 className="font-semibold text-s2p-dark-plum">
                    Job Title
                  </h4>
                  <input
                    name="jobTitle"
                    value={editData.jobTitle}
                    onChange={handleEditChange}
                    className="border rounded px-2 py-1 w-full"
                  />
                </div>
                <div className="border-l-4 border-s2p-primary pl-4">
                  <h4 className="font-semibold text-s2p-dark-plum">
                    Years of Experience
                  </h4>
                  <input
                    name="yearsOfExperience"
                    value={editData.yearsOfExperience}
                    onChange={handleEditChange}
                    className="border rounded px-2 py-1 w-full"
                  />
                </div>
                <div className="border-l-4 border-s2p-primary pl-4">
                  <h4 className="font-semibold text-s2p-dark-plum">
                    Education
                  </h4>
                  <input
                    name="education"
                    value={editData.education}
                    onChange={handleEditChange}
                    className="border rounded px-2 py-1 w-full"
                  />
                </div>
                <div className="border-l-4 border-s2p-primary pl-4">
                  <h4 className="font-semibold text-s2p-dark-plum">
                    Expertise
                  </h4>
                  <input
                    name="expertise"
                    value={editData.expertise}
                    onChange={handleEditChange}
                    className="border rounded px-2 py-1 w-full"
                  />
                </div>
                <div className="border-l-4 border-s2p-primary pl-4">
                  <h4 className="font-semibold text-s2p-dark-plum">
                    Languages
                  </h4>
                  <input
                    name="languages"
                    value={editData.languages || ""}
                    onChange={handleEditChange}
                    className="border rounded px-2 py-1 w-full"
                  />
                </div>
                <div className="border-l-4 border-s2p-primary pl-4">
                  <h4 className="font-semibold text-s2p-dark-plum">LinkedIn</h4>
                  <input
                    name="linkedin"
                    value={editData.linkedin}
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
                  <p className="text-gray-700">{mentor?.email || ""}</p>
                </div>
                <div className="border-l-4 border-s2p-primary pl-4">
                  <h4 className="font-semibold text-s2p-dark-plum">Company</h4>
                  <p className="text-gray-700">{mentor?.company || ""}</p>
                </div>
                <div className="border-l-4 border-s2p-primary pl-4">
                  <h4 className="font-semibold text-s2p-dark-plum">
                    Job Title
                  </h4>
                  <p className="text-gray-700">{mentor?.jobTitle || ""}</p>
                </div>
                <div className="border-l-4 border-s2p-primary pl-4">
                  <h4 className="font-semibold text-s2p-dark-plum">
                    Years of Experience
                  </h4>
                  <p className="text-gray-700">
                    {mentor?.yearsOfExperience || ""}
                  </p>
                </div>
                <div className="border-l-4 border-s2p-primary pl-4">
                  <h4 className="font-semibold text-s2p-dark-plum">
                    Education
                  </h4>
                  <p className="text-gray-700">{mentor?.education || ""}</p>
                </div>
                <div className="border-l-4 border-s2p-primary pl-4">
                  <h4 className="font-semibold text-s2p-dark-plum">
                    Expertise
                  </h4>
                  <p className="text-gray-700">
                    {Array.isArray(mentor?.expertise)
                      ? mentor.expertise.join(", ")
                      : mentor?.expertise || ""}
                  </p>
                </div>
                <div className="border-l-4 border-s2p-primary pl-4">
                  <h4 className="font-semibold text-s2p-dark-plum">
                    Languages
                  </h4>
                  <p className="text-gray-700">{mentor?.languages || ""}</p>
                </div>
                <div className="border-l-4 border-s2p-primary pl-4">
                  <h4 className="font-semibold text-s2p-dark-plum">LinkedIn</h4>
                  {mentor?.linkedin ? (
                    <a
                      href={mentor.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      {mentor.linkedin}
                    </a>
                  ) : (
                    <p className="text-gray-700"></p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      {/* Mentor Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-s2p-pale to-s2p-lavender p-6 rounded-2xl">
          <div className="text-3xl text-s2p-primary mb-2">
            {mentor?.students ?? "-"}
          </div>
          <div className="text-s2p-dark-plum font-semibold">
            Active Students
          </div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
          <div className="text-3xl text-green-600 mb-2">
            {mentor?.sessions ?? "-"}
          </div>
          <div className="text-green-800 font-semibold">Total Sessions</div>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl">
          <div className="text-3xl text-blue-600 mb-2">
            {mentor?.events ?? "-"}
          </div>
          <div className="text-blue-800 font-semibold">Events Created</div>
        </div>
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-2xl">
          <div className="text-3xl text-orange-600 mb-2">
            {mentor?.rating ?? "-"}
          </div>
          <div className="text-orange-800 font-semibold">Average Rating</div>
        </div>
      </div>
      {/* Recent Activity */}
    </div>
  );
};

export default MentorProfile;
