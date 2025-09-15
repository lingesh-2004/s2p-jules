import { useGlobalAlert } from "@/components/ui/GlobalAlertDialog";
import React, { useState } from "react";
import {
  Camera,
  Edit3,
  MapPin,
  Mail,
  Phone,
  BookOpen,
  Target,
  Plus,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProfileHeaderProps {
  profileData: {
    name: string;
    institution: string;
    course: string;
    email: string;
    phone: string;
    goals: string;
    about: string;
    profileImage?: string;
    areasOfInterest: string[];
    extracurriculars: Array<{
      id: string;
      title: string;
      description: string;
      year: string;
      role: string;
      institution: string;
    }>;
  };
  onUpdateProfile: (data: any) => void;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  profileData,
  onUpdateProfile,
}) => {
  const { showAlert } = useGlobalAlert();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(profileData);
  const [newArea, setNewArea] = useState("");

  // Sync editData with profileData when not editing
  React.useEffect(() => {
    if (!isEditing) setEditData(profileData);
  }, [profileData, isEditing]);

  const handleSave = async () => {
    // Prepare payload: map frontend fields to backend fields
    const payload = {
      fullName: editData.name,
      email: editData.email,
      phone: editData.phone,
      university: editData.institution,
      field: editData.course,
      goals: editData.goals,
      profileImage: editData.profileImage,
      about: editData.about,
      areasOfInterest: editData.areasOfInterest,
      extracurriculars: editData.extracurriculars,
    };
    try {
      const res = await fetch(
        `/api/students/by-email/${encodeURIComponent(editData.email)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      if (res.ok) {
        const updated = await res.json();
        // Map backend fields to frontend fields for state update
        onUpdateProfile({
          name: updated.fullName || "",
          email: updated.email || "",
          phone: updated.phone || "",
          institution: updated.university || "",
          course: updated.field || "",
          goals: updated.goals || "",
          profileImage: updated.profileImage || "",
          about: updated.about || "",
          areasOfInterest: updated.areasOfInterest || [],
          extracurriculars: updated.extracurriculars || [],
        });
        setIsEditing(false);
      } else {
        showAlert("Failed to update profile");
      }
    } catch (err) {
      showAlert("Error updating profile");
    }
  };

  const addAreaOfInterest = () => {
    if (newArea.trim() && !editData.areasOfInterest.includes(newArea.trim())) {
      setEditData({
        ...editData,
        areasOfInterest: [...editData.areasOfInterest, newArea.trim()],
      });
      setNewArea("");
    }
  };

  const removeAreaOfInterest = (area: string) => {
    setEditData({
      ...editData,
      areasOfInterest: editData.areasOfInterest.filter((a) => a !== area),
    });
  };

  const addExtracurricular = () => {
    const newExtra = {
      id: Date.now().toString(),
      title: "",
      description: "",
      year: "",
      role: "",
      institution: "",
    };
    setEditData({
      ...editData,
      extracurriculars: [...editData.extracurriculars, newExtra],
    });
  };

  const removeExtracurricular = (id: string) => {
    setEditData({
      ...editData,
      extracurriculars: editData.extracurriculars.filter((e) => e.id !== id),
    });
  };

  const updateExtracurricular = (id: string, field: string, value: string) => {
    setEditData({
      ...editData,
      extracurriculars: editData.extracurriculars.map((e) =>
        e.id === id ? { ...e, [field]: value } : e
      ),
    });
  };

  return (
    <div className="section-card mb-8">
      {/* Banner */}
      <div className="relative -m-6 mb-6">
        <div className="h-48 rounded-t-xl bg-gradient-to-r from-s2p-primary to-s2p-lavender"></div>

        {/* Profile Picture */}
        <div className="absolute -bottom-16 left-6">
          <div className="relative">
            <div className="w-32 h-32 rounded-full bg-background shadow-strong overflow-hidden border-4 border-background">
              {(() => {
                const [imgError, setImgError] = React.useState(false);
                React.useEffect(() => {
                  setImgError(false);
                }, [profileData.profileImage]);
                if (profileData.profileImage && !imgError) {
                  return (
                    <img
                      src={(() => {
                        const img = profileData.profileImage;
                        if (!img) return "";
                        if (img.startsWith("data:")) return img;
                        if (img.startsWith("http")) return img;
                        // If it's likely base64 (not a URL), prepend data URL
                        if (/^[A-Za-z0-9+/=]+$/.test(img.substring(0, 20))) {
                          return `data:image/*;base64,${img}`;
                        }
                        // fallback: treat as relative path
                        return `${
                          import.meta.env.VITE_BACKEND_URL || ""
                        }${img}`;
                      })()}
                      alt="Profile"
                      className="w-full h-full object-cover"
                      onError={() => setImgError(true)}
                    />
                  );
                } else {
                  return (
                    <div className="w-full h-full gradient-secondary flex items-center justify-center text-2xl font-bold text-primary">
                      {profileData.name.charAt(0)}
                    </div>
                  );
                }
              })()}
            </div>
            <input
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              id="profile-image-upload"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                if (file.size > 10 * 1024 * 1024) {
                  const { showAlert } = useGlobalAlert();
                  showAlert("Please select an image smaller than 10MB.");
                  return;
                }
                const reader = new FileReader();
                reader.onload = async (event) => {
                  const base64 = event.target?.result;
                  if (!base64 || typeof base64 !== "string") {
                    const { showAlert } = useGlobalAlert();
                    showAlert("Failed to read image");
                    return;
                  }
                  try {
                    const res = await fetch(
                      `/api/students/upload-profile-image/${encodeURIComponent(
                        profileData.email
                      )}`,
                      {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ profileImage: base64 }),
                      }
                    );
                    if (res.ok) {
                      const data = await res.json();
                      setEditData((prev) => ({
                        ...prev,
                        profileImage: data.profileImage,
                      }));
                      onUpdateProfile({
                        ...profileData,
                        profileImage: data.profileImage,
                      });
                    } else {
                      const { showAlert } = useGlobalAlert();
                      showAlert("Failed to upload image");
                    }
                  } catch (err) {
                    const { showAlert } = useGlobalAlert();
                    showAlert("Error uploading image");
                  }
                };
                reader.readAsDataURL(file);
              }}
            />
            <button
              className="absolute bottom-2 right-2 bg-primary text-primary-foreground rounded-full p-2 shadow-medium hover:bg-primary/90 transition-colors"
              onClick={() =>
                document.getElementById("profile-image-upload")?.click()
              }
              type="button"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>
        </div>

        <Button
          onClick={() => setIsEditing(!isEditing)}
          className="absolute bottom-4 right-4 bg-background/90 text-foreground hover:bg-background shadow-medium"
          size="sm"
        >
          <Edit3 className="w-4 h-4 mr-2" />
          {isEditing ? "Cancel" : "Edit Profile"}
        </Button>
      </div>

      {/* Profile Content */}
      <div className="pt-20">
        {isEditing ? (
          <div className="space-y-4">
            <input
              value={editData.name}
              onChange={(e) =>
                setEditData({ ...editData, name: e.target.value })
              }
              className="profile-input text-2xl font-bold"
              placeholder="Full Name"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                value={editData.institution}
                onChange={(e) =>
                  setEditData({ ...editData, institution: e.target.value })
                }
                className="profile-input"
                placeholder="Institution"
              />
              <input
                value={editData.course}
                onChange={(e) =>
                  setEditData({ ...editData, course: e.target.value })
                }
                className="profile-input"
                placeholder="Course"
              />
              <input
                value={editData.email}
                onChange={(e) =>
                  setEditData({ ...editData, email: e.target.value })
                }
                className="profile-input"
                placeholder="Email"
                type="email"
              />
              <input
                value={editData.phone}
                onChange={(e) =>
                  setEditData({ ...editData, phone: e.target.value })
                }
                className="profile-input"
                placeholder="Phone Number"
              />
            </div>

            {/* Areas of Interest */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Areas of Interest
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {editData.areasOfInterest.map((area, index) => (
                  <span
                    key={index}
                    className="tag-style cursor-pointer"
                    onClick={() => removeAreaOfInterest(area)}
                  >
                    {area} ×
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  value={newArea}
                  onChange={(e) => setNewArea(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && addAreaOfInterest()}
                  className="profile-input flex-1"
                  placeholder="Add area of interest"
                />
                <Button onClick={addAreaOfInterest} type="button">
                  Add
                </Button>
              </div>
            </div>

            <textarea
              value={editData.goals}
              onChange={(e) =>
                setEditData({ ...editData, goals: e.target.value })
              }
              className="profile-input h-24 resize-none"
              placeholder="Goals"
            />
            <textarea
              value={editData.about}
              onChange={(e) =>
                setEditData({ ...editData, about: e.target.value })
              }
              className="profile-input h-32 resize-none"
              placeholder="About"
            />

            {/* Extracurriculars */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="block text-sm font-medium text-foreground">
                  Extracurriculars & Co-curriculars
                </label>
                <Button onClick={addExtracurricular} type="button" size="sm">
                  <Plus className="w-4 h-4 mr-1" />
                  Add
                </Button>
              </div>
              <div className="space-y-4">
                {editData.extracurriculars.map((extra) => (
                  <div
                    key={extra.id}
                    className="border border-violet-400 bg-violet-50 rounded-lg p-4 relative shadow-sm"
                  >
                    <Button
                      onClick={() => removeExtracurricular(extra.id)}
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute top-2 right-2"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        value={extra.title}
                        onChange={(e) =>
                          updateExtracurricular(
                            extra.id,
                            "title",
                            e.target.value
                          )
                        }
                        className="profile-input"
                        placeholder="Title"
                      />
                      <input
                        value={extra.role}
                        onChange={(e) =>
                          updateExtracurricular(
                            extra.id,
                            "role",
                            e.target.value
                          )
                        }
                        className="profile-input"
                        placeholder="Role (e.g., NSS Leader)"
                      />
                      <input
                        value={extra.year}
                        onChange={(e) =>
                          updateExtracurricular(
                            extra.id,
                            "year",
                            e.target.value
                          )
                        }
                        className="profile-input"
                        placeholder="Year"
                      />
                      <input
                        value={extra.institution}
                        onChange={(e) =>
                          updateExtracurricular(
                            extra.id,
                            "institution",
                            e.target.value
                          )
                        }
                        className="profile-input"
                        placeholder="Institution"
                      />
                      <textarea
                        value={extra.description}
                        onChange={(e) =>
                          updateExtracurricular(
                            extra.id,
                            "description",
                            e.target.value
                          )
                        }
                        className="profile-input md:col-span-2 h-20 resize-none"
                        placeholder="Description"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Button onClick={handleSave} className="w-full">
              Save Changes
            </Button>
          </div>
        ) : (
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2 text-safe">
              {profileData.name}
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-muted-foreground mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span className="text-safe">{profileData.institution}</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                <span className="text-safe">{profileData.course}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span className="text-safe">{profileData.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span className="text-safe">{profileData.phone}</span>
              </div>
            </div>

            {profileData.areasOfInterest.length > 0 && (
              <div className="mb-4">
                <h3 className="font-medium text-foreground mb-2">
                  Areas of Interest
                </h3>
                <div className="flex flex-wrap gap-2">
                  {profileData.areasOfInterest.map((area, index) => (
                    <span key={index} className="tag-style text-safe">
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {profileData.goals && (
              <div className="mb-4">
                <h3 className="font-medium text-foreground mb-2">Goals</h3>
                <p className="text-muted-foreground text-safe">{profileData.goals}</p>
              </div>
            )}

            {profileData.about && (
              <div className="mb-4">
                <h3 className="font-medium text-foreground mb-2">About</h3>
                <p className="text-muted-foreground text-safe">{profileData.about}</p>
              </div>
            )}

            {profileData.extracurriculars.length > 0 && (
              <div>
                <h3 className="font-medium text-foreground mb-3">
                  Extracurriculars & Co-curriculars
                </h3>
                <div className="space-y-4">
                  {profileData.extracurriculars.map((extra) => (
                    <div key={extra.id} className="bg-secondary rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium text-foreground text-safe">
                          {extra.title}
                        </h4>
                        <span className="text-sm text-muted-foreground text-safe">
                          {extra.year}
                        </span>
                      </div>
                      <p className="text-sm text-primary font-medium mb-1 text-safe">
                        {extra.role}
                      </p>
                      <p className="text-sm text-muted-foreground mb-2 text-safe">
                        {extra.institution}
                      </p>
                      {extra.description && (
                        <p className="text-sm text-muted-foreground text-safe">
                          {extra.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileHeader;
