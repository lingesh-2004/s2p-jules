import React, { useEffect, useState, useContext } from "react";
import { UserContext } from "@/context/UserContext";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useGlobalAlert } from "@/components/ui/GlobalAlertDialog";
import LoadingSpinner from "@/components/shared/LoadingSpinner";

const MentorCarousel = () => {
  const { user } = useContext(UserContext);
  const { showAlert } = useGlobalAlert();
  const [mentors, setMentors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/mentors/approved`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        // Filter out inactive mentors
        const filtered = Array.isArray(data)
          ? data.filter(
              (mentor) =>
                !mentor.status || mentor.status.toLowerCase() !== "inactive"
            )
          : [];
        setMentors(filtered);
      })
      .finally(() => setLoading(false));
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % (mentors.length || 1));
  };
  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + (mentors.length || 1)) % (mentors.length || 1)
    );
  };
  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!isAutoPlaying || !mentors.length) return;
    const interval = setInterval(nextSlide, 3500);
    return () => clearInterval(interval);
  }, [isAutoPlaying, currentIndex, mentors.length]);

  const getVisibleMentors = () => {
    if (!mentors.length) return [];
    const visible = [];
    for (let i = 0; i < Math.min(3, mentors.length); i++) {
      const index = (currentIndex + i) % mentors.length;
      visible.push({ ...mentors[index], originalIndex: index });
    }
    return visible;
  };

  if (loading) {
    return (
      <section className="py-20 gradient-purple text-center text-white">
        <LoadingSpinner />
      </section>
    );
  }

  if (!mentors.length) {
    return (
      <section className="py-20 gradient-purple text-center text-white">
        No mentors found. Approved mentors will appear here!
      </section>
    );
  }

  return (
    <section
      className="py-20 gradient-purple overflow-hidden relative"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Meet Our Mentors
          </h2>
          <p className="text-xl text-s2p-lavender">
            Only approved mentors are shown here
          </p>
        </div>
        <div className="relative max-w-6xl mx-auto">
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
          >
            <ChevronRight size={24} />
          </button>
          <div className="grid md:grid-cols-3 gap-8">
            {getVisibleMentors().map((mentor, index) => (
              <div
                key={`${mentor.originalIndex}-${currentIndex}`}
                className="bg-white p-6 rounded-2xl shadow-xl hover-lift animate-fade-in min-h-[320px] flex flex-col"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center mb-4">
                  {mentor.profileImage ? (
                    <img
                      src={mentor.profileImage}
                      alt={mentor.fullName}
                      className="w-16 h-16 rounded-full object-cover mr-4 shadow-lg"
                    />
                  ) : (
                    <div className="w-16 h-16 bg-s2p-primary rounded-full flex items-center justify-center mr-4">
                      <span className="text-2xl text-white font-bold">
                        {mentor.fullName?.charAt(0) || "?"}
                      </span>
                    </div>
                  )}
                  <div className="flex-1">
                    <h3 className="font-bold text-s2p-dark-plum text-lg">
                      {mentor.fullName}
                    </h3>
                    <p className="text-s2p-primary font-medium text-sm">
                      {mentor.jobTitle}
                    </p>
                    <p className="text-gray-600 text-xs">{mentor.company}</p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4 flex-1">
                  {mentor.about || "No bio available."}
                </p>
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <div className="flex items-center text-s2p-primary">
                    <span className="text-sm mr-1">{mentor.expertise}</span>
                  </div>
                  <div className="text-xs text-gray-500">
                    {mentor.yearsOfExperience || "-"} yrs exp
                  </div>
                </div>
                <div className="flex justify-end mt-4">
                  <button
                    className="px-4 py-2 rounded border border-s2p-primary text-s2p-primary bg-white hover:bg-s2p-pale transition-colors text-sm font-semibold"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!user) {
                        showAlert(
                          "Please login to your s2p student account before viewing a mentor profile."
                        );
                        return;
                      }
                      // TODO: Add navigation to mentor profile if logged in
                    }}
                  >
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-8 space-x-2">
            {mentors.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-white scale-125"
                    : "bg-white/50 hover:bg-white/75"
                }`}
              />
            ))}
          </div>
          {/* More arrow button to Mentors page - only if not logged in */}
          {!user && (
            <div className="flex justify-end mt-8">
              <button
                onClick={() =>
                  window.location.pathname !== "/Mentors"
                    ? window.location.assign("/Mentors")
                    : null
                }
                className="flex items-center gap-3 text-white hover:text-s2p-pale font-semibold text-lg px-6 py-3 rounded-full transition-colors group bg-s2p-primary/80 hover:bg-s2p-primary"
                aria-label="See more mentors"
              >
                More
                <svg
                  className="w-7 h-7 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default MentorCarousel;
