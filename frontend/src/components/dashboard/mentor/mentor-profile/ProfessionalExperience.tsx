import React, { useState } from "react";
import { Briefcase, Plus, X, Edit3, Calendar, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProfessionalExperience } from "@/types/mentor";

interface ProfessionalExperienceSectionProps {
  experienceData: ProfessionalExperience[];
  onUpdateExperience: (experience: ProfessionalExperience[]) => void;
  viewOnly?: boolean;
}

const ProfessionalExperienceSection: React.FC<
  ProfessionalExperienceSectionProps
> = ({ experienceData, onUpdateExperience, viewOnly = false }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(experienceData);

  // Always sync local editData with experienceData prop
  React.useEffect(() => {
    setEditData(experienceData);
  }, [experienceData]);

  // Hide add/edit logic if viewOnly
  const addExperience = () => {
    if (viewOnly) return;
    const newExp: ProfessionalExperience = {
      id: Date.now().toString(),
      position: "",
      company: "",
      startDate: "",
      endDate: "",
      current: false,
      responsibilities: [""],
      achievements: [],
    };
    setEditData([...editData, newExp]);
  };

  const removeExperience = (id: string) => {
    setEditData(editData.filter((exp) => exp.id !== id));
  };

  const updateExperience = (id: string, field: string, value: any) => {
    setEditData(
      editData.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp))
    );
  };

  const addResponsibility = (id: string) => {
    setEditData(
      editData.map((exp) =>
        exp.id === id
          ? { ...exp, responsibilities: [...exp.responsibilities, ""] }
          : exp
      )
    );
  };

  const updateResponsibility = (id: string, index: number, value: string) => {
    setEditData(
      editData.map((exp) => {
        if (exp.id === id) {
          const newResponsibilities = [...exp.responsibilities];
          newResponsibilities[index] = value;
          return { ...exp, responsibilities: newResponsibilities };
        }
        return exp;
      })
    );
  };

  const removeResponsibility = (id: string, index: number) => {
    setEditData(
      editData.map((exp) => {
        if (exp.id === id) {
          return {
            ...exp,
            responsibilities: exp.responsibilities.filter(
              (_, i) => i !== index
            ),
          };
        }
        return exp;
      })
    );
  };

  const handleSave = () => {
    onUpdateExperience(editData);
    setIsEditing(false);
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };

  return (
    <Card className="section-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-primary" />
            Professional Experience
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
            {editData.map((exp) => (
              <div
                key={exp.id}
                className="border border-border rounded-lg p-4 relative"
              >
                <Button
                  onClick={() => removeExperience(exp.id)}
                  variant="ghost"
                  size="sm"
                  className="absolute top-2 right-2"
                >
                  <X className="w-4 h-4" />
                </Button>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <input
                    value={exp.position}
                    onChange={(e) =>
                      updateExperience(exp.id, "position", e.target.value)
                    }
                    className="profile-input"
                    placeholder="Position/Title"
                  />
                  <input
                    value={exp.company}
                    onChange={(e) =>
                      updateExperience(exp.id, "company", e.target.value)
                    }
                    className="profile-input"
                    placeholder="Company/Organization"
                  />
                  <input
                    value={exp.startDate}
                    onChange={(e) =>
                      updateExperience(exp.id, "startDate", e.target.value)
                    }
                    className="profile-input"
                    type="month"
                    placeholder="Start Date"
                  />
                  <div className="flex items-center gap-2">
                    <input
                      value={exp.current ? "" : exp.endDate}
                      onChange={(e) =>
                        updateExperience(exp.id, "endDate", e.target.value)
                      }
                      className="profile-input flex-1"
                      type="month"
                      placeholder="End Date"
                      disabled={exp.current}
                    />
                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={exp.current}
                        onChange={(e) =>
                          updateExperience(exp.id, "current", e.target.checked)
                        }
                      />
                      Current
                    </label>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium">
                      Key Responsibilities
                    </label>
                    <Button
                      onClick={() => addResponsibility(exp.id)}
                      size="sm"
                      variant="outline"
                    >
                      <Plus className="w-3 h-3 mr-1" />
                      Add
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {exp.responsibilities.map((resp, index) => (
                      <div key={index} className="flex gap-2">
                        <input
                          value={resp}
                          onChange={(e) =>
                            updateResponsibility(exp.id, index, e.target.value)
                          }
                          className="profile-input flex-1"
                          placeholder="Responsibility description"
                        />
                        <Button
                          onClick={() => removeResponsibility(exp.id, index)}
                          size="sm"
                          variant="ghost"
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            <div className="flex gap-4">
              <Button
                onClick={addExperience}
                variant="outline"
                className="flex-1"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Experience
              </Button>
              <Button onClick={handleSave} className="flex-1">
                Save Changes
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {experienceData.length > 0 ? (
              <div className="space-y-6">
                {experienceData.map((exp, index) => (
                  <div key={exp.id} className="relative">
                    {/* Timeline indicator */}
                    <div className="flex">
                      <div className="flex flex-col items-center mr-4">
                        <div className="w-3 h-3 bg-primary rounded-full"></div>
                        {index < experienceData.length - 1 && (
                          <div className="w-0.5 h-full bg-border mt-2"></div>
                        )}
                      </div>

                      <div className="flex-1 pb-8">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                          <h3 className="text-lg font-semibold text-foreground text-safe">
                            {exp.position}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            {formatDate(exp.startDate)} -{" "}
                            {exp.current ? "Present" : formatDate(exp.endDate)}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 mb-3">
                          <Building className="w-4 h-4 text-muted-foreground" />
                          <span className="text-primary font-medium text-safe">
                            {exp.company}
                          </span>
                          {exp.current && (
                            <Badge
                              variant="secondary"
                              className="bg-primary/10 text-primary"
                            >
                              Current
                            </Badge>
                          )}
                        </div>

                        {exp.responsibilities.length > 0 &&
                          exp.responsibilities[0] && (
                            <div className="mb-3">
                              <h4 className="text-sm font-medium text-foreground mb-2">
                                Key Responsibilities:
                              </h4>
                              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                                {exp.responsibilities
                                  .filter((resp) => resp.trim())
                                  .map((resp, idx) => (
                                    <li key={idx} className="text-safe">{resp}</li>
                                  ))}
                              </ul>
                            </div>
                          )}

                        {exp.achievements && exp.achievements.length > 0 && (
                          <div>
                            <h4 className="text-sm font-medium text-foreground mb-2">
                              Key Achievements:
                            </h4>
                            <ul className="list-disc list-inside space-y-1 text-sm text-primary">
                              {exp.achievements.map((achievement, idx) => (
                                <li key={idx} className="text-safe">{achievement}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Briefcase className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No professional experience added yet</p>
                <p className="text-sm">
                  Share your career journey to inspire mentees
                </p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProfessionalExperienceSection;
