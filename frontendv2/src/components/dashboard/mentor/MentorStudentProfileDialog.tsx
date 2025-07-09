import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";

interface MentorStudentProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  studentProfile: {
    fullName: string;
    email: string;
    phone: string;
    university: string;
    course: string;
    field: string;
    graduationYear: string;
    goals: string;
    profileImage?: string;
  } | null;
  loading: boolean;
}

const MentorStudentProfileDialog = ({
  open,
  onOpenChange,
  studentProfile,
  loading,
}: MentorStudentProfileDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-xl p-0 bg-gradient-to-br from-s2p-pale to-white border-0 shadow-2xl rounded-2xl"
        style={{ overflow: "visible" }}
      >
        <DialogHeader>
          <DialogTitle className="text-left text-2xl text-s2p-dark-plum font-bold mb-2 pt-6 px-8">
            {studentProfile?.fullName
              ? `${studentProfile.fullName}'s Profile`
              : "Student Profile"}
          </DialogTitle>
        </DialogHeader>
        {loading ? (
          <div className="p-8 text-center text-gray-500">Loading...</div>
        ) : studentProfile ? (
          <div className="flex flex-col sm:flex-row gap-6 p-8 items-start">
            {studentProfile.profileImage && (
              <img
                src={studentProfile.profileImage}
                alt={studentProfile.fullName}
                className="w-32 h-32 rounded-xl object-cover border border-s2p-lavender mb-4 sm:mb-0"
              />
            )}
            <div className="flex-1 space-y-2 text-left">
              <div className="text-lg font-semibold text-s2p-dark-plum">
                {studentProfile.fullName}
              </div>
              <div className="text-sm text-gray-700">
                <span className="font-medium">Email:</span>{" "}
                {studentProfile.email}
              </div>
              <div className="text-sm text-gray-700">
                <span className="font-medium">Phone:</span>{" "}
                {studentProfile.phone}
              </div>
              <div className="text-sm text-gray-700">
                <span className="font-medium">University:</span>{" "}
                {studentProfile.university}
              </div>
              <div className="text-sm text-gray-700">
                <span className="font-medium">Course:</span>{" "}
                {studentProfile.course}
              </div>
              <div className="text-sm text-gray-700">
                <span className="font-medium">Field:</span>{" "}
                {studentProfile.field}
              </div>
              <div className="text-sm text-gray-700">
                <span className="font-medium">Graduation Year:</span>{" "}
                {studentProfile.graduationYear}
              </div>
              <div className="text-sm text-gray-700">
                <span className="font-medium">Goals:</span>{" "}
                {studentProfile.goals}
              </div>
            </div>
          </div>
        ) : (
          <div className="p-8 text-center text-red-500">Student not found.</div>
        )}
        <DialogClose className="absolute right-4 top-4 text-s2p-dark-plum hover:text-s2p-lavender text-xl" />
      </DialogContent>
    </Dialog>
  );
};

export default MentorStudentProfileDialog;
