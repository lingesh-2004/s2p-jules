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
}

const EducationCertificatesSection: React.FC<
  EducationCertificatesSectionProps
> = ({
  educationData,
  certificates,
  onUpdateEducation,
  onUpdateCertificates,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editEducation, setEditEducation] = useState(educationData);
  const [editCertificates, setEditCertificates] = useState(certificates);
  const [newCertTitle, setNewCertTitle] = useState("");
  const [newCertIssuer, setNewCertIssuer] = useState("");
  const [newCertUrl, setNewCertUrl] = useState("");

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
    if (newCertTitle.trim() && newCertIssuer.trim()) {
      const newCert: Certificate = {
        id: Date.now().toString(),
        title: newCertTitle.trim(),
        issuer: newCertIssuer.trim(),
        issueDate: new Date().toISOString().split("T")[0],
        verificationUrl: newCertUrl.trim() || undefined,
        type: "link",
      };
      setEditCertificates([...editCertificates, newCert]);
      setNewCertTitle("");
      setNewCertIssuer("");
      setNewCertUrl("");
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
            Education & Certifications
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
        <Tabs defaultValue="education" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="education">Education</TabsTrigger>
            <TabsTrigger value="certifications">Certifications</TabsTrigger>
          </TabsList>

          <TabsContent value="education" className="space-y-4">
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
                          value={edu.grade || ""}
                          onChange={(e) =>
                            updateEducation(edu.id, "grade", e.target.value)
                          }
                          className="profile-input flex-1"
                          placeholder="Grade"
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
              <div className="space-y-4">
                {educationData.length > 0 ? (
                  educationData.map((edu) => (
                    <div
                      key={edu.id}
                      className="border-l-4 border-primary pl-4 py-2"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-foreground">
                          {edu.degree}
                        </h3>
                        <span className="text-sm text-muted-foreground">
                          {edu.year}
                        </span>
                      </div>
                      <p className="text-primary font-medium mb-1">
                        {edu.institution}
                      </p>
                      {edu.grade && (
                        <p className="text-sm text-muted-foreground mb-2">
                          {edu.grade} {edu.gradeType}
                        </p>
                      )}
                      {edu.highlights && (
                        <p className="text-sm text-muted-foreground">
                          {edu.highlights}
                        </p>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <GraduationCap className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No education records added</p>
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          <TabsContent value="certifications" className="space-y-4">
            {isEditing ? (
              <div className="space-y-4">
                <div className="border border-border rounded-lg p-4">
                  <h4 className="font-medium mb-3">Add New Certificate</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      value={newCertTitle}
                      onChange={(e) => setNewCertTitle(e.target.value)}
                      className="profile-input"
                      placeholder="Certificate Title"
                    />
                    <input
                      value={newCertIssuer}
                      onChange={(e) => setNewCertIssuer(e.target.value)}
                      className="profile-input"
                      placeholder="Issuing Organization"
                    />
                    <input
                      value={newCertUrl}
                      onChange={(e) => setNewCertUrl(e.target.value)}
                      className="profile-input md:col-span-2"
                      placeholder="Verification URL (optional)"
                    />
                  </div>
                  <Button
                    onClick={addCertificate}
                    className="mt-3 w-full"
                    disabled={!newCertTitle.trim() || !newCertIssuer.trim()}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Certificate
                  </Button>
                </div>

                <div className="space-y-3">
                  {editCertificates.map((cert) => (
                    <div
                      key={cert.id}
                      className="flex items-center justify-between p-3 border border-border rounded-lg"
                    >
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground">
                          {cert.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {cert.issuer}
                        </p>
                      </div>
                      <Button
                        onClick={() => removeCertificate(cert.id)}
                        variant="ghost"
                        size="sm"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {certificates.length > 0 ? (
                  certificates.map((cert) => (
                    <div
                      key={cert.id}
                      className="border border-border rounded-lg p-4 hover:bg-muted/30 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Award className="w-4 h-4 text-primary" />
                            <h4 className="font-semibold text-foreground">
                              {cert.title}
                            </h4>
                          </div>
                          <p className="text-primary font-medium mb-1">
                            {cert.issuer}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Issued:{" "}
                            {new Date(cert.issueDate).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "long",
                              }
                            )}
                          </p>
                          {cert.credentialId && (
                            <p className="text-xs text-muted-foreground mt-1">
                              ID: {cert.credentialId}
                            </p>
                          )}
                        </div>
                        {cert.verificationUrl && (
                          <Button variant="outline" size="sm" asChild>
                            <a
                              href={cert.verificationUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Link className="w-3 h-3 mr-1" />
                              Verify
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Award className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No certifications added</p>
                  </div>
                )}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {isEditing && (
          <div className="flex gap-4 mt-6">
            <Button onClick={handleSave} className="flex-1">
              Save Changes
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default EducationCertificatesSection;
