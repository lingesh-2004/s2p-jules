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
            let userRes = await fetch(
              `/api/users/by-email/${encodeURIComponent(studentForm.email)}`
            );
            if (userRes.ok) {
              const userData = await userRes.json();
              // --- Updated logic ---
              if (
                userData.status === "active" &&
                userData.verification === true
              ) {
                setStudentError("A student with this email already exists.");
              } else if (
                userData.status === "inactive" &&
                userData.verification === false
              ) {
                setStudentSuccess("");
                setShowOtpDialog(true);
              } else if (
                userData.status === "inactive" &&
                userData.verification === true
              ) {
                // Set verification to false in backend on re-registration (handled by backend)
                setStudentSuccess("");
                setShowOtpDialog(true);
              } else {
                setStudentError("A student with this email already exists.");
              }
            } else {
              // Fallback: try student status from /api/students/by-email
              let studentRes = await fetch(
                `/api/students/by-email/${encodeURIComponent(
                  studentForm.email
                )}`
              );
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
              goals: "",
            });
            setOtpValue("");
            // Redirect to student dashboard/profile
            navigate(redirectPath);
          } else {
            setOtpError(
              loginData.error ||
                "Login failed after registration. Please try logging in manually."
            );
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
            let userRes = await fetch(
              `/api/users/by-email/${encodeURIComponent(mentorForm.email)}`
            );
            if (userRes.ok) {
              const userData = await userRes.json();
              // --- Updated logic ---
              if (
                userData.status === "active" &&
                userData.verification === true
              ) {
                setMentorError("A mentor with this email already exists.");
              } else if (
                userData.status === "inactive" &&
                userData.verification === false
              ) {
                setMentorSuccess("");
                setShowOtpDialog(true);
              } else if (
                userData.status === "inactive" &&
                userData.verification === true
              ) {
                // Set verification to false in backend on re-registration (handled by backend)
                setMentorSuccess("");
                setShowOtpDialog(true);
              } else {
                setMentorError("A mentor with this email already exists.");
              }
            } else {
              // Fallback: try mentor status from /api/mentors/by-email
              let mentorRes = await fetch(
                `/api/mentors/by-email/${encodeURIComponent(mentorForm.email)}`
              );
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
              {studentLoading ? "Sending..." : "Join as Student"}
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
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Left: Join Us Form with Tabs */}
          <div>
            {/* Tab Selection */}
            <div className="flex justify-center mb-8">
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
          {/* Right: Contact Section */}
          <div className="flex flex-col gap-6">
            {/* Card 1: Write us a Mail */}
            <div className="flex items-start gap-4 bg-s2p-pale rounded-2xl shadow border border-s2p-lavender/30 p-6">
              <span className="mt-1">
                {/* Mail Icon */}
                <svg
                  className="w-7 h-7 text-s2p-primary"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-18 8V8a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"
                  />
                </svg>
              </span>
              <div>
                <div className="font-semibold text-lg text-s2p-dark-plum mb-1">
                  Write us a Mail
                </div>
                <a
                  href="mailto:contact@tarcinrobotic.in"
                  className="block hover:underline text-s2p-primary"
                >
                  contact@tarcinrobotic.in
                </a>
                <a
                  href="mailto:support@tutorconnect.com"
                  className="block hover:underline text-s2p-primary"
                >
                  support@tutorconnect.com
                </a>
              </div>
            </div>
            {/* Card 2: Make us a Call */}
            <div className="flex items-start gap-4 bg-s2p-pale rounded-2xl shadow border border-s2p-lavender/30 p-6">
              <span className="mt-1">
                {/* Phone Icon */}
                <svg
                  className="w-7 h-7 text-s2p-primary"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm0 10a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2zm10-10a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zm0 10a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                  />
                </svg>
              </span>
              <div>
                <div className="font-semibold text-lg text-s2p-dark-plum mb-1">
                  Make us a Call
                </div>
                <a
                  href="tel:+919884675586"
                  className="block hover:underline text-s2p-primary"
                >
                  +91 98846 75586
                </a>
                <a
                  href="tel:+918072355711"
                  className="block hover:underline text-s2p-primary"
                >
                  +91 80723 55711
                </a>
              </div>
            </div>
            {/* Card 3: Reach us at Office */}
            <div className="flex items-start gap-4 bg-s2p-pale rounded-2xl shadow border border-s2p-lavender/30 p-6">
              <span className="mt-1">
                {/* Location Icon */}
                <svg
                  className="w-7 h-7 text-s2p-primary"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 11c1.104 0 2-.896 2-2s-.896-2-2-2-2 .896-2 2 .896 2 2 2zm0 10c-4.418 0-8-4.03-8-9a8 8 0 1116 0c0 4.97-3.582 9-8 9z"
                  />
                </svg>
              </span>
              <div>
                <div className="font-semibold text-lg text-s2p-dark-plum mb-1">
                  Reach us at Office
                </div>
                <div className="text-s2p-primary">
                  176, E 6th Street, K K Nagar, Madurai - 625020, India
                </div>
              </div>
            </div>
            {/* Card 4: Connect with us */}
            <div className="flex items-start gap-4 bg-s2p-pale rounded-2xl shadow border border-s2p-lavender/30 p-6">
              <span className="mt-1">
                {/* Social Icon */}
                <svg
                  className="w-7 h-7 text-s2p-primary"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 8a6 6 0 11-12 0 6 6 0 0112 0zm2 14v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"
                  />
                </svg>
              </span>
              <div>
                <div className="font-semibold text-lg text-s2p-dark-plum mb-1">
                  Connect with us
                </div>
                <div className="flex gap-4 mt-2">
                  <a
                    href="https://linkedin.com/company/tarcinrobotics"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <svg
                      className="w-6 h-6 text-blue-700 hover:text-blue-900"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.28c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm13.5 10.28h-3v-4.5c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.58h-3v-9h2.89v1.23h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.59v4.72z" />
                    </svg>
                  </a>
                  <a
                    href="https://youtube.com/@tarcinrobotics"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                  >
                    <svg
                      className="w-6 h-6 text-red-600 hover:text-red-800"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M23.498 6.186a2.994 2.994 0 00-2.107-2.12C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.391.566A2.994 2.994 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a2.994 2.994 0 002.107 2.12C4.5 20.5 12 20.5 12 20.5s7.5 0 9.391-.566a2.994 2.994 0 002.107-2.12C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.75 15.5v-7l6.5 3.5-6.5 3.5z" />
                    </svg>
                  </a>
                  <a
                    href="https://instagram.com/tarcinrobotics"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <svg
                      className="w-6 h-6 text-pink-500 hover:text-pink-700"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.974.974 1.246 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.974.974-2.242 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.974-.974-1.246-2.242-1.308-3.608C2.175 15.647 2.163 15.267 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.974-.974 2.242-1.246 3.608-1.308C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.775.131 4.602.425 3.635 1.392 2.668 2.359 2.374 3.532 2.315 4.809 2.256 6.089 2.243 6.498 2.243 12c0 5.502.013 5.911.072 7.191.059 1.277.353 2.45 1.32 3.417.967.967 2.14 1.261 3.417 1.32C8.332 23.987 8.741 24 12 24s3.668-.013 4.948-.072c1.277-.059 2.45-.353 3.417-1.32.967-.967 1.261-2.14 1.32-3.417.059-1.28.072-1.689.072-7.191 0-5.502-.013-5.911-.072-7.191-.059-1.277-.353-2.45-1.32-3.417C19.398.425 18.225.131 16.948.072 15.668.013 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a3.999 3.999 0 110-7.998 3.999 3.999 0 010 7.998zm6.406-11.845a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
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
          onOtpChange={(e) =>
            setOtpValue(e.target.value.replace(/\D/g, "").slice(0, 6))
          }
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
                setOtpSuccess(
                  data.message || "A new OTP has been sent to your email."
                );
              } else {
                setOtpError(
                  data.error || "Failed to resend OTP. Please try again."
                );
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
