import { useState } from "react";
import { Briefcase, Plus, Edit, ChevronDown, ChevronUp, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../../ui/card";
import { Button } from "../../../ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../../ui/collapsible";
import { Input } from "../../../ui/input";
import { Textarea } from "../../../ui/textarea";

interface Section {
  id: string;
  isOpen: boolean;
}

interface ExperienceSectionProps {
  sections: Section[];
  toggleSection: (id: string) => void;
}

export const ExperienceSection = ({
  sections,
  toggleSection,
}: ExperienceSectionProps) => {
  const [showExperienceForm, setShowExperienceForm] = useState(false);
  const [experienceForm, setExperienceForm] = useState({
    position: "",
    company: "",
    startDate: "",
    endDate: "",
    responsibilities: "",
  });

  const experiences = [
    {
      position: "Senior Data Scientist",
      company: "TechCorp Inc.",
      duration: "2021 - Present",
      responsibilities: [
        "Lead ML initiatives for recommendation systems",
        "Mentor junior data scientists and interns",
        "Collaborate with product teams on data-driven features",
      ],
    },
    {
      position: "Data Scientist",
      company: "StartupXYZ",
      duration: "2019 - 2021",
      responsibilities: [
        "Built predictive models for customer analytics",
        "Established data science best practices",
        "Presented insights to executive leadership",
      ],
    },
  ];

  const handleSaveExperience = () => {
    console.log("Saving experience:", experienceForm);
    setShowExperienceForm(false);
    setExperienceForm({
      position: "",
      company: "",
      startDate: "",
      endDate: "",
      responsibilities: "",
    });
  };

  const handleCancelForm = () => {
    setShowExperienceForm(false);
    setExperienceForm({
      position: "",
      company: "",
      startDate: "",
      endDate: "",
      responsibilities: "",
    });
  };

  return (
    <Collapsible open={sections.find((s) => s.id === "experience")?.isOpen}>
      <Card className="shadow-lg border-0">
        <CollapsibleTrigger
          className="w-full"
          onClick={() => toggleSection("experience")}
        >
          <CardHeader className="hover:bg-muted/50 transition-colors">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-primary" />
                Professional Experience
              </div>
              {sections.find((s) => s.id === "experience")?.isOpen ? (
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
                    setShowExperienceForm(!showExperienceForm);
                  }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Experience
                </Button>
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>

              {/* Add Experience Form */}
              {showExperienceForm && (
                <div className="border rounded-lg p-4 bg-muted/30 space-y-4">
                  <h4 className="font-semibold">Add New Experience</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Position
                      </label>
                      <Input
                        placeholder="e.g., Senior Data Scientist"
                        value={experienceForm.position}
                        onChange={(e) =>
                          setExperienceForm({
                            ...experienceForm,
                            position: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Company
                      </label>
                      <Input
                        placeholder="e.g., TechCorp Inc."
                        value={experienceForm.company}
                        onChange={(e) =>
                          setExperienceForm({
                            ...experienceForm,
                            company: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Start Date
                      </label>
                      <Input
                        type="date"
                        value={experienceForm.startDate}
                        onChange={(e) =>
                          setExperienceForm({
                            ...experienceForm,
                            startDate: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        End Date
                      </label>
                      <Input
                        type="date"
                        value={experienceForm.endDate}
                        onChange={(e) =>
                          setExperienceForm({
                            ...experienceForm,
                            endDate: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-sm font-medium mb-1 block">
                        Key Responsibilities
                      </label>
                      <Textarea
                        placeholder="Describe your key responsibilities and achievements..."
                        rows={4}
                        value={experienceForm.responsibilities}
                        onChange={(e) =>
                          setExperienceForm({
                            ...experienceForm,
                            responsibilities: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleSaveExperience}>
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
                {experiences.map((exp, index) => (
                  <div
                    key={index}
                    className="border rounded-lg p-4 bg-background"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold text-lg">
                          {exp.position}
                        </h4>
                        <p className="text-primary font-medium">
                          {exp.company}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {exp.duration}
                        </p>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="w-2 h-2 bg-primary rounded-full mr-2 mt-2 flex-shrink-0" />
                          {resp}
                        </li>
                      ))}
                    </ul>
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
