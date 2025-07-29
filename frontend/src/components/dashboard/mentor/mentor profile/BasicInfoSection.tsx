import {
  User,
  Mail,
  Building,
  GraduationCap,
  Award,
  Briefcase,
  Badge,
  Edit,
  Calendar,
} from "lucide-react";
import { Card, CardContent } from "../../../ui/card";
import { Button } from "../../../ui/button";
import { Badge as UIBadge } from "../../../ui/badge";
import { Progress } from "../../../ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "../../../ui/avatar";
import { Star } from "lucide-react";
const mentorAvatar = "/placeholder.svg";
const mentorBanner = "/placeholder.svg";

interface BasicInfoSectionProps {
  profileCompleteness: number;
}

export const BasicInfoSection = ({
  profileCompleteness,
}: BasicInfoSectionProps) => {
  return (
    <Card className="mb-8 overflow-hidden shadow-lg border-0">
      {/* Banner Image */}
      <div
        className="h-48 bg-cover bg-center relative"
        style={{ backgroundImage: `url(${mentorBanner})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-primary-light/40" />
      </div>

      {/* Profile Info Section */}
      <CardContent className="relative -mt-16 pb-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-end gap-6">
          {/* Left Side: Avatar & Basic Info */}
          <div className="flex flex-col md:flex-row items-start md:items-end gap-6 flex-1">
            {/* Avatar */}
            <Avatar className="w-32 h-32 border-4 border-background shadow-lg">
              <AvatarImage src={mentorAvatar} alt="Dr. Sarah Chen" />
              <AvatarFallback className="text-2xl">SC</AvatarFallback>
            </Avatar>

            {/* Basic Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center gap-2 mb-2">
                <h1 className="text-3xl font-bold text-foreground">
                  Dr. Sarah Chen
                </h1>
                <UIBadge
                  variant="secondary"
                  className="bg-success text-success-foreground"
                >
                  <Badge className="w-3 h-3 mr-1" />
                  Verified Mentor
                </UIBadge>
              </div>

              <div className="space-y-2 text-muted-foreground">
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <Briefcase className="w-4 h-4" />
                  <span>Senior Data Scientist at TechCorp Inc.</span>
                </div>
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <GraduationCap className="w-4 h-4" />
                  <span>Ph.D. Computer Science, Stanford University</span>
                </div>
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <Award className="w-4 h-4" />
                  <span>5+ years mentoring experience</span>
                </div>
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <Mail className="w-4 h-4" />
                  <span>sarah.chen@email.com</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Profile Completion & Action Buttons */}
          <div className="flex flex-col gap-4 items-center lg:items-end">
            {/* Profile Completion */}
            <div className="bg-background/80 backdrop-blur-sm rounded-lg p-4 border shadow-sm min-w-[200px]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Profile Completion</span>
                <span className="text-sm font-bold text-primary">
                  {profileCompleteness}%
                </span>
              </div>
              <Progress value={profileCompleteness} className="h-2" />
              <div className="flex gap-1 mt-2">
                <UIBadge variant="outline" className="text-xs">
                  <Star className="w-3 h-3 mr-1" />
                  Gold Mentor
                </UIBadge>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Edit className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
              <Button size="sm" className="bg-gradient-primary">
                <Calendar className="w-4 h-4 mr-2" />
                Book Session
              </Button>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="mt-6 p-4 bg-muted rounded-lg">
          <h3 className="font-semibold mb-2">About</h3>
          <p className="text-muted-foreground leading-relaxed">
            Passionate data scientist with expertise in machine learning, AI,
            and mentorship. I've helped 50+ students and professionals
            transition into tech careers through personalized guidance and
            hands-on learning experiences. My goal is to make complex technical
            concepts accessible and help others achieve their career
            aspirations.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
