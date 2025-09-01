import React, { useState } from "react";
import {
  GraduationCap,
  Award,
  Plus,
  X,
  Edit3,
  Upload,
  Link,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Education, Certificate } from "@/types/mentor";

interface EducationCertificatesSectionProps {
  educationData: Education[];
  certificates: Certificate[];
  onUpdateEducation: (education: Education[]) => void;
  onUpdateCertificates: (certificates: Certificate[]) => void;
  viewOnly?: boolean;
}

const EducationCertificatesSection: React.FC<
  EducationCertificatesSectionProps
> = ({
  educationData,
  certificates,
  onUpdateEducation,
  onUpdateCertificates,
  viewOnly = false,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editEducation, setEditEducation] = useState(educationData);
  const [editCertificates, setEditCertificates] = useState(certificates);

  // Always sync local editEducation with educationData prop
  React.useEffect(() => {
    setEditEducation(educationData);
  }, [educationData]);
  const [newCertTitle, setNewCertTitle] = useState("");
  const [newCertIssuer, setNewCertIssuer] = useState("");
  const [newCertFile, setNewCertFile] = useState<File | null>(null);
  const [newCertFileBase64, setNewCertFileBase64] = useState<string>("");

  const addEducation = () => {
    const newEdu: Education = {
      id: Date.now().toString(),
      degree: "",
      institution: "",
      year: "",
      grade: "",
      gradeType: "CGPA",
    };
    setEditEducation([...editEducation, newEdu]);
  };

  const removeEducation = (id: string) => {
    setEditEducation(editEducation.filter((edu) => edu.id !== id));
  };

  const updateEducation = (id: string, field: string, value: any) => {
    setEditEducation(
      editEducation.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    );
  };

  const addCertificate = () => {
    if (newCertTitle.trim() && newCertIssuer.trim() && newCertFileBase64) {
      const newCert: Certificate = {
        id: Date.now().toString(),
        title: newCertTitle.trim(),
        issuer: newCertIssuer.trim(),
        issueDate: new Date().toISOString().split("T")[0],
        fileBase64: newCertFileBase64,
        type: "file",
      };
      setEditCertificates([...editCertificates, newCert]);
      setNewCertTitle("");
      setNewCertIssuer("");
      setNewCertFile(null);
      setNewCertFileBase64("");
    }
  };

  const removeCertificate = (id: string) => {
    setEditCertificates(editCertificates.filter((cert) => cert.id !== id));
  };

  const handleSave = () => {
    onUpdateEducation(editEducation);
    onUpdateCertificates(editCertificates);
    setIsEditing(false);
  };

  return (
    <Card className="section-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-primary" />
            Education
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
        <div className="space-y-4">
          {isEditing ? (
            <div className="space-y-4">
              {editEducation.map((edu) => (
                <div
                  key={edu.id}
                  className="border border-border rounded-lg p-4 relative"
                >
                  <Button
                    onClick={() => removeEducation(edu.id)}
                    variant="ghost"
                    size="sm"
                    className="absolute top-2 right-2"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      value={edu.degree}
                      onChange={(e) =>
                        updateEducation(edu.id, "degree", e.target.value)
                      }
                      className="profile-input"
                      placeholder="Degree/Qualification"
                    />
                    <input
                      value={edu.institution}
                      onChange={(e) =>
                        updateEducation(edu.id, "institution", e.target.value)
                      }
                      className="profile-input"
                      placeholder="Institution"
                    />
                    <input
                      value={edu.year}
                      onChange={(e) =>
                        updateEducation(edu.id, "year", e.target.value)
                      }
                      className="profile-input"
                      placeholder="Graduation Year"
                    />
                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={
                          typeof edu.grade === "number"
                            ? edu.grade
                            : edu.grade || ""
                        }
                        onChange={(e) => {
                          const val = e.target.value;
                          updateEducation(edu.id, "grade", val);
                        }}
                        className="profile-input flex-1"
                        placeholder="CGPA"
                        step="0.01"
                        min="0"
                        max="10"
                      />
                      <select
                        value={edu.gradeType || "CGPA"}
                        onChange={(e) =>
                          updateEducation(edu.id, "gradeType", e.target.value)
                        }
                        className="profile-input"
                      >
                        <option value="CGPA">CGPA</option>
                        <option value="GPA">GPA</option>
                        <option value="Percentage">Percentage</option>
                      </select>
                    </div>
                    <textarea
                      value={edu.highlights || ""}
                      onChange={(e) =>
                        updateEducation(edu.id, "highlights", e.target.value)
                      }
                      className="profile-input md:col-span-2 h-20 resize-none"
                      placeholder="Highlights, achievements, or relevant coursework"
                    />
                  </div>
                </div>
              ))}
              <Button
                onClick={addEducation}
                variant="outline"
                className="w-full"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Education
              </Button>
            </div>
          ) : (
            <div className="relative">
              {editEducation.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-32">
                  <GraduationCap className="w-8 h-8 text-muted-foreground mb-2" />
                  <p>No education added</p>
                </div>
              ) : (
                <ol className="border-l-2 border-primary/30 ml-4">
                  {editEducation.map((edu, idx) => (
                    <li key={edu.id} className="mb-8 ml-4 relative">
                      <span className="absolute -left-7 top-2 w-4 h-4 bg-primary rounded-full shadow" />
                      <div className="bg-card p-4 rounded-lg shadow-md">
                        <div className="font-semibold text-lg mb-1">
                          {edu.degree}
                        </div>
                        <div className="text-sm text-muted-foreground mb-1">
                          {edu.institution}
                        </div>
                        <div className="text-sm text-muted-foreground mb-1">
                          Year: {edu.year}
                        </div>
                        <div className="text-sm text-muted-foreground mb-1">
                          {edu.gradeType || "CGPA"}: {edu.grade || "-"}
                        </div>
                        {edu.highlights && (
                          <div className="text-sm mt-2">{edu.highlights}</div>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}
          {isEditing && (
            <div className="flex gap-4 mt-6">
              <Button onClick={handleSave} className="flex-1">
                Save Changes
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default EducationCertificatesSection;
