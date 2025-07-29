import { useState } from "react";
import { Users, Plus, Edit, ChevronDown, ChevronUp, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../../ui/card";
import { Button } from "../../../ui/button";
import { Badge as UIBadge } from "../../../ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../../ui/collapsible";
import { Input } from "../../../ui/input";

interface Section {
  id: string;
  isOpen: boolean;
}

interface FocusAreasSectionProps {
  sections: Section[];
  toggleSection: (id: string) => void;
}

export const FocusAreasSection = ({
  sections,
  toggleSection,
}: FocusAreasSectionProps) => {
  const [showFocusForm, setShowFocusForm] = useState(false);
  const [focusForm, setFocusForm] = useState({ area: "" });

  const focusAreas = [
    "Data Science",
    "Machine Learning",
    "Career Guidance",
    "Technical Writing",
    "Public Speaking",
    "Leadership",
    "Product Management",
    "Startups",
  ];

  const handleSaveFocus = () => {
    console.log("Saving focus area:", focusForm);
    setShowFocusForm(false);
    setFocusForm({ area: "" });
  };

  const handleCancelForm = () => {
    setShowFocusForm(false);
    setFocusForm({ area: "" });
  };

  return (
    <Collapsible open={sections.find((s) => s.id === "focus")?.isOpen}>
      <Card className="shadow-lg border-0">
        <CollapsibleTrigger
          className="w-full"
          onClick={() => toggleSection("focus")}
        >
          <CardHeader className="hover:bg-muted/50 transition-colors">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Mentorship Focus Areas
              </div>
              {sections.find((s) => s.id === "focus")?.isOpen ? (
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
                    setShowFocusForm(!showFocusForm);
                  }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Focus Area
                </Button>
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>

              {/* Add Focus Area Form */}
              {showFocusForm && (
                <div className="border rounded-lg p-4 bg-muted/30 space-y-4">
                  <h4 className="font-semibold">Add New Focus Area</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Focus Area
                      </label>
                      <Input
                        placeholder="e.g., Machine Learning, Career Guidance"
                        value={focusForm.area}
                        onChange={(e) =>
                          setFocusForm({ ...focusForm, area: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleSaveFocus}>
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

              <div className="flex flex-wrap gap-2">
                {focusAreas.map((area, index) => (
                  <UIBadge
                    key={index}
                    variant="secondary"
                    className="bg-primary-pale text-primary-foreground hover:bg-primary/20 cursor-pointer transition-colors"
                  >
                    #{area}
                  </UIBadge>
                ))}
              </div>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
};
