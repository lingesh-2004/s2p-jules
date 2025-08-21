import { useState } from "react";
import OtpDialog from "./OtpDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { X, Users, GraduationCap, Building2 } from "lucide-react";
import { useUser } from "@/context/UserContext";

interface JoinUsPopupProps {
  open: boolean;
  onClose: () => void;
}

const JoinUsPopup = ({ open, onClose }: JoinUsPopupProps) => {
  // Import user context
  const { setUser } = useUser();
  // FIX: use useUser hook instead of require
  // import { useUser } from "@/context/UserContext";
  // const { setUser } = useUser();
  // OTP state for student registration
  const [showOtpDialog, setShowOtpDialog] = useState(false);
  const [otpValue, setOtpValue] = useState("");
  const [otpError, setOtpError] = useState("");
  const [otpSuccess, setOtpSuccess] = useState("");
  const [otpLoading, setOtpLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("Student");
  const tabs = ["Student", "Mentor", "Partner"];

  // Partner form state
  const [partnerForm, setPartnerForm] = useState({
    institutionName: "",
    contactPerson: "",
    email: "",
    phone: "",
    website: "",
    description: "",
  });
  const [partnerError, setPartnerError] = useState("");
  const [partnerSuccess, setPartnerSuccess] = useState("");
  const [partnerLoading, setPartnerLoading] = useState(false);

  // Student form state
  const [studentForm, setStudentForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    university: "",
    course: "",
    field: "",
    graduationYear: "",
    goals: "",
  });
  const [studentError, setStudentError] = useState("");
  const [studentSuccess, setStudentSuccess] = useState("");
  const [studentLoading, setStudentLoading] = useState(false);

  // Mentor form state
  const [mentorForm, setMentorForm] = useState({
    fullName: "",
    email: "",
    password: "",
    company: "",
    jobTitle: "",
    yearsOfExperience: "",
    highestEducation: "",
    education: [], // array of objects, not used in UI yet
    expertise: "",
    linkedin: "",
    about: "",
    phone: "",
  });
  const [mentorError, setMentorError] = useState("");
  const [mentorSuccess, setMentorSuccess] = useState("");
  const [mentorLoading, setMentorLoading] = useState(false);

  const handlePartnerChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    let { name, value } = e.target;
    if (name === "phone") {
      value = value.replace(/\D/g, "").slice(0, 10);
    }
    setPartnerForm({ ...partnerForm, [name]: value });
    setPartnerError("");
    setPartnerSuccess("");
  };

  const handleStudentChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    let { name, value } = e.target;
    if (name === "phone") {
      value = value.replace(/\D/g, "").slice(0, 10);
    }
    if (name === "graduationYear") {
      value = value.replace(/\D/g, "");
    }
    setStudentForm({ ...studentForm, [name]: value });
    setStudentError("");
    setStudentSuccess("");
  };

  // Dedicated handler for select (course type)
  const handleStudentSelectChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setStudentForm({ ...studentForm, [name]: value });
    setStudentError("");
    setStudentSuccess("");
  };

  const handleMentorChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    let { name, value } = e.target;
    if (name === "phone") {
      value = value.replace(/\D/g, "").slice(0, 10);
    }
    if (name === "yearsOfExperience") {
      value = value.replace(/\D/g, "");
    }
    // Only update string fields, not education array
    if (name !== "education") {
      setMentorForm({ ...mentorForm, [name]: value });
    }
    setMentorError("");
    setMentorSuccess("");
  };

  const handlePartnerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPartnerError("");
    setPartnerSuccess("");
    // Validation
    for (const key in partnerForm) {
      if (!partnerForm[key as keyof typeof partnerForm]) {
        setPartnerError("Please fill in all fields.");
        return;
      }
    }
    if (!/^\d{10}$/.test(partnerForm.phone)) {
      setPartnerError("Phone number must be exactly 10 digits.");
      return;
    }
    // Website URL validation (http/https, basic)
    const websitePattern = /^https?:\/\/[\w.-]+(\.[a-z]{2,})+(\/.*)?$/i;
    if (
      partnerForm.website &&
      !websitePattern.test(partnerForm.website.trim())
    ) {
      setPartnerError("Please enter a valid company website URL.");
      return;
    }
    setPartnerLoading(true);
    try {
      const res = await fetch("/api/partners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(partnerForm),
      });
      const data = await res.json();
      if (res.ok) {
        setPartnerSuccess(
          data.message || "Partner request sent, we will be in touch soon."
        );
        setPartnerForm({
          institutionName: "",
          contactPerson: "",
          email: "",
          phone: "",
          website: "",
          description: "",
        });
      } else {
        setPartnerError(data.error || "Something went wrong.");
      }
    } catch (err) {
      setPartnerError("Network error. Please try again later.");
    } finally {
      setPartnerLoading(false);
    }
  };

  const handleStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStudentError("");
    setStudentSuccess("");
    // Validation
    const currentYear = new Date().getFullYear();
    for (const key in studentForm) {
      if (!studentForm[key as keyof typeof studentForm]) {
        setStudentError("Please fill in all fields.");
        return;
      }
    }
    if (studentForm.password.length < 6) {
      setStudentError("Password must be at least 6 characters long.");
      return;
    }
    if (!/^\d{10}$/.test(studentForm.phone)) {
      setStudentError("Phone number must be exactly 10 digits.");
      return;
    }
    if (
      !/^[0-9]{4}$/.test(studentForm.graduationYear) ||
      parseInt(studentForm.graduationYear, 10) < currentYear
    ) {
      setStudentError(
        `Graduation year must be a valid year in the future (${currentYear} or later).`
      );
      return;
    }
    setStudentLoading(true);
    try {
      const res = await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(studentForm),
      });
      const data = await res.json();
      if (res.ok) {
        setStudentSuccess("");
        setShowOtpDialog(true);
        // Do NOT clear password here; keep it for login after OTP verification
      } else {
        // If email exists, check status before showing error
        if (
          (data.error &&
            data.error.toLowerCase().includes("email already exists")) ||
          (data.error && data.error.toLowerCase().includes("duplicate key"))
        ) {
          // Check status of user with this email
          try {
            // Try backend endpoint for user status, fallback to student status if needed
            let userStatus = null;
            let userRes = await fetch(`/api/users/by-email/${encodeURIComponent(studentForm.email)}`);
            if (userRes.ok) {
              const userData = await userRes.json();
              userStatus = userData.status;
            } else {
              // Fallback: try student status from /api/students/by-email
              let studentRes = await fetch(`/api/students/by-email/${encodeURIComponent(studentForm.email)}`);
              if (studentRes.ok) {
                const studentData = await studentRes.json();
                userStatus = studentData.status;
              }
            }
            if (userStatus && userStatus.toLowerCase() === "active") {
              setStudentError("A student with this email already exists.");
            } else {
              // Allow re-registration for inactive/unverified users
              setStudentSuccess("");
              setShowOtpDialog(true);
            }
          } catch {
            setStudentError("A student with this email already exists.");
          }
        } else {
          setStudentError(data.error || "Something went wrong.");
        }
      }
    } catch (err) {
      setStudentError("Network error. Please try again later.");
    } finally {
      setStudentLoading(false);
    }
  };

  const handleMentorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMentorError("");
    setMentorSuccess("");
    // Validation
    for (const key in mentorForm) {
      if (key !== "education" && !mentorForm[key as keyof typeof mentorForm]) {
        setMentorError("Please fill in all fields.");
        return;
      }
    }
    if (mentorForm.password.length < 6) {
      setMentorError("Password must be at least 6 characters long.");
      return;
    }
    if (!/^\d{10}$/.test(mentorForm.phone)) {
      setMentorError("Phone number must be exactly 10 digits.");
      return;
    }
    // LinkedIn URL validation
    const linkedinPattern =
      /^https?:\/\/(www\.)?linkedin\.com\/(in|pub|company)\/[A-Za-z0-9_-]+(\/)?$/i;
    if (
      mentorForm.linkedin &&
      !linkedinPattern.test(mentorForm.linkedin.trim())
    ) {
      setMentorError("Please enter a valid LinkedIn profile URL.");
      return;
    }
    setMentorLoading(true);
    try {
      // Prepare payload for backend
      const mentorPayload = {
        ...mentorForm,
        education: mentorForm.education, // array of objects, currently empty
        highestEducation: mentorForm.highestEducation,
      };
      const res = await fetch("/api/mentors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mentorPayload),
      });
      let data: any = {};
      const contentType = res.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        data = await res.json();
      } else {
        data.error = await res.text();
      }
      if (res.ok) {
        setMentorSuccess(
          data.message || "Thank you! Your mentor application is under review."
        );
        setMentorForm({
          fullName: "",
          email: "",
          password: "",
          company: "",
          jobTitle: "",
          yearsOfExperience: "",
          highestEducation: "",
          education: [],
          expertise: "",
          linkedin: "",
          about: "",
          phone: "",
        });
      } else {
        if (
          (data.error &&
            data.error.toLowerCase().includes("email already exists")) ||
          (data.error && data.error.toLowerCase().includes("duplicate key"))
        ) {
          setMentorError("A mentor with this email already exists.");
        } else {
          setMentorError(data.error || "Something went wrong.");
        }
      }
    } catch (err) {
      setMentorError("Network error. Please try again later.");
    } finally {
      setMentorLoading(false);
    }
  };

  const getTabIcon = (tab: string) => {
    switch (tab) {
      case "Student":
        return <GraduationCap className="w-4 h-4" />;
      case "Mentor":
        return <Users className="w-4 h-4" />;
      case "Partner":
        return <Building2 className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const renderForm = () => {
    switch (activeTab) {
      case "Student":
        return (
          <form className="space-y-4" onSubmit={handleStudentSubmit}>
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                placeholder="Full Name"
                className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
                name="fullName"
                value={studentForm.fullName}
                onChange={handleStudentChange}
              />
              <Input
                placeholder="Email Address"
                type="email"
                className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
                name="email"
                value={studentForm.email}
                onChange={handleStudentChange}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                placeholder="Phone Number"
                className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
                name="phone"
                value={studentForm.phone}
                onChange={handleStudentChange}
                inputMode="numeric"
                maxLength={10}
                type="tel"
                autoComplete="off"
              />
              <Input
                placeholder="Password"
                type="password"
                className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
                name="password"
                value={studentForm.password}
                onChange={handleStudentChange}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                placeholder="University/College"
                className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
                name="university"
                value={studentForm.university}
                onChange={handleStudentChange}
              />
              <div>
                <select
                  id="course"
                  name="course"
                  value={studentForm.course}
                  onChange={handleStudentSelectChange}
                  className="rounded-xl w-full border border-s2p-lavender/50 py-3 px-4 focus:outline-none focus:ring-2 focus:ring-s2p-primary focus:border-transparent text-base font-normal bg-white placeholder-gray-400 transition-all"
                  required
                  style={{
                    height: "48px",
                    color: studentForm.course ? "#374151" : "#9ca3af",
                  }}
                >
                  <option value="" disabled hidden>
                    Course Type
                  </option>
                  <option value="BSc">BSc</option>
                  <option value="MSc">MSc</option>
                  <option value="BE">BE</option>
                  <option value="BTech">BTech</option>
                  <option value="BA">BA</option>
                </select>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                placeholder="Field of Study"
                className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
                name="field"
                value={studentForm.field}
                onChange={handleStudentChange}
              />
              <Input
                placeholder="Graduation Year"
                className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
                name="graduationYear"
                value={studentForm.graduationYear}
                onChange={handleStudentChange}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
              />
            </div>
            <Textarea
              placeholder="Tell us about your career goals and interests..."
              className="rounded-xl min-h-[80px] border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
              name="goals"
              value={studentForm.goals}
              onChange={handleStudentChange}
            />
            {studentError && (
              <div className="text-red-600 font-medium text-center bg-red-50 p-3 rounded-lg">
                {studentError}
              </div>
            )}
            {studentSuccess && (
              <div className="text-green-600 font-medium text-center bg-green-50 p-3 rounded-lg">
                {studentSuccess}
              </div>
            )}
            <Button
              className="w-full bg-s2p-primary hover:bg-s2p-medium text-white py-4 rounded-xl text-base font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
              type="submit"
              disabled={studentLoading}
            >
              {studentLoading ? (
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  Joining...
                </div>
              ) : (
                "Join as Student"
              )}
            </Button>
          </form>
        );

      case "Mentor":
        return (
          <form className="space-y-4" onSubmit={handleMentorSubmit}>
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                placeholder="Full Name"
                className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
                name="fullName"
                value={mentorForm.fullName}
                onChange={handleMentorChange}
              />
              <Input
                placeholder="Professional Email"
                type="email"
                className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
                name="email"
                value={mentorForm.email}
                onChange={handleMentorChange}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                placeholder="Password"
                type="password"
                className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
                name="password"
                value={mentorForm.password}
                onChange={handleMentorChange}
              />
              <Input
                placeholder="Company"
                className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
                name="company"
                value={mentorForm.company}
                onChange={handleMentorChange}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                placeholder="Job Title"
                className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
                name="jobTitle"
                value={mentorForm.jobTitle}
                onChange={handleMentorChange}
              />
              <Input
                placeholder="Years of Experience"
                className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
                name="yearsOfExperience"
                value={mentorForm.yearsOfExperience}
                onChange={handleMentorChange}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                placeholder="Highest Educational Qualification"
                className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
                name="highestEducation"
                value={mentorForm.highestEducation}
                onChange={handleMentorChange}
              />
              <Input
                placeholder="Area of Expertise"
                className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
                name="expertise"
                value={mentorForm.expertise}
                onChange={handleMentorChange}
              />
            </div>
            <Input
              placeholder="LinkedIn URL"
              className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
              name="linkedin"
              value={mentorForm.linkedin}
              onChange={handleMentorChange}
            />
            <Input
              placeholder="Phone Number"
              className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
              name="phone"
              value={mentorForm.phone}
              onChange={handleMentorChange}
              inputMode="numeric"
              pattern="\d{10}"
              maxLength={10}
              type="tel"
              required
            />
            <Textarea
              placeholder="Describe your expertise and how you'd like to mentor students..."
              className="rounded-xl min-h-[80px] border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
              name="about"
              value={mentorForm.about}
              onChange={handleMentorChange}
            />
            {mentorError && (
              <div className="text-red-600 font-medium text-center bg-red-50 p-3 rounded-lg">
                {mentorError}
              </div>
            )}
            {mentorSuccess && (
              <div className="text-green-600 font-medium text-center bg-green-50 p-3 rounded-lg">
                {mentorSuccess}
              </div>
            )}
            <Button
              className="w-full bg-s2p-primary hover:bg-s2p-medium text-white py-4 rounded-xl text-base font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
              type="submit"
              disabled={mentorLoading}
            >
              {mentorLoading ? (
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  Applying...
                </div>
              ) : (
                "Apply as Mentor"
              )}
            </Button>
          </form>
        );

      case "Partner":
        return (
          <form className="space-y-4" onSubmit={handlePartnerSubmit}>
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                placeholder="Institution Name"
                className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
                name="institutionName"
                value={partnerForm.institutionName}
                onChange={handlePartnerChange}
              />
              <Input
                placeholder="Contact Person"
                className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
                name="contactPerson"
                value={partnerForm.contactPerson}
                onChange={handlePartnerChange}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                placeholder="Official Email"
                type="email"
                className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
                name="email"
                value={partnerForm.email}
                onChange={handlePartnerChange}
              />
              <Input
                placeholder="Phone Number"
                className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
                name="phone"
                value={partnerForm.phone}
                onChange={handlePartnerChange}
                inputMode="numeric"
                pattern="\d{10}"
                maxLength={10}
                type="tel"
                required
              />
            </div>
            <Input
              placeholder="Website"
              className="rounded-xl border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
              name="website"
              value={partnerForm.website}
              onChange={handlePartnerChange}
            />
            <Textarea
              placeholder="Describe your institution and partnership interests..."
              className="rounded-xl min-h-[80px] border-s2p-lavender/50 focus:border-s2p-primary transition-colors"
              name="description"
              value={partnerForm.description}
              onChange={handlePartnerChange}
            />
            {partnerError && (
              <div className="text-red-600 font-medium text-center bg-red-50 p-3 rounded-lg">
                {partnerError}
              </div>
            )}
            {partnerSuccess && (
              <div className="text-green-600 font-medium text-center bg-green-50 p-3 rounded-lg">
                {partnerSuccess}
              </div>
            )}
            <Button
              className="w-full bg-s2p-primary hover:bg-s2p-medium text-white py-4 rounded-xl text-base font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
              type="submit"
              disabled={partnerLoading}
            >
              {partnerLoading ? (
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  Partnering...
                </div>
              ) : (
                "Partner with Us"
              )}
            </Button>
          </form>
        );

      default:
        return null;
    }
  };

  return (
    <>
      {/* Show OTP dialog if needed, otherwise show JoinUs dialog */}
      {showOtpDialog ? (
        <>
          {/* Hide JoinUs Dialog when OTP dialog is shown */}
          <OtpDialog
            email={activeTab === "Mentor" ? mentorForm.email : studentForm.email}
            otpValue={otpValue}
            otpError={otpError}
            otpSuccess={otpSuccess}
            otpLoading={otpLoading}
            onOtpChange={e => setOtpValue(e.target.value.replace(/\D/g, "").slice(0, 6))}
            onOtpSubmit={async (e) => {
              e.preventDefault();
              setOtpError("");
              setOtpSuccess("");
              setOtpLoading(true);
              try {
                let endpoint = "";
                let email = "";
                let password = "";
                let redirectPath = "";
                if (activeTab === "Mentor") {
                  endpoint = "/api/mentors/verify-otp";
                  email = mentorForm.email;
                  password = mentorForm.password;
                  redirectPath = "/mentor";
                } else {
                  endpoint = "/api/students/verify-otp";
                  email = studentForm.email;
                  password = studentForm.password;
                  redirectPath = "/student";
                }
                const res = await fetch(endpoint, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ email, otp: otpValue }),
                });
                const data = await res.json();
                if (res.ok) {
                  setOtpSuccess("verified");
                  if (activeTab === "Student") {
                    // Automatically log in the user after successful verification
                    const loginPayload = { email, password };
                    const loginRes = await fetch("/api/login", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify(loginPayload),
                    });
                    const loginData = await loginRes.json();
                    if (loginRes.ok) {
                      setUser(loginData.user || loginData);
                      setShowOtpDialog(false);
                      setStudentForm({
                        fullName: "",
                        email: "",
                        phone: "",
                        password: "",
                        university: "",
                        course: "",
                        field: "",
                        graduationYear: "",
                        goals: "",
                      });
                      setOtpValue("");
                      // Redirect to student dashboard/profile
                      window.location.href = redirectPath;
                    } else {
                      setOtpError(loginData.error || "Login failed after registration. Please try logging in manually.");
                    }
                  } else {
                    // Mentor: just close OTP dialog and show approval pending message
                    setShowOtpDialog(false);
                    setMentorSuccess("Email verification successful. Wait for the admin to approve your request to join the S2P community as a mentor. You will be notified.");
                    setOtpValue("");
                  }
                } else {
                  setOtpError(data.error || "Invalid OTP. Please try again.");
                }
              } catch (err) {
                setOtpError("Network error. Please try again later.");
              } finally {
                setOtpLoading(false);
              }
            }}
            onResend={async () => {
              setOtpError("");
              setOtpSuccess("");
              setOtpLoading(true);
              try {
                let endpoint = "";
                let email = "";
                if (activeTab === "Mentor") {
                  endpoint = "/api/mentors/resend-otp";
                  email = mentorForm.email;
                } else {
                  endpoint = "/api/students/resend-otp";
                  email = studentForm.email;
                }
                const res = await fetch(endpoint, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ email }),
                });
                const data = await res.json();
                if (res.ok) {
                  setOtpSuccess(data.message || "A new OTP has been sent to your email.");
                } else {
                  setOtpError(data.error || "Failed to resend OTP. Please try again.");
                }
              } catch (err) {
                setOtpError("Network error. Please try again later.");
              } finally {
                setOtpLoading(false);
              }
            }}
          />
        </>
      ) : (
        <Dialog
          open={open}
          onOpenChange={(val) => {
            if (!val) onClose();
          }}
        >
          <DialogContent className="max-w-2xl w-[90vw] h-fit max-h-[95vh] bg-gradient-to-br from-s2p-pale to-white border-s2p-lavender/30 rounded-3xl p-4 md:p-6">
            <DialogHeader className="text-center pb-4">
              <DialogTitle className="text-2xl md:text-3xl font-bold text-s2p-dark-plum mb-1">
                Join the S2P Community
              </DialogTitle>
              <p className="text-base text-gray-600">
                Take the first step towards transforming your future
              </p>
            </DialogHeader>
            {/* Tab Selection */}
            <div className="flex justify-center mb-4">
              <div className="bg-s2p-pale rounded-xl p-1 inline-flex shadow-inner">
                {tabs.map((tab) => (
                  <Button
                    key={tab}
                    variant={activeTab === tab ? "default" : "ghost"}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 md:px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-1 text-sm ${
                      activeTab === tab
                        ? "bg-s2p-primary text-white shadow-lg"
                        : "text-s2p-primary hover:bg-s2p-lavender/50"
                    }`}
                  >
                    {getTabIcon(tab)}
                    <span className="hidden sm:inline">{`Join as `}</span>
                    {tab}
                  </Button>
                ))}
              </div>
            </div>
            {/* Form */}
            <div className="px-2">{renderForm()}</div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};

export default JoinUsPopup;
