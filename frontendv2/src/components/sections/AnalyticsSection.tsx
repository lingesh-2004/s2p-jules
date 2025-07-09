
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";

const AnalyticsSection = () => {
  const studentsCount = useAnimatedCounter({ end: 2500, duration: 2500 });
  const mentorsCount = useAnimatedCounter({ end: 150, duration: 2000 });
  const eventsCount = useAnimatedCounter({ end: 120, duration: 2200 });
  const institutionsCount = useAnimatedCounter({ end: 45, duration: 1800 });

  const stats = [
    { label: "Students Enrolled", value: studentsCount, suffix: "+" },
    { label: "Mentors Onboarded", value: mentorsCount, suffix: "+" },
    { label: "Events Conducted", value: eventsCount, suffix: "+" },
    { label: "Institutions Involved", value: institutionsCount, suffix: "+" }
  ];

  return (
    <section className="py-20 gradient-purple">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Impact
          </h2>
          <p className="text-xl text-s2p-lavender">
            Making a difference in the lives of students across the globe
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center glass-effect p-8 rounded-2xl hover-lift">
              <div className="text-4xl md:text-6xl font-bold text-white mb-2">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-s2p-lavender text-sm md:text-base font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AnalyticsSection;