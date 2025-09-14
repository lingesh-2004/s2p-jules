import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "@/context/UserContext";
import { Dialog } from "@/components/ui/dialog";
import { Input as UiInput } from "@/components/ui/input";
import { Button as UiButton } from "@/components/ui/button";
import OtpDialog from "./OtpDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import LoadingSpinner from "@/components/shared/LoadingSpinner";

const JoinUsSection = () => {
  const { setUser } = useUser();
  const navigate = useNavigate();
  // Login dialog state (shared with Header)
  const [showLogin, setShowLogin] = useState(false);
  const [activeTab, setActiveTab] = useState("Student");
  const tabs = ["Student", "Mentor", "Partner"];

  // OTP state for student registration (must be inside the component)
  const [showOtpDialog, setShowOtpDialog] = useState(false);
  const [otpValue, setOtpValue] = useState("");
  const [otpError, setOtpError] = useState("");
  const [otpSuccess, setOtpSuccess] = useState("");
  const [otpLoading, setOtpLoading] = useState(false);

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

  // --- Student Registration Logic Update ---
  const handleStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStudentError("");
    setStudentSuccess("");
    setOtpError("");
    setOtpSuccess("");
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
          try {
            let userRes = await fetch(`/api/users/by-email/${encodeURIComponent(studentForm.email)}`);
            if (userRes.ok) {
              const userData = await userRes.json();
              // --- Updated logic ---
              if (userData.status === "active" && userData.verification === true) {
                setStudentError("A student with this email already exists.");
              } else if (userData.status === "inactive" && userData.verification === false) {
                setStudentSuccess("");
                setShowOtpDialog(true);
              } else if (userData.status === "inactive" && userData.verification === true) {
                // Set verification to false in backend on re-registration (handled by backend)
                setStudentSuccess("");
                setShowOtpDialog(true);
              } else {
                setStudentError("A student with this email already exists.");
              }
            } else {
              // Fallback: try student status from /api/students/by-email
              let studentRes = await fetch(`/api/students/by-email/${encodeURIComponent(studentForm.email)}`);
              if (studentRes.ok) {
                const studentData = await studentRes.json();
                // If you add status/verification to Student model, update logic here
                setStudentSuccess("");
                setShowOtpDialog(true);
              } else {
                setStudentError("A student with this email already exists.");
              }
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

  // OTP verification handler
  const handleOtpSubmit = async (e: React.FormEvent) => {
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
        // Automatically log in the user after successful verification (only for students)
        if (activeTab === "Student") {
          const loginPayload = { email, password };
          console.log("Login payload:", loginPayload);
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
              goals: ""
            });
            setOtpValue("");
            // Redirect to student dashboard/profile
            navigate(redirectPath);
          } else {
            setOtpError(loginData.error || "Login failed after registration. Please try logging in manually.");
          }
        } else {
          // Mentor: just close OTP dialog and show approval pending message
          setShowOtpDialog(false);
          setMentorSuccess("Email verified. Await admin approval.");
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
  };

  const handleMentorSubmit = async (e: React.FormEvent) => {
  console.log("Mentor registration payload:", mentorForm);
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
      console.log("Mentor registration response status:", res.status);
      let data: any = {};
      const contentType = res.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        data = await res.json();
        console.log("Mentor registration response data:", data);
      } else {
        data.error = await res.text();
        console.log("Mentor registration response error:", data.error);
      }
      if (res.ok) {
        setMentorSuccess("");
        setShowOtpDialog(true); // Show OTP dialog for mentor registration
        // Do NOT clear password here; keep it for login after OTP verification
      } else {
        // If email exists, check status before showing error
        if (
          (data.error &&
            data.error.toLowerCase().includes("email already exists")) ||
          (data.error && data.error.toLowerCase().includes("duplicate key"))
        ) {
          try {
            let userRes = await fetch(`/api/users/by-email/${encodeURIComponent(mentorForm.email)}`);
            if (userRes.ok) {
              const userData = await userRes.json();
              // --- Updated logic ---
              if (userData.status === "active" && userData.verification === true) {
                setMentorError("A mentor with this email already exists.");
              } else if (userData.status === "inactive" && userData.verification === false) {
                setMentorSuccess("");
                setShowOtpDialog(true);
              } else if (userData.status === "inactive" && userData.verification === true) {
                // Set verification to false in backend on re-registration (handled by backend)
                setMentorSuccess("");
                setShowOtpDialog(true);
              } else {
                setMentorError("A mentor with this email already exists.");
              }
            } else {
              // Fallback: try mentor status from /api/mentors/by-email
              let mentorRes = await fetch(`/api/mentors/by-email/${encodeURIComponent(mentorForm.email)}`);
              if (mentorRes.ok) {
                const mentorData = await mentorRes.json();
                // If you add status/verification to Mentor model, update logic here
                setMentorSuccess("");
                setShowOtpDialog(true);
              } else {
                setMentorError("A mentor with this email already exists.");
              }
            }
          } catch {
            setMentorError("A mentor with this email already exists.");
          }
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

  const renderForm = () => {
    switch (activeTab) {
      case "Student":
        return (
          <form className="space-y-6" onSubmit={handleStudentSubmit}>
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                placeholder="Full Name"
                className="rounded-xl"
                name="fullName"
                value={studentForm.fullName}
                onChange={handleStudentChange}
              />
              <Input
                placeholder="Email Address"
                type="email"
                className="rounded-xl"
                name="email"
                value={studentForm.email}
                onChange={handleStudentChange}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                placeholder="Phone Number"
                className="rounded-xl"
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
                className="rounded-xl"
                name="password"
                value={studentForm.password}
                onChange={handleStudentChange}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                placeholder="University/College"
                className="rounded-xl"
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
                  className="rounded-xl w-full max-w-full border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-s2p-primary text-base font-normal bg-white placeholder-gray-400"
                  required
                  style={{
                    height: "48px",
                    color: studentForm.course ? "#111827" : "#9ca3af",
                    maxWidth: "100%",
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
                className="rounded-xl"
                name="field"
                value={studentForm.field}
                onChange={handleStudentChange}
              />
              <Input
                placeholder="Graduation Year"
                className="rounded-xl"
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
              className="rounded-xl min-h-[120px]"
              name="goals"
              value={studentForm.goals}
              onChange={handleStudentChange}
            />
            {studentError && (
              <div className="text-red-600 font-medium text-center mt-2">
                {studentError}
              </div>
            )}
            {studentSuccess && (
              <div className="text-green-600 font-medium text-center mt-2">
                {studentSuccess}
              </div>
            )}
              <Button
                className="w-full bg-s2p-primary hover:bg-s2p-medium text-white py-6 rounded-xl text-lg font-semibold"
                type="submit"
                disabled={studentLoading}
              >
                {studentLoading ? <LoadingSpinner /> : "Join as Student"}
              </Button>
          </form>
        );

      case "Mentor":
        return (
          <form className="space-y-6" onSubmit={handleMentorSubmit}>
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                placeholder="Full Name"
                className="rounded-xl"
                name="fullName"
                value={mentorForm.fullName}
                onChange={handleMentorChange}
              />
              <Input
                placeholder="Professional Email"
                type="email"
                className="rounded-xl"
                name="email"
                value={mentorForm.email}
                onChange={handleMentorChange}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                placeholder="Password"
                type="password"
                className="rounded-xl"
                name="password"
                value={mentorForm.password}
                onChange={handleMentorChange}
              />
              <Input
                placeholder="Company"
                className="rounded-xl"
                name="company"
                value={mentorForm.company}
                onChange={handleMentorChange}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                placeholder="Job Title"
                className="rounded-xl"
                name="jobTitle"
                value={mentorForm.jobTitle}
                onChange={handleMentorChange}
              />
              <Input
                placeholder="Years of Experience"
                className="rounded-xl"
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
                className="rounded-xl"
                name="highestEducation"
                value={mentorForm.highestEducation}
                onChange={handleMentorChange}
              />
              <Input
                placeholder="Area of Expertise"
                className="rounded-xl"
                name="expertise"
                value={mentorForm.expertise}
                onChange={handleMentorChange}
              />
            </div>
            <Input
              placeholder="LinkedIn URL"
              className="rounded-xl"
              name="linkedin"
              value={mentorForm.linkedin}
              onChange={handleMentorChange}
            />
            <Input
              placeholder="Phone Number"
              className="rounded-xl"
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
              className="rounded-xl min-h-[120px]"
              name="about"
              value={mentorForm.about}
              onChange={handleMentorChange}
            />
            {mentorError && (
              <div className="text-red-600 font-medium text-center mt-2">
                {mentorError}
              </div>
            )}
            {mentorSuccess && (
              <div className="text-green-600 font-medium">{mentorSuccess}</div>
            )}
            <Button
              className="w-full bg-s2p-primary hover:bg-s2p-medium text-white py-6 rounded-xl text-lg font-semibold"
              type="submit"
              disabled={mentorLoading}
            >
              {mentorLoading ? <LoadingSpinner /> : "Apply as Mentor"}
            </Button>
          </form>
        );

      case "Partner":
        return (
          <form className="space-y-6" onSubmit={handlePartnerSubmit}>
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                placeholder="Institution Name"
                className="rounded-xl"
                name="institutionName"
                value={partnerForm.institutionName}
                onChange={handlePartnerChange}
              />
              <Input
                placeholder="Contact Person"
                className="rounded-xl"
                name="contactPerson"
                value={partnerForm.contactPerson}
                onChange={handlePartnerChange}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                placeholder="Official Email"
                type="email"
                className="rounded-xl"
                name="email"
                value={partnerForm.email}
                onChange={handlePartnerChange}
              />
              <Input
                placeholder="Phone Number"
                className="rounded-xl"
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
              className="rounded-xl"
              name="website"
              value={partnerForm.website}
              onChange={handlePartnerChange}
            />
            <Textarea
              placeholder="Describe your institution and partnership interests..."
              className="rounded-xl min-h-[120px]"
              name="description"
              value={partnerForm.description}
              onChange={handlePartnerChange}
            />
            {partnerError && (
              <div className="text-red-600 font-medium text-center mt-2">
                {partnerError}
              </div>
            )}
            {partnerSuccess && (
              <div className="text-green-600 font-medium">{partnerSuccess}</div>
            )}
            <Button
              className="w-full bg-s2p-primary hover:bg-s2p-medium text-white py-6 rounded-xl text-lg font-semibold"
              type="submit"
              disabled={partnerLoading}
            >
              {partnerLoading ? <LoadingSpinner /> : "Partner with Us"}
            </Button>
          </form>
        );

      default:
        return null;
    }
  };

  return (
    <section id="join-us" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-s2p-dark-plum mb-4">
            Join the S2P Community
          </h2>
          <p className="text-xl text-gray-600">
            Take the first step towards transforming your future
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Tab Selection */}
          <div className="flex justify-center mb-12">
            <div className="bg-s2p-pale rounded-2xl p-2 inline-flex">
              {tabs.map((tab) => (
                <Button
                  key={tab}
                  {...{ variant: activeTab === tab ? "default" : "ghost" }}
                  onClick={() => setActiveTab(tab)}
                  className={`px-8 py-4 rounded-xl transition-all duration-300 ${
                    activeTab === tab
                      ? "bg-s2p-primary text-white shadow-lg"
                      : "text-s2p-primary hover:bg-s2p-lavender"
                  }`}
                >
                  {`Join as ${tab}`}
                </Button>
              ))}
                          </div>
                          </div>

          {/* Form */}
          <div className="bg-gradient-to-br from-s2p-pale to-white p-8 md:p-12 rounded-3xl shadow-xl border border-s2p-lavender/30">
            {renderForm()}
                          </div>
                            </div>
      </div>

      {/* OTP Modal for Registration (Student or Mentor) */}
        {showOtpDialog && (
          <OtpDialog
            email={activeTab === "Mentor" ? mentorForm.email : studentForm.email}
            otpValue={otpValue}
            otpError={otpError}
            otpSuccess={otpSuccess}
            otpLoading={otpLoading}
            onOtpChange={e => setOtpValue(e.target.value.replace(/\D/g, "").slice(0, 6))}
            onOtpSubmit={handleOtpSubmit}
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
        )}
    </section>
                      );
};

export default JoinUsSection;
