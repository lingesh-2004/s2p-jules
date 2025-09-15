import { Check } from "lucide-react";
import React from "react";
import { CheckCircle, Circle, Award, Star } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface ProfileProgressProps {
  profileData: any;
  resumeUploaded: boolean;
  certificatesCount: number;
  educationCount: number;
}

const ProfileProgress: React.FC<ProfileProgressProps> = ({
  profileData,
  resumeUploaded,
  certificatesCount,
  educationCount,
}) => {
  const checklist = [
    {
      id: "profile",
      label: "Profile Image",
      completed: !!profileData.profileImage,
      points: 15,
    },
    {
      id: "goals",
      label: "Goals",
      completed: !!profileData.goals,
      points: 15,
    },
    {
      id: "education",
      label: "Education",
      completed: educationCount > 0,
      points: 20,
    },
    {
      id: "certificates",
      label: "Certificates",
      completed: certificatesCount > 0,
      points: 20,
    },
    {
      id: "resume",
      label: "Resume",
      completed: resumeUploaded,
      points: 30,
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
          Outstanding! Congratulations on completing your S2P Profile!{" "}
          <Award className="w-4 h-4 text-primary inline-block" />
        </span>
      );
    } else if (completionPercentage >= 70) {
      return (
        <span className="flex items-center gap-2">
          Almost there! A completed profile is an attractor to most mentors!
          <Star className="w-4 h-4 text-yellow-500 inline-block" />
        </span>
      );
    } else if (completionPercentage >= 50) {
      return (
        <span className="flex items-center gap-2">
          Great progress! Keep building your profile{" "}
          <Award className="w-4 h-4 text-green-500 inline-block" />
        </span>
      );
    } else {
      return (
        <span className="flex items-center gap-2">
          Let's build an amazing profile together!{" "}
          <Award className="w-4 h-4 text-blue-500 inline-block" />
        </span>
      );
    }
  };

  return (
    <div className="section-card">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
          <Star className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-foreground">
            Profile Completion
          </h2>
          <p className="text-sm text-muted-foreground">
            {completionPercentage}% Complete
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-foreground">Progress</span>
          <span className="text-sm text-muted-foreground">
            {earnedPoints}/{totalPoints} points
          </span>
        </div>
        <Progress value={completionPercentage} className="h-3 bg-secondary" />
      </div>

      {/* Motivational Message */}
      <div className="bg-gradient-secondary p-4 rounded-lg mb-6">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-primary" />
          <p className="text-sm font-medium text-foreground text-safe">
            {getMotivationalMessage()}
          </p>
        </div>
      </div>

      {/* Checklist */}
      <div className="space-y-3">
        <h3 className="font-semibold text-foreground mb-3">
          Completion Checklist
        </h3>
        {checklist.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
          >
            <div className="flex items-center gap-3">
              {item.completed ? (
                <CheckCircle className="w-5 h-5 text-primary" />
              ) : (
                <Circle className="w-5 h-5 text-muted-foreground" />
              )}
              <span
                className={`font-medium ${
                  item.completed ? "text-foreground" : "text-muted-foreground"
                } text-safe`}
              >
                {item.label}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                +{item.points}pts
              </span>
              {item.completed && (
                <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">
                  <Check className="w-4 h-4 text-green-600" />
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Badges */}
      {completionPercentage >= 90 && (
        <div className="mt-6 p-4 gradient-primary rounded-lg text-center">
          <div className="flex justify-center gap-2 mb-2">
            <Award className="w-6 h-6 text-primary-foreground" />
            <Star className="w-6 h-6 text-primary-foreground" />
            <Award className="w-6 h-6 text-primary-foreground" />
          </div>
          <h4 className="text-lg font-bold text-primary-foreground mb-1">
            Profile Master!
          </h4>
          <p className="text-sm text-primary-foreground/90">
            You've achieved an outstanding profile completion rate!
          </p>
        </div>
      )}
    </div>
  );
};

export default ProfileProgress;
