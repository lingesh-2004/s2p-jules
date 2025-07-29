import { useState } from "react";
import {
  Calendar,
  Plus,
  Edit,
  ChevronDown,
  ChevronUp,
  X,
  Clock,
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

interface AvailabilitySectionProps {
  sections: Section[];
  toggleSection: (id: string) => void;
}

export const AvailabilitySection = ({
  sections,
  toggleSection,
}: AvailabilitySectionProps) => {
  const [showAvailabilityForm, setShowAvailabilityForm] = useState(false);
  const [availabilityForm, setAvailabilityForm] = useState({
    day: "",
    startTime: "",
    endTime: "",
  });

  const availability = [
    { day: "Monday", slots: ["9:00 AM - 11:00 AM", "2:00 PM - 4:00 PM"] },
    { day: "Wednesday", slots: ["10:00 AM - 12:00 PM"] },
    { day: "Friday", slots: ["1:00 PM - 3:00 PM", "4:00 PM - 6:00 PM"] },
  ];

  const handleSaveAvailability = () => {
    console.log("Saving availability:", availabilityForm);
    setShowAvailabilityForm(false);
    setAvailabilityForm({ day: "", startTime: "", endTime: "" });
  };

  const handleCancelForm = () => {
    setShowAvailabilityForm(false);
    setAvailabilityForm({ day: "", startTime: "", endTime: "" });
  };

  return (
    <Collapsible open={sections.find((s) => s.id === "availability")?.isOpen}>
      <Card className="shadow-lg border-0">
        <CollapsibleTrigger
          className="w-full"
          onClick={() => toggleSection("availability")}
        >
          <CardHeader className="hover:bg-muted/50 transition-colors">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Availability
              </div>
              {sections.find((s) => s.id === "availability")?.isOpen ? (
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
                    setShowAvailabilityForm(!showAvailabilityForm);
                  }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Availability
                </Button>
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>

              {/* Add Availability Form */}
              {showAvailabilityForm && (
                <div className="border rounded-lg p-4 bg-muted/30 space-y-4">
                  <h4 className="font-semibold">Add New Time Slot</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Day
                      </label>
                      <Select
                        value={availabilityForm.day}
                        onValueChange={(value) =>
                          setAvailabilityForm({
                            ...availabilityForm,
                            day: value,
                          })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select day" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Monday">Monday</SelectItem>
                          <SelectItem value="Tuesday">Tuesday</SelectItem>
                          <SelectItem value="Wednesday">Wednesday</SelectItem>
                          <SelectItem value="Thursday">Thursday</SelectItem>
                          <SelectItem value="Friday">Friday</SelectItem>
                          <SelectItem value="Saturday">Saturday</SelectItem>
                          <SelectItem value="Sunday">Sunday</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Start Time
                      </label>
                      <Input
                        type="time"
                        value={availabilityForm.startTime}
                        onChange={(e) =>
                          setAvailabilityForm({
                            ...availabilityForm,
                            startTime: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        End Time
                      </label>
                      <Input
                        type="time"
                        value={availabilityForm.endTime}
                        onChange={(e) =>
                          setAvailabilityForm({
                            ...availabilityForm,
                            endTime: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleSaveAvailability}>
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
                {availability.map((day, index) => (
                  <div
                    key={index}
                    className="border rounded-lg p-4 bg-background"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-lg">{day.day}</h4>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {day.slots.map((slot, idx) => (
                        <UIBadge
                          key={idx}
                          variant="outline"
                          className="bg-primary-pale text-primary-foreground"
                        >
                          <Clock className="w-3 h-3 mr-1" />
                          {slot}
                        </UIBadge>
                      ))}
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
