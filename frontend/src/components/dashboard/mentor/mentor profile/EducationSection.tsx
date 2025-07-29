import { useState } from "react";
import {
  GraduationCap,
  Plus,
  Edit,
  ChevronDown,
  ChevronUp,
  X,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../../ui/card";
import { Button } from "../../../ui/button";
import { Badge as UIBadge } from "../../../ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../../ui/collapsible";
import { Input } from "../../../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../ui/select";

interface Section {
  id: string;
  isOpen: boolean;
}

interface EducationSectionProps {
  sections: Section[];
  toggleSection: (id: string) => void;
}

export const EducationSection = ({
  sections,
  toggleSection,
}: EducationSectionProps) => {
  const [showEducationForm, setShowEducationForm] = useState(false);
  const [educationForm, setEducationForm] = useState({
    degree: "",
    institution: "",
    year: "",
    cgpa: "",
    type: "degree",
  });

  const education = [
    {
      degree: "Ph.D. in Computer Science",
      institution: "Stanford University",
      year: "2019",
      type: "degree",
    },
    {
      degree: "AWS Certified Machine Learning Specialist",
      institution: "Amazon Web Services",
      year: "2022",
      type: "certification",
    },
    {
      degree: "Google Cloud Professional Data Engineer",
      institution: "Google",
      year: "2021",
      type: "certification",
    },
  ];

  const handleSaveEducation = () => {
    console.log("Saving education:", educationForm);
    setShowEducationForm(false);
    setEducationForm({
      degree: "",
      institution: "",
      year: "",
      cgpa: "",
      type: "degree",
    });
  };

  const handleCancelForm = () => {
    setShowEducationForm(false);
    setEducationForm({
      degree: "",
      institution: "",
      year: "",
      cgpa: "",
      type: "degree",
    });
  };

  return (
    <Collapsible open={sections.find((s) => s.id === "education")?.isOpen}>
      <Card className="shadow-lg border-0">
        <CollapsibleTrigger
          className="w-full"
          onClick={() => toggleSection("education")}
        >
          <CardHeader className="hover:bg-muted/50 transition-colors">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-primary" />
                Education & Certifications
              </div>
              {sections.find((s) => s.id === "education")?.isOpen ? (
                <ChevronUp className="w-5 h-5" />
              ) : (
                <ChevronDown className="w-5 h-5" />
              )}
            </CardTitle>
          </CardHeader>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowEducationForm(!showEducationForm);
                  }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Education
                </Button>
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>

              {/* Add Education Form */}
              {showEducationForm && (
                <div className="border rounded-lg p-4 bg-muted/30 space-y-4">
                  <h4 className="font-semibold">
                    Add New Education/Certification
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Type
                      </label>
                      <Select
                        value={educationForm.type}
                        onValueChange={(value) =>
                          setEducationForm({ ...educationForm, type: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="degree">Degree</SelectItem>
                          <SelectItem value="certification">
                            Certification
                          </SelectItem>
                          <SelectItem value="course">Course</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        {educationForm.type === "degree" ? "Degree" : "Title"}
                      </label>
                      <Input
                        placeholder={
                          educationForm.type === "degree"
                            ? "e.g., Ph.D. in Computer Science"
                            : "e.g., AWS Certified ML Specialist"
                        }
                        value={educationForm.degree}
                        onChange={(e) =>
                          setEducationForm({
                            ...educationForm,
                            degree: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Institution
                      </label>
                      <Input
                        placeholder="e.g., Stanford University"
                        value={educationForm.institution}
                        onChange={(e) =>
                          setEducationForm({
                            ...educationForm,
                            institution: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Year
                      </label>
                      <Input
                        placeholder="e.g., 2019"
                        value={educationForm.year}
                        onChange={(e) =>
                          setEducationForm({
                            ...educationForm,
                            year: e.target.value,
                          })
                        }
                      />
                    </div>
                    {educationForm.type === "degree" && (
                      <div>
                        <label className="text-sm font-medium mb-1 block">
                          CGPA (Optional)
                        </label>
                        <Input
                          placeholder="e.g., 3.8"
                          value={educationForm.cgpa}
                          onChange={(e) =>
                            setEducationForm({
                              ...educationForm,
                              cgpa: e.target.value,
                            })
                          }
                        />
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleSaveEducation}>
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleCancelForm}
                    >
                      <X className="w-4 h-4 mr-1" />
                      Cancel
                    </Button>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                {education.map((edu, index) => (
                  <div
                    key={index}
                    className="flex items-start justify-between p-4 border rounded-lg bg-background"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold">{edu.degree}</h4>
                        <UIBadge
                          variant={
                            edu.type === "degree" ? "default" : "secondary"
                          }
                          className="text-xs"
                        >
                          {edu.type}
                        </UIBadge>
                      </div>
                      <p className="text-primary font-medium">
                        {edu.institution}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {edu.year}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
};
