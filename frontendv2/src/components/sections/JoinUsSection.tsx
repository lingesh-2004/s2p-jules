import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const JoinUsSection = () => {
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
    education: "",
    expertise: "",
    linkedin: "",
    about: "",
  });
  const [mentorError, setMentorError] = useState("");
  const [mentorSuccess, setMentorSuccess] = useState("");
  const [mentorLoading, setMentorLoading] = useState(false);

  const handlePartnerChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setPartnerForm({ ...partnerForm, [e.target.name]: e.target.value });
    setPartnerError("");
    setPartnerSuccess("");
  };

  const handleStudentChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setStudentForm({ ...studentForm, [e.target.name]: e.target.value });
    setStudentError("");
    setStudentSuccess("");
  };

  const handleMentorChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setMentorForm({ ...mentorForm, [e.target.name]: e.target.value });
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
    setPartnerLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/partners", {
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
    for (const key in studentForm) {
      if (!studentForm[key as keyof typeof studentForm]) {
        setStudentError("Please fill in all fields.");
        return;
      }
    }
    setStudentLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(studentForm),
      });
      let data: any = {};
      const contentType = res.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        data = await res.json();
      } else {
        data.error = await res.text();
      }
      if (res.ok) {
        setStudentSuccess(
          data.message ||
            "Student registration successful! Login to access your dashboard."
        );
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
      } else {
        if (
          (data.error &&
            data.error.toLowerCase().includes("email already exists")) ||
          (data.error && data.error.toLowerCase().includes("duplicate key"))
        ) {
          setStudentError("A student with this email already exists.");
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
      if (!mentorForm[key as keyof typeof mentorForm]) {
        setMentorError("Please fill in all fields.");
        return;
      }
    }
    setMentorLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/mentors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mentorForm),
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
          data.message || "Mentor application submitted. Await admin approval."
        );
        setMentorForm({
          fullName: "",
          email: "",
          password: "",
          company: "",
          jobTitle: "",
          yearsOfExperience: "",
          education: "",
          expertise: "",
          linkedin: "",
          about: "",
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
              <Input
                placeholder="Course Name"
                className="rounded-xl"
                name="course"
                value={studentForm.course}
                onChange={handleStudentChange}
              />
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
              <div className="text-red-600 font-medium">{studentError}</div>
            )}
            {studentSuccess && (
              <div className="text-green-600 font-medium">{studentSuccess}</div>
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
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                placeholder="Educational Qualifications"
                className="rounded-xl"
                name="education"
                value={mentorForm.education}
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
            <Textarea
              placeholder="Describe your expertise and how you'd like to mentor students..."
              className="rounded-xl min-h-[120px]"
              name="about"
              value={mentorForm.about}
              onChange={handleMentorChange}
            />
            {mentorError && (
              <div className="text-red-600 font-medium">{mentorError}</div>
            )}
            {mentorSuccess && (
              <div className="text-green-600 font-medium">{mentorSuccess}</div>
            )}
            <Button
              className="w-full bg-s2p-primary hover:bg-s2p-medium text-white py-6 rounded-xl text-lg font-semibold"
              type="submit"
              disabled={mentorLoading}
            >
              {mentorLoading ? "Sending..." : "Apply as Mentor"}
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
              <div className="text-red-600 font-medium">{partnerError}</div>
            )}
            {partnerSuccess && (
              <div className="text-green-600 font-medium">{partnerSuccess}</div>
            )}
            <Button
              className="w-full bg-s2p-primary hover:bg-s2p-medium text-white py-6 rounded-xl text-lg font-semibold"
              type="submit"
              disabled={partnerLoading}
            >
              {partnerLoading ? "Sending..." : "Partner with Us"}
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
                  variant={activeTab === tab ? "default" : "ghost"}
                  onClick={() => setActiveTab(tab)}
                  className={`px-8 py-4 rounded-xl transition-all duration-300 ${
                    activeTab === tab
                      ? "bg-s2p-primary text-white shadow-lg"
                      : "text-s2p-primary hover:bg-s2p-lavender"
                  }`}
                >
                  Join as {tab}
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
    </section>
  );
};

export default JoinUsSection;
