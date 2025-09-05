import { Camera } from "lucide-react";
import { useEffect, useState, ChangeEvent } from "react";
import { useUser } from "@/context/UserContext";
import { Star } from "lucide-react";

const MentorProfile = () => {
  const { user, setUser } = useUser();
  const [mentor, setMentor] = useState<any>(() => {
    // Try to load cached mentor data from localStorage
    try {
      const cached = localStorage.getItem("mentorProfile");
      return cached ? JSON.parse(cached) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(!mentor);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [imageInput, setImageInput] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState<any>(null);
  const [certificateUploading, setCertificateUploading] = useState(false);

  useEffect(() => {
    if (!user?.email) return;
    setLoading(true);
    fetch(`/api/admin/mentors/by-email/${encodeURIComponent(user.email)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        setMentor(data);
        setError("");
        // Save to localStorage for future instant loads
        try {
          localStorage.setItem("mentorProfile", JSON.stringify(data));
        } catch {}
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
          `/api/admin/mentors/profile-image/${encodeURIComponent(user.email)}`,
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
        setUser((prev: any) =>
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

  // Handle certificate image upload
  const handleCertificateUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !user?.email) return;
    const files = Array.from(e.target.files);
    setCertificateUploading(true);
    try {
      const base64Certificates: string[] = [];
      for (const file of files) {
        if (!["image/jpeg", "image/jpg", "image/png"].includes(file.type)) {
          setError("Only jpeg, jpg, png files are allowed for certificates.");
          setCertificateUploading(false);
          return;
        }
        if (file.size > 2 * 1024 * 1024) {
          setError("Certificate image must be less than 2MB.");
          setCertificateUploading(false);
          return;
        }
        const reader = new FileReader();
        await new Promise<void>((resolve) => {
          reader.onloadend = () => {
            if (reader.result) base64Certificates.push(reader.result as string);
            resolve();
          };
          reader.readAsDataURL(file);
        });
      }
      setEditData((prev: any) => ({
        ...prev,
        certificates: Array.isArray(prev.certificates)
          ? [...prev.certificates, ...base64Certificates]
          : base64Certificates,
      }));
      setError("");
    } catch (err: any) {
      setError("Failed to upload certificate image.");
    } finally {
      setCertificateUploading(false);
    }
  };

  const handleImageUrlSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageInput || !user?.email) return;
    setUploading(true);
    try {
      const res = await fetch(
        `/api/admin/mentors/profile-image/${encodeURIComponent(user.email)}`,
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
      setUser((prev: any) =>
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
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleEditSave = async () => {
    if (!user?.email) return;
    try {
      const res = await fetch(
        `/api/admin/mentors/by-email/${encodeURIComponent(user.email)}`,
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

  // Skeleton loader for MentorProfile
  const MentorProfileSkeleton = () => (
    <div className="space-y-8 animate-pulse">
      <div className="bg-gradient-to-br from-s2p-pale to-white p-8 rounded-2xl shadow-lg border border-s2p-lavender/30">
        <div className="flex justify-between items-center mb-6">
          <div className="h-8 w-1/3 bg-gray-200 rounded" />
          <div className="h-8 w-24 bg-gray-200 rounded" />
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="h-6 w-1/2 bg-gray-200 rounded" />
            <div className="h-4 w-1/3 bg-gray-200 rounded" />
            <div className="h-4 w-1/4 bg-gray-200 rounded" />
            <div className="h-4 w-1/4 bg-gray-200 rounded" />
            <div className="h-4 w-2/3 bg-gray-200 rounded mt-6" />
          </div>
          <div className="space-y-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-4 w-2/3 bg-gray-200 rounded" />
            ))}
          </div>
        </div>
      </div>
      <div className="grid md:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="bg-gradient-to-br from-s2p-pale to-s2p-lavender p-6 rounded-2xl flex flex-col items-start"
          >
            <div className="h-8 w-1/2 bg-gray-200 rounded mb-2" />
            <div className="h-4 w-1/3 bg-gray-200 rounded" />
          </div>
        ))}
      </div>
    </div>
  );

  if (loading) return <MentorProfileSkeleton />;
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
        {/* Main Profile Avatar Section removed. Avatar is only shown near login button. */}
        {/* Profile Details and About Me */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-s2p-dark-plum">
              {mentor?.fullName || mentor?.name || ""}
            </h3>
            <p className="text-s2p-primary">
              {mentor?.jobTitle || mentor?.position || ""}
            </p>
            <p className="text-gray-600">{mentor?.company || ""}</p>
            <div className="flex items-center mt-2">
              <span className="mr-1">
                <Star className="w-4 h-4 text-yellow-500 inline-block" />
              </span>
              <span className="font-bold">{mentor?.rating ?? "-"}</span>
              <span className="text-gray-500 ml-1">
                ({mentor?.reviews ?? 0} reviews)
              </span>
            </div>
            {/* About Me section */}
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
            {/* Education Section */}
            <div className="border-l-4 border-s2p-primary pl-4 mb-6">
              {/* Subheading removed as requested */}
              {editMode ? (
                <div className="flex gap-2 items-center">
                  <select
                    name="educationType"
                    value={editData.educationType || "CGPA"}
                    onChange={handleEditChange}
                    className="border rounded px-2 py-1"
                  >
                    <option value="CGPA">CGPA</option>
                    <option value="GPA">GPA</option>
                    <option value="Percentage">Percentage</option>
                  </select>
                  <input
                    name="educationValue"
                    type="number"
                    value={editData.educationValue || ""}
                    onChange={handleEditChange}
                    className="border rounded px-2 py-1 w-24"
                    placeholder="Enter year"
                  />
                  <span className="ml-2 text-s2p-primary text-sm">
                    {editData.educationValue
                      ? `Value: ${editData.educationValue}`
                      : ""}
                  </span>
                </div>
              ) : (
                <p className="text-gray-700">
                  {mentor?.educationType ? mentor.educationType + ": " : ""}
                  {mentor?.educationValue || mentor?.education || ""}
                </p>
              )}
            </div>
            {/* Other Profile Details */}
            <div className="border-l-4 border-s2p-primary pl-4">
              <h4 className="font-semibold text-s2p-dark-plum">Email</h4>
              {editMode ? (
                <input
                  name="email"
                  value={editData.email}
                  onChange={handleEditChange}
                  className="border rounded px-2 py-1 w-full"
                  disabled
                />
              ) : (
                <p className="text-gray-700">{mentor?.email || ""}</p>
              )}
            </div>
            <div className="border-l-4 border-s2p-primary pl-4">
              <h4 className="font-semibold text-s2p-dark-plum">Company</h4>
              {editMode ? (
                <input
                  name="company"
                  value={editData.company}
                  onChange={handleEditChange}
                  className="border rounded px-2 py-1 w-full"
                />
              ) : (
                <p className="text-gray-700">{mentor?.company || ""}</p>
              )}
            </div>
            <div className="border-l-4 border-s2p-primary pl-4">
              <h4 className="font-semibold text-s2p-dark-plum">Job Title</h4>
              {editMode ? (
                <input
                  name="jobTitle"
                  value={editData.jobTitle}
                  onChange={handleEditChange}
                  className="border rounded px-2 py-1 w-full"
                />
              ) : (
                <p className="text-gray-700">{mentor?.jobTitle || ""}</p>
              )}
            </div>
            <div className="border-l-4 border-s2p-primary pl-4">
              <h4 className="font-semibold text-s2p-dark-plum">
                Years of Experience
              </h4>
              {editMode ? (
                <input
                  name="yearsOfExperience"
                  value={editData.yearsOfExperience}
                  onChange={handleEditChange}
                  className="border rounded px-2 py-1 w-full"
                />
              ) : (
                <p className="text-gray-700">
                  {mentor?.yearsOfExperience || ""}
                </p>
              )}
            </div>
            <div className="border-l-4 border-s2p-primary pl-4">
              <h4 className="font-semibold text-s2p-dark-plum">Expertise</h4>
              {editMode ? (
                <input
                  name="expertise"
                  value={editData.expertise}
                  onChange={handleEditChange}
                  className="border rounded px-2 py-1 w-full"
                />
              ) : (
                <p className="text-gray-700">
                  {Array.isArray(mentor?.expertise)
                    ? mentor.expertise.join(", ")
                    : mentor?.expertise || ""}
                </p>
              )}
            </div>
            <div className="border-l-4 border-s2p-primary pl-4">
              <h4 className="font-semibold text-s2p-dark-plum">Languages</h4>
              {editMode ? (
                <input
                  name="languages"
                  value={editData.languages || ""}
                  onChange={handleEditChange}
                  className="border rounded px-2 py-1 w-full"
                />
              ) : (
                <p className="text-gray-700">{mentor?.languages || ""}</p>
              )}
            </div>
            <div className="border-l-4 border-s2p-primary pl-4">
              <h4 className="font-semibold text-s2p-dark-plum">LinkedIn</h4>
              {editMode ? (
                <input
                  name="linkedin"
                  value={editData.linkedin}
                  onChange={handleEditChange}
                  className="border rounded px-2 py-1 w-full"
                />
              ) : mentor?.linkedin ? (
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
          </div>
        </div>
      </div>
      {/* Mentor Stats */}
      <div className="grid md:grid-cols-5 gap-6">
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
        {/* Education Card styled as blank box */}
        <div className="bg-white border border-s2p-lavender/40 p-6 rounded-2xl flex flex-col justify-center items-center min-h-[120px]">
          <div className="text-s2p-dark-plum font-semibold mb-1">Education</div>
          {mentor?.educationType ||
          mentor?.educationValue ||
          mentor?.education ? (
            <div className="text-s2p-primary text-lg font-bold text-center">
              {mentor?.educationType ? mentor.educationType + ": " : ""}
              {mentor?.educationValue || mentor?.education || ""}
            </div>
          ) : (
            <div className="text-gray-400 text-sm text-center">
              No education info
            </div>
          )}
        </div>
      </div>
      {/* Recent Activity */}
    </div>
  );
};
