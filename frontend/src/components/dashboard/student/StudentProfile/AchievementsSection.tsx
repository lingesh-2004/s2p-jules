import { useGlobalAlert } from "@/components/ui/GlobalAlertDialog";
import React, { useState } from "react";

// ...existing code...
import {
  Award,
  Plus,
  Edit,
  Trash2,
  Calendar,
  Image as ImageIcon,
  ExternalLink,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Achievement } from "@/types/profile";

interface AchievementsSectionProps {
  achievementsData: Achievement[];
  onUpdateAchievements: (data: Achievement[]) => void;
}

const AchievementsSection: React.FC<AchievementsSectionProps> = ({
  achievementsData,
  onUpdateAchievements,
}) => {
  const { showAlert } = useGlobalAlert();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Achievement>>({
    type: "Award",
  });
  const [previewImg, setPreviewImg] = useState<string | null>(null);

  const handleSave = () => {
    if (editingId) {
      const updated = achievementsData.map((achievement) =>
        achievement.id === editingId
          ? ({ ...achievement, ...formData } as Achievement)
          : achievement
      );
      onUpdateAchievements(updated);
      setEditingId(null);
    } else {
      const newAchievement: Achievement = {
        id: Date.now().toString(),
        title: formData.title || "",
        description: formData.description || "",
        date: formData.date || "",
        type: formData.type || "Award",
        images: formData.images || [],
        link: formData.link,
      };
      onUpdateAchievements([...achievementsData, newAchievement]);
      setIsAdding(false);
    }
    setFormData({ type: "Award" });
  };

  const handleEdit = (achievement: Achievement) => {
    setFormData(achievement);
    setEditingId(achievement.id);
    setIsAdding(true);
  };

  const handleDelete = (id: string) => {
    onUpdateAchievements(
      achievementsData.filter((achievement) => achievement.id !== id)
    );
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({ type: "Award" });
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Hackathon":
        return "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300";
      case "Research":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300";
      case "Scholarship":
        return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300";
      case "Award":
        return "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300";
      case "Competition":
        return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-800/30 dark:text-gray-300";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Hackathon":
        return <Award className="w-4 h-4 text-orange-500 inline-block" />;
      case "Research":
        return <Award className="w-4 h-4 text-blue-500 inline-block" />;
      case "Scholarship":
        return <Award className="w-4 h-4 text-green-500 inline-block" />;
      case "Award":
        return <Award className="w-4 h-4 text-purple-500 inline-block" />;
      case "Competition":
        return <Award className="w-4 h-4 text-red-500 inline-block" />;
      default:
        return <Star className="w-4 h-4 text-yellow-500 inline-block" />;
    }
  };

  return (
    <div className="section-card">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Award className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">
              Achievements & Projects
            </h2>
            <p className="text-sm text-muted-foreground">
              Showcase your accomplishments
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setIsAdding(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Achievement
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            {isCollapsed ? "Expand" : "Collapse"}
          </Button>
        </div>
      </div>

      {!isCollapsed && (
        <div className="space-y-6">
          {/* Add/Edit Form */}
          {isAdding && (
            <div className="p-6 bg-muted/50 rounded-lg border border-border">
              <h3 className="font-medium text-foreground mb-4">
                {editingId ? "Edit Achievement" : "Add Achievement"}
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">
                      Title
                    </label>
                    <Input
                      value={formData.title || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      placeholder="Achievement title"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">
                      Type
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          type: e.target.value as Achievement["type"],
                        })
                      }
                      className="profile-input"
                    >
                      <option value="Award">Award</option>
                      <option value="Hackathon">Hackathon</option>
                      <option value="Research">Research</option>
                      <option value="Scholarship">Scholarship</option>
                      <option value="Competition">Competition</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">
                      Date
                    </label>
                    <Input
                      type="date"
                      value={formData.date || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, date: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">
                      Link (Optional)
                    </label>
                    <Input
                      value={formData.link || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, link: e.target.value })
                      }
                      placeholder="https://..."
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Description
                  </label>
                  <textarea
                    value={formData.description || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    className="profile-input h-24 resize-none"
                    placeholder="Describe your achievement..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Upload Photos or Certificates (as images)
                  </label>
                  <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
                    <ImageIcon className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground mb-2">
                      Upload images or certificates (as images)
                    </p>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      style={{ display: "none" }}
                      id="achievement-image-upload"
                      onChange={(e) => {
                        const files = Array.from(e.target.files || []);
                        if (!files.length) return;
                        const MAX_SIZE = 10 * 1024 * 1024; // 10MB
                        const tooLarge = files.filter((f) => f.size > MAX_SIZE);
                        if (tooLarge.length > 0) {
                          showAlert(
                            `Each image must be 10MB or less. The following files are too large: ${tooLarge
                              .map((f) => f.name)
                              .join(", ")}`
                          );
                          // Remove too large files
                        }
                        const validFiles = files.filter(
                          (f) => f.size <= MAX_SIZE
                        );
                        if (!validFiles.length) return;
                        const readers = validFiles.map((file) => {
                          return new Promise<string>((resolve, reject) => {
                            const reader = new FileReader();
                            reader.onload = () =>
                              resolve(reader.result as string);
                            reader.onerror = reject;
                            reader.readAsDataURL(file);
                          });
                        });
                        Promise.all(readers).then((imgs) => {
                          setFormData({
                            ...formData,
                            images: [...(formData.images || []), ...imgs],
                          });
                        });
                        // Reset input value so same file can be uploaded again if needed
                        e.target.value = "";
                      }}
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-2"
                      onClick={() =>
                        document
                          .getElementById("achievement-image-upload")
                          ?.click()
                      }
                    >
                      Upload Images
                    </Button>
                    {formData.images && formData.images.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2 justify-center">
                        {formData.images.map((img, idx) => (
                          <img
                            key={idx}
                            src={img}
                            alt="uploaded"
                            className="w-12 h-12 object-cover rounded border"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button onClick={handleSave}>
                  {editingId ? "Update" : "Add"} Achievement
                </Button>
                <Button variant="outline" onClick={handleCancel}>
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {/* Achievements Grid */}
          <div className="space-y-4">
            {achievementsData.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Award className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No achievements yet. Add your first one!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {achievementsData
                  .sort(
                    (a, b) =>
                      new Date(b.date).getTime() - new Date(a.date).getTime()
                  )
                  .map((achievement) => (
                    <div
                      key={achievement.id}
                      className="bg-card p-6 rounded-lg shadow-soft border border-violet-100 hover:shadow-[0_4px_32px_0_rgba(196,181,253,0.5)] transition-all duration-200"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-lg">
                              {getTypeIcon(achievement.type)}
                            </span>
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(
                                achievement.type
                              )} text-safe`}
                            >
                              {achievement.type}
                            </span>
                            {achievement.link && (
                              <a
                                href={achievement.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:text-primary/80"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                          <h3 className="text-lg font-semibold text-foreground mb-2 text-safe">
                            {achievement.title}
                          </h3>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                            <Calendar className="w-3 h-3" />
                            <span>
                              {new Date(achievement.date).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-3 text-safe">
                            {achievement.description}
                          </p>
                        </div>
                        <div className="flex gap-1 ml-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEdit(achievement)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(achievement.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Images Preview */}
                      {achievement.images?.length > 0 && (
                        <div className="border-t border-border pt-4">
                          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                            <span className="flex items-center gap-1">
                              <ImageIcon className="w-3 h-3" />
                              {achievement.images.length} images
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2 justify-center">
                            {achievement.images.map((img, idx) => (
                              <img
                                key={idx}
                                src={img}
                                alt="uploaded"
                                className="w-16 h-16 object-cover rounded border cursor-pointer"
                                onClick={() => setPreviewImg(img)}
                              />
                            ))}
                          </div>
                          {/* Image Preview Modal */}
                          {previewImg && (
                            <div
                              className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
                              onClick={() => setPreviewImg(null)}
                            >
                              <div
                                className="relative bg-transparent"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <img
                                  src={previewImg}
                                  alt="preview"
                                  className="max-w-[90vw] max-h-[80vh] rounded shadow-lg border-2 border-white"
                                />
                                <button
                                  className="absolute top-2 right-2 bg-white/80 hover:bg-white text-black rounded-full p-1 shadow"
                                  onClick={() => setPreviewImg(null)}
                                  aria-label="Close preview"
                                >
                                  ×
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AchievementsSection;
