import { Check } from "lucide-react";
import React from "react";
import {
  CheckCircle,
  Circle,
  Award,
  Star,
  Users,
  Calendar,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { MentorData } from "@/types/mentor";

interface MentorProfileProgressProps {
  mentorData: MentorData;
  experienceCount: number;
  certificatesCount: number;
  highlightsCount: number;
  // ...existing code...
}

const MentorProfileProgress: React.FC<MentorProfileProgressProps> = ({
  mentorData,
  experienceCount,
  certificatesCount,
  highlightsCount,
  // ...existing code...
}) => {
  const checklist = [
    {
      id: "profile",
      label: "Profile Picture",
      completed: !!mentorData.profileImage,
      points: 10,
    },
    {
      id: "bio",
      label: "Professional Bio",
      completed: !!mentorData.bio && mentorData.bio.length > 50,
      points: 15,
    },
    {
      id: "experience",
      label: "Work Experience",
      completed: experienceCount > 0,
      points: 20,
    },
    {
      id: "expertise",
      label: "Expertise Areas",
      completed: mentorData.expertise.length >= 3,
      points: 15,
    },
    {
      id: "mentorship",
      label: "Mentorship Focus",
      completed: mentorData.mentorshipAreas.length >= 2,
      points: 15,
    },
    {
      id: "certificates",
      label: "Certifications",
      completed: certificatesCount > 0,
      points: 10,
    },
    {
      id: "highlights",
      label: "Professional Highlights",
      completed: highlightsCount > 0,
      points: 10,
    },
    {
      // ...existing code...
      points: 5,
    },
  ];

  const completedItems = checklist.filter((item) => item.completed);
  const totalPoints = checklist.reduce((sum, item) => sum + item.points, 0);
  const earnedPoints = completedItems.reduce(
    (sum, item) => sum + item.points,
    0
  );
  const completionPercentage = Math.round((earnedPoints / totalPoints) * 100);

  const getMotivationalMessage = () => {
    if (completionPercentage >= 90) {
      return (
        <span className="flex items-center gap-2">
          Outstanding mentor profile! Ready to inspire mentees!{" "}
          <Star className="w-4 h-4 text-yellow-500 inline-block" />
        </span>
      );
    } else if (completionPercentage >= 70) {
      return (
        <span className="flex items-center gap-2">
          Excellent progress! Almost a complete mentor profile{" "}
          <Award className="w-4 h-4 text-green-500 inline-block" />
        </span>
      );
    } else if (completionPercentage >= 50) {
      return (
        <span className="flex items-center gap-2">
          Good foundation! Keep building your mentor presence{" "}
          <Award className="w-4 h-4 text-blue-500 inline-block" />
        </span>
      );
    } else {
      return (
        <span className="flex items-center gap-2">
          Welcome! Let's create an inspiring mentor profile{" "}
          <Users className="w-4 h-4 text-s2p-primary inline-block" />
        </span>
      );
    }
  };

  const getTrustLevel = () => {
    if (completionPercentage >= 90 && mentorData.yearsOfExperience >= 10)
      return "platinum";
    if (completionPercentage >= 80 && mentorData.yearsOfExperience >= 5)
      return "gold";
    if (completionPercentage >= 60) return "silver";
    return "bronze";
  };

  const trustLevel = getTrustLevel();

  return (
    <div className="section-card">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
          <Users className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-foreground">Mentor Profile</h2>
          <p className="text-sm text-muted-foreground">
            {completionPercentage}% Complete
          </p>
        </div>
      </div>

      {/* Trust Badge */}
      <div className="mb-6 p-4 rounded-lg bg-gradient-secondary">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">
            Trust Level
          </span>
          <Badge
            variant="secondary"
            className={`
            ${
              trustLevel === "platinum"
                ? "bg-purple-100 text-purple-800 border-purple-200"
                : ""
            }
            ${
              trustLevel === "gold"
                ? "bg-amber-100 text-amber-800 border-amber-200"
                : ""
            }
            ${
              trustLevel === "silver"
                ? "bg-gray-100 text-gray-800 border-gray-200"
                : ""
            }
            ${
              trustLevel === "bronze"
                ? "bg-orange-100 text-orange-800 border-orange-200"
                : ""
            }
          `}
          >
            <Award className="w-3 h-3 mr-1" />
            {trustLevel.toUpperCase()}
          </Badge>
        </div>
        <div className="text-xs text-muted-foreground">
          {mentorData.yearsOfExperience} years • {certificatesCount}{" "}
          certifications
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-foreground">
            Completion
          </span>
          <span className="text-sm text-muted-foreground">
            {earnedPoints}/{totalPoints} points
          </span>
        </div>
        <Progress value={completionPercentage} className="h-3 bg-secondary" />
      </div>

      {/* Motivational Message */}
      <div className="bg-gradient-secondary p-4 rounded-lg mb-6">
        <div className="flex items-center gap-2">
          <Star className="w-5 h-5 text-primary" />
          <p className="text-sm font-medium text-foreground">
            {getMotivationalMessage()}
          </p>
        </div>
      </div>

      {/* Checklist */}
      <div className="space-y-3">
        <h3 className="font-semibold text-foreground mb-3">
          Profile Checklist
        </h3>
        {checklist.map((item, idx) => (
          <div
            key={item.id || idx}
            className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
          >
            <div className="flex items-center gap-3">
              {item.completed ? (
                <CheckCircle className="w-5 h-5 text-primary" />
              ) : (
                <Circle className="w-5 h-5 text-muted-foreground" />
              )}
              <span
                className={`text-sm font-medium ${
                  item.completed ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {item.label}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">
                +{item.points}pts
              </span>
              {item.completed && (
                <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full flex items-center">
                  <Check className="w-3 h-3 mr-1" />
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Achievement Badges */}
      {completionPercentage >= 80 && (
        <div className="mt-6 p-4 gradient-primary rounded-lg text-center">
          <div className="flex justify-center gap-2 mb-2">
            {[
              <Award key="award" className="w-6 h-6 text-primary-foreground" />,
              <Users key="users" className="w-6 h-6 text-primary-foreground" />,
              <Star key="star" className="w-6 h-6 text-primary-foreground" />,
            ]}
          </div>
          <h4 className="text-lg font-bold text-primary-foreground mb-1">
            {completionPercentage >= 90 ? "Master Mentor!" : "Expert Mentor!"}
          </h4>
          <p className="text-sm text-primary-foreground/90">
            Your profile inspires confidence and trust in mentees!
          </p>
        </div>
      )}

      {/* Quick Stats */}
      <div className="mt-6 grid grid-cols-2 gap-4">
        {[
          {
            label: "Years Exp.",
            value: `${mentorData.yearsOfExperience}+`,
            key: "years",
          },
          {
            label: "Expertise Areas",
            value: mentorData.expertise.length,
            key: "expertise",
          },
        ].map((stat) => (
          <div
            key={stat.key}
            className="text-center p-3 bg-muted/30 rounded-lg"
          >
            <div className="text-lg font-bold text-primary">{stat.value}</div>
            <div className="text-xs text-muted-foreground">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MentorProfileProgress;
