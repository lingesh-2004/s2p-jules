import { useState } from "react";
import {
  BookOpen,
  Plus,
  Edit,
  ChevronDown,
  ChevronUp,
  X,
  Upload,
  FileText,
  Link,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge as UIBadge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Section {
  id: string;
  isOpen: boolean;
}

interface ResourcesSectionProps {
  sections: Section[];
  toggleSection: (id: string) => void;
}

export const ResourcesSection = ({
  sections,
  toggleSection,
}: ResourcesSectionProps) => {
  const [showResourceForm, setShowResourceForm] = useState(false);
  const [resourceForm, setResourceForm] = useState({
    title: "",
    description: "",
    type: "Link",
    url: "",
    file: null as File | null,
  });

  const resources = [
    {
      title: "Data Science Interview Guide",
      type: "PDF",
      description:
        "Comprehensive guide covering technical and behavioral questions",
      url: "#",
    },
    {
      title: "My GitHub Portfolio",
      type: "Link",
      description: "Collection of my open-source projects and tutorials",
      url: "#",
    },
    {
      title: "Machine Learning Crash Course",
      type: "Video",
      description: "4-hour comprehensive course for beginners",
      url: "#",
    },
  ];

  const handleSaveResource = () => {
    console.log("Saving resource:", resourceForm);
    setShowResourceForm(false);
    setResourceForm({
      title: "",
      description: "",
      type: "Link",
      url: "",
      file: null,
    });
  };

  const handleCancelForm = () => {
    setShowResourceForm(false);
    setResourceForm({
      title: "",
      description: "",
      type: "Link",
      url: "",
      file: null,
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setResourceForm({ ...resourceForm, file });
    }
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case "PDF":
        return <FileText className="w-4 h-4" />;
      case "Link":
        return <Link className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "PDF":
        return "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300";
      case "Link":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300";
      case "Video":
        return "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300";
    }
  };

  return (
    <Collapsible open={sections.find((s) => s.id === "resources")?.isOpen}>
      <Card className="shadow-lg border-0">
        <CollapsibleTrigger
          className="w-full"
          onClick={() => toggleSection("resources")}
        >
          <CardHeader className="hover:bg-muted/50 transition-colors">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                Shared Resources
              </div>
              {sections.find((s) => s.id === "resources")?.isOpen ? (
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
                    setShowResourceForm(!showResourceForm);
                  }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Resource
                </Button>
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>

              {/* Add Resource Form */}
              {showResourceForm && (
                <div className="border rounded-lg p-4 bg-muted/30 space-y-4">
                  <h4 className="font-semibold">Add New Resource</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Title
                      </label>
                      <Input
                        placeholder="e.g., Data Science Interview Guide"
                        value={resourceForm.title}
                        onChange={(e) =>
                          setResourceForm({
                            ...resourceForm,
                            title: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Type
                      </label>
                      <Select
                        value={resourceForm.type}
                        onValueChange={(value) =>
                          setResourceForm({ ...resourceForm, type: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Link">Link</SelectItem>
                          <SelectItem value="PDF">PDF</SelectItem>
                          <SelectItem value="Video">Video</SelectItem>
                          <SelectItem value="Document">Document</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-sm font-medium mb-1 block">
                        Description
                      </label>
                      <Textarea
                        placeholder="Describe the resource..."
                        rows={3}
                        value={resourceForm.description}
                        onChange={(e) =>
                          setResourceForm({
                            ...resourceForm,
                            description: e.target.value,
                          })
                        }
                      />
                    </div>
                    {resourceForm.type === "Link" ? (
                      <div className="md:col-span-2">
                        <label className="text-sm font-medium mb-1 block">
                          URL
                        </label>
                        <Input
                          placeholder="https://example.com"
                          value={resourceForm.url}
                          onChange={(e) =>
                            setResourceForm({
                              ...resourceForm,
                              url: e.target.value,
                            })
                          }
                        />
                      </div>
                    ) : (
                      <div className="md:col-span-2">
                        <label className="text-sm font-medium mb-1 block">
                          File Upload
                        </label>
                        <div className="flex items-center gap-2">
                          <Input
                            type="file"
                            onChange={handleFileUpload}
                            className="hidden"
                            id="resource-file"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              document.getElementById("resource-file")?.click()
                            }
                          >
                            <Upload className="w-4 h-4 mr-2" />
                            Upload File
                          </Button>
                          {resourceForm.file && (
                            <span className="text-sm text-muted-foreground">
                              {resourceForm.file.name}
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleSaveResource}>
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

              <div className="space-y-3">
                {resources.map((resource, index) => (
                  <div
                    key={index}
                    className="border rounded-lg p-4 bg-background hover:bg-muted/30 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          {getResourceIcon(resource.type)}
                          <h4 className="font-semibold">{resource.title}</h4>
                          <UIBadge
                            className={getTypeColor(resource.type)}
                            variant="secondary"
                          >
                            {resource.type}
                          </UIBadge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {resource.description}
                        </p>
                        <Button variant="outline" size="sm" asChild>
                          <a
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {resource.type === "Link"
                              ? "Visit Link"
                              : "Download"}
                          </a>
                        </Button>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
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
