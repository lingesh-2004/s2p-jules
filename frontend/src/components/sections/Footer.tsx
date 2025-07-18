
const Footer = () => {
  const quickLinks = [
    "About Us", "Programs", "Mentors", "Events", "Success Stories", "Contact"
  ];

  const socialLinks = [
    { name: "LinkedIn", icon: "💼" },
    { name: "Instagram", icon: "📸" },
  ];

  return (
    <footer className="gradient-purple text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold mb-4">S2P Platform</h3>
            <p className="text-s2p-lavender mb-6 max-w-md leading-relaxed">
              Empowering students to transform into professionals through 
              structured learning, mentorship, and real-world experience.
            </p>
            <div className="text-sm text-s2p-lavender">
              Powered by <span className="font-semibold">Tarcin Robotic LLP</span>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-s2p-lavender hover:text-white transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Get in Touch</h4>
            <div className="space-y-3 text-s2p-lavender">
              <div>📧 mail id</div>
              <div>📞 contact no</div>
              <div>📍 address</div>
            </div>
            
            {/* Social Links */}
            <div className="flex space-x-4 mt-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 bg-s2p-lavender/20 rounded-full flex items-center justify-center hover:bg-s2p-lavender/40 transition-colors duration-300"
                >
                  <span className="text-lg">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-s2p-lavender/30 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-s2p-lavender text-sm mb-4 md:mb-0">
            © 2024 S2P Platform by Tarcin Robotic LLP. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm text-s2p-lavender">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
