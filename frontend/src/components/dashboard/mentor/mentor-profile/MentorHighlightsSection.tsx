import React, { useState } from "react";
import {
  Lightbulb,
  Plus,
  X,
  Edit3,
  Calendar,
  ExternalLink,
  Award,
  Mic,
  FileText,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MentorHighlight } from "@/types/mentor";

interface MentorHighlightsSectionProps {
  highlights: MentorHighlight[];
  onUpdateHighlights: (highlights: MentorHighlight[]) => void;
  viewOnly?: boolean;
}

const MentorHighlightsSection: React.FC<MentorHighlightsSectionProps> = ({
  highlights,
  onUpdateHighlights,
  viewOnly = false,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(highlights);

  // Sync editData with highlights prop when it changes (e.g., after save or reload)
  React.useEffect(() => {
    setEditData(highlights);
  }, [highlights]);

  const addHighlight = () => {
    const newHighlight: MentorHighlight = {
      id: Date.now().toString(),
      title: "",
      description: "",
      date: new Date().toISOString().split("T")[0],
      type: "achievement",
      tags: [],
    };
    setEditData([...editData, newHighlight]);
  };

  const removeHighlight = (id: string) => {
    setEditData(editData.filter((highlight) => highlight.id !== id));
  };

  const updateHighlight = (id: string, field: string, value: any) => {
    setEditData(
      editData.map((highlight) =>
        highlight.id === id ? { ...highlight, [field]: value } : highlight
      )
    );
  };

  const addTag = (id: string, tag: string) => {
    if (tag.trim()) {
      setEditData(
        editData.map((highlight) => {
          if (highlight.id === id && !highlight.tags.includes(tag.trim())) {
            return { ...highlight, tags: [...highlight.tags, tag.trim()] };
          }
          return highlight;
        })
      );
    }
  };

  const removeTag = (id: string, tagToRemove: string) => {
    setEditData(
      editData.map((highlight) =>
        highlight.id === id
          ? {
              ...highlight,
              tags: highlight.tags.filter((tag) => tag !== tagToRemove),
            }
          : highlight
      )
    );
  };

  const handleSave = () => {
    onUpdateHighlights(editData);
    setIsEditing(false);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "speaking":
        return <Mic className="w-4 h-4" />;
      case "publication":
        return <FileText className="w-4 h-4" />;
      case "award":
        return <Trophy className="w-4 h-4" />;
      case "blog":
        return <FileText className="w-4 h-4" />;
      default:
        return <Award className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "speaking":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "publication":
        return "bg-green-100 text-green-800 border-green-200";
      case "award":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "blog":
        return "bg-purple-100 text-purple-800 border-purple-200";
      default:
        return "bg-primary/10 text-primary border-primary/20";
    }
  };

  return (
    <Card className="section-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-primary" />
            Professional Highlights
          </CardTitle>
          <Button
            onClick={() => setIsEditing(!isEditing)}
            variant="outline"
            size="sm"
          >
            <Edit3 className="w-4 h-4 mr-2" />
            {isEditing ? "Cancel" : "Edit"}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isEditing ? (
          <div className="space-y-6">
            {editData.map((highlight) => (
              <div
                key={highlight.id}
                className="border border-border rounded-lg p-4 relative"
              >
                <Button
                  onClick={() => removeHighlight(highlight.id)}
                  variant="ghost"
                  size="sm"
                  className="absolute top-2 right-2"
                >
                  <X className="w-4 h-4" />
                </Button>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <input
                    value={highlight.title}
                    onChange={(e) =>
                      updateHighlight(highlight.id, "title", e.target.value)
                    }
                    className="profile-input"
                    placeholder="Title/Achievement"
                  />
                  <div className="flex gap-2">
                    <select
                      value={highlight.type}
                      onChange={(e) =>
                        updateHighlight(highlight.id, "type", e.target.value)
                      }
                      className="profile-input"
                    >
                      <option value="achievement">Achievement</option>
                      <option value="speaking">Speaking</option>
                      <option value="publication">Publication</option>
                      <option value="award">Award</option>
                      <option value="blog">Blog/Article</option>
                    </select>
                    <input
                      value={highlight.date}
                      onChange={(e) =>
                        updateHighlight(highlight.id, "date", e.target.value)
                      }
                      className="profile-input"
                      type="date"
                    />
                  </div>
                </div>

                <textarea
                  value={highlight.description}
                  onChange={(e) =>
                    updateHighlight(highlight.id, "description", e.target.value)
                  }
                  className="profile-input h-24 resize-none mb-4"
                  placeholder="Description and impact"
                />

                <div className="mb-4">
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Tags
                  </label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {highlight.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="tag-style cursor-pointer"
                        onClick={() => removeTag(highlight.id, tag)}
                      >
                        #{tag} ×
                      </span>
                    ))}
                  </div>
                  <input
                    className="profile-input"
                    placeholder="Add tags (press Enter)"
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        addTag(highlight.id, e.currentTarget.value);
                        e.currentTarget.value = "";
                      }
                    }}
                  />
                </div>

                <input
                  value={highlight.link || ""}
                  onChange={(e) =>
                    updateHighlight(highlight.id, "link", e.target.value)
                  }
                  className="profile-input"
                  placeholder="Link (optional)"
                />
              </div>
            ))}

            <div className="flex gap-4">
              <Button
                onClick={addHighlight}
                variant="outline"
                className="flex-1"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Highlight
              </Button>
              <Button onClick={handleSave} className="flex-1">
                Save Changes
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {highlights.length > 0 ? (
              <div className="space-y-6">
                {highlights.map((highlight, index) => (
                  <div key={highlight.id} className="relative">
                    {/* Timeline indicator */}
                    <div className="flex">
                      <div className="flex flex-col items-center mr-4">
                        <div className="w-3 h-3 bg-primary rounded-full"></div>
                        {index < highlights.length - 1 && (
                          <div className="w-0.5 h-full bg-border mt-2"></div>
                        )}
                      </div>

                      <div className="flex-1 pb-8">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                          <h3 className="text-lg font-semibold text-foreground text-safe">
                            {highlight.title}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            {highlight.date
                              ? new Date(highlight.date).toLocaleDateString(
                                  "en-US",
                                  {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                  }
                                )
                              : ""}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 mb-3">
                          <Badge
                            variant="secondary"
                            className={getTypeColor(highlight.type)}
                          >
                            {getTypeIcon(highlight.type)}
                            <span className="ml-1 capitalize">
                              {highlight.type}
                            </span>
                          </Badge>
                          {highlight.link && (
                            <Button variant="ghost" size="sm" asChild>
                              <a
                                href={highlight.link}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            </Button>
                          )}
                        </div>

                        {highlight.description && (
                          <div className="mb-3">
                            <h4 className="text-sm font-medium text-foreground mb-2">
                              Description:
                            </h4>
                            <p className="text-muted-foreground leading-relaxed text-safe">
                              {highlight.description}
                            </p>
                          </div>
                        )}

                        {highlight.tags && highlight.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-2">
                            {highlight.tags.map((tag, idx) => (
                              <Badge
                                key={idx}
                                variant="outline"
                                className="text-xs text-safe"
                              >
                                #{tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Lightbulb className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No highlights added yet</p>
                <p className="text-sm">
                  Share your achievements, speaking engagements, and success
                  stories
                </p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MentorHighlightsSection;
