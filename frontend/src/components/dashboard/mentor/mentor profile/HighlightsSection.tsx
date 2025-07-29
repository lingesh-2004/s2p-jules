import { useState } from "react";
import {
  Star,
  Plus,
  Edit,
  ChevronDown,
  ChevronUp,
  X,
  Upload,
  Trash2,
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
import { Textarea } from "../../../ui/textarea";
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

interface HighlightsSectionProps {
  sections: Section[];
  toggleSection: (id: string) => void;
}

export const HighlightsSection = ({
  sections,
  toggleSection,
}: HighlightsSectionProps) => {
  const [showHighlightForm, setShowHighlightForm] = useState(false);
  const [highlightForm, setHighlightForm] = useState({
    title: "",
    description: "",
    type: "Achievement",
    date: "",
    tags: "",
    image: null as File | null,
  });

  const highlights = [
    {
      id: 1,
      title: "Keynote at Data Science Conference 2023",
      description:
        "Spoke about the future of AI in healthcare to 500+ attendees",
      type: "Achievement",
      date: "2023-09-15",
      image: null,
      tags: ["Speaking", "AI", "Healthcare"],
    },
    {
      id: 2,
      title: "Mentored 15+ Students to Tech Careers",
      description:
        "Successfully guided students from bootcamps to full-time positions",
      type: "Award",
      date: "2023-06-20",
      image: null,
      tags: ["Mentoring", "Career", "Success"],
    },
    {
      id: 3,
      title: "Published Research Paper on ML Ethics",
      description:
        "Co-authored a paper on ethical considerations in machine learning algorithms",
      type: "Casual Post",
      date: "2023-03-10",
      image: null,
      tags: ["Research", "Ethics", "ML"],
    },
  ];

  const handleSaveHighlight = () => {
    console.log("Saving highlight:", highlightForm);
    setShowHighlightForm(false);
    setHighlightForm({
      title: "",
      description: "",
      type: "Achievement",
      date: "",
      tags: "",
      image: null,
    });
  };

  const handleCancelForm = () => {
    setShowHighlightForm(false);
    setHighlightForm({
      title: "",
      description: "",
      type: "Achievement",
      date: "",
      tags: "",
      image: null,
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setHighlightForm({ ...highlightForm, image: file });
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Achievement":
        return "bg-success text-success-foreground";
      case "Award":
        return "bg-warning text-warning-foreground";
      case "Casual Post":
        return "bg-info text-info-foreground";
      default:
        return "bg-secondary text-secondary-foreground";
    }
  };

  return (
    <Collapsible open={sections.find((s) => s.id === "highlights")?.isOpen}>
      <Card className="shadow-lg border-0">
        <CollapsibleTrigger
          className="w-full"
          onClick={() => toggleSection("highlights")}
        >
          <CardHeader className="hover:bg-muted/50 transition-colors">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-primary" />
                Mentor Highlights
              </div>
              {sections.find((s) => s.id === "highlights")?.isOpen ? (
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
                    setShowHighlightForm(!showHighlightForm);
                  }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Highlight
                </Button>
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>

              {/* Add Highlight Form */}
              {showHighlightForm && (
                <div className="border rounded-lg p-4 bg-muted/30 space-y-4">
                  <h4 className="font-semibold">Add New Highlight</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Title
                      </label>
                      <Input
                        placeholder="e.g., Keynote at Conference"
                        value={highlightForm.title}
                        onChange={(e) =>
                          setHighlightForm({
                            ...highlightForm,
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
                        value={highlightForm.type}
                        onValueChange={(value) =>
                          setHighlightForm({ ...highlightForm, type: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Achievement">
                            Achievement
                          </SelectItem>
                          <SelectItem value="Award">Award</SelectItem>
                          <SelectItem value="Casual Post">
                            Casual Post
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Date
                      </label>
                      <Input
                        type="date"
                        value={highlightForm.date}
                        onChange={(e) =>
                          setHighlightForm({
                            ...highlightForm,
                            date: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Tags (comma-separated)
                      </label>
                      <Input
                        placeholder="e.g., Speaking, AI, Healthcare"
                        value={highlightForm.tags}
                        onChange={(e) =>
                          setHighlightForm({
                            ...highlightForm,
                            tags: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-sm font-medium mb-1 block">
                        Description
                      </label>
                      <Textarea
                        placeholder="Describe your highlight..."
                        rows={3}
                        value={highlightForm.description}
                        onChange={(e) =>
                          setHighlightForm({
                            ...highlightForm,
                            description: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-sm font-medium mb-1 block">
                        Image (Optional)
                      </label>
                      <div className="flex items-center gap-2">
                        <Input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                          id="highlight-image"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            document.getElementById("highlight-image")?.click()
                          }
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Upload Image
                        </Button>
                        {highlightForm.image && (
                          <span className="text-sm text-muted-foreground">
                            {highlightForm.image.name}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleSaveHighlight}>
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

              {/* Highlights Grid - Post-style Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {highlights.map((highlight) => (
                  <Card
                    key={highlight.id}
                    className="p-4 border shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="space-y-3">
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg leading-tight">
                            {highlight.title}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <UIBadge
                              className={getTypeColor(highlight.type)}
                              variant="secondary"
                            >
                              {highlight.type}
                            </UIBadge>
                            <span className="text-sm text-muted-foreground">
                              {new Date(highlight.date).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {highlight.description}
                      </p>

                      {/* Tags */}
                      {highlight.tags && highlight.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {highlight.tags.map((tag, index) => (
                            <UIBadge
                              key={index}
                              variant="outline"
                              className="text-xs"
                            >
                              #{tag}
                            </UIBadge>
                          ))}
                        </div>
                      )}

                      {/* Image placeholder if exists */}
                      {highlight.image && (
                        <div className="w-full h-32 bg-muted rounded-lg flex items-center justify-center">
                          <span className="text-muted-foreground text-sm">
                            Image
                          </span>
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
};
