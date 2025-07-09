
const BenefitsSection = () => {
  const benefits = [
    {
      icon: "🎯",
      title: "Structured Learning Path",
      description: "Follow a carefully designed program that takes you from basics to advanced professional skills."
    },
    {
      icon: "🤝",
      title: "Expert Mentorship",
      description: "Get guidance from industry professionals who understand the current market demands and trends."
    },
    {
      icon: "💼",
      title: "Internships",
      description: "Work on actual real-world projects during internships that build your portfolio and demonstrate your capabilities."
    },
    {
      icon: "🌐",
      title: "Form Connections",
      description: "Connect with professionals, peers, and institutions from around the  to expand your opportunities."
    },
    {
      icon: "📊",
      title: "Skill Assessments",
      description: "Regular evaluations and feedback to track your progress and identify areas for improvement."
    },
    {
      icon: "🚀",
      title: "Hands-On Trainning",
      description: "Recieve hands on training from experienced professionals at Tarcin Robotic LLP."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-s2p-dark-plum mb-4">
            What's in it for you?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the comprehensive benefits that make S2P the perfect platform for your professional growth
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-s2p-pale to-white p-8 rounded-2xl shadow-lg hover-lift animate-fade-in border border-s2p-lavender/30"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-bold text-s2p-dark-plum mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
