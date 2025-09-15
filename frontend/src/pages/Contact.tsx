import JoinUsSection from "@/components/sections/JoinUsSection";

const contactCards = [
  {
    title: "Write us a Mail",
    icon: (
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
    ),
    content: (
      <div>
        <a href="mailto:info@s2p.com" className="block hover:underline">
          info@s2p.com
        </a>
        <a href="mailto:support@s2p.com" className="block hover:underline">
          support@s2p.com
        </a>
      </div>
    ),
  },
  {
    title: "Make us a Call",
    icon: (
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
    ),
    content: (
      <div>
        <a href="tel:+1234567890" className="block hover:underline">
          +1 234 567 890
        </a>
        <a href="tel:+0987654321" className="block hover:underline">
          +0 987 654 321
        </a>
      </div>
    ),
  },
  {
    title: "Reach us at Office",
    icon: (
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
          d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6 5.87V4a2 2 0 00-2-2H7a2 2 0 00-2 2v16m10 0V4a2 2 0 012-2h2a2 2 0 012 2v16"
        />
      </svg>
    ),
    content: (
      <div>
        <div>123 S2P Street, Tech City</div>
        <div>Suite 456, Innovation Park</div>
        <div>Country, ZIP 12345</div>
      </div>
    ),
  },
  {
    title: "Connect with us",
    icon: (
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
    ),
    content: (
      <div className="flex gap-4 mt-2">
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
        >
          <svg
            className="w-6 h-6 text-blue-600 hover:text-blue-800"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.877v-6.987h-2.54v-2.89h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.632.771-1.632 1.562v1.875h2.773l-.443 2.89h-2.33v6.987C18.343 21.128 22 16.991 22 12z" />
          </svg>
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Twitter"
        >
          <svg
            className="w-6 h-6 text-blue-400 hover:text-blue-600"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M22.46 6c-.77.35-1.6.59-2.46.7a4.3 4.3 0 001.88-2.37 8.59 8.59 0 01-2.72 1.04A4.28 4.28 0 0016.11 4c-2.37 0-4.29 1.92-4.29 4.29 0 .34.04.67.11.99C7.69 9.09 4.07 7.38 1.64 4.9c-.37.64-.58 1.39-.58 2.19 0 1.51.77 2.84 1.95 3.62-.72-.02-1.4-.22-1.99-.55v.06c0 2.11 1.5 3.87 3.5 4.27-.36.1-.74.16-1.13.16-.28 0-.54-.03-.8-.08.54 1.68 2.12 2.9 3.99 2.93A8.6 8.6 0 012 19.54c-.29 0-.57-.02-.85-.05A12.13 12.13 0 007.29 21c7.55 0 11.68-6.26 11.68-11.68 0-.18-.01-.36-.02-.54A8.18 8.18 0 0022.46 6z" />
          </svg>
        </a>
        <a
          href="https://linkedin.com"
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
      </div>
    ),
  },
];

const Contact = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header (reuse site header if available) */}
      <header className="bg-gradient-to-r from-s2p-primary to-s2p-dark-plum py-8 text-white text-center">
        <h1 className="text-4xl md:text-5xl font-bold">Contact Us</h1>
        <p className="text-lg mt-2">We'd love to hear from you!</p>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Left: Join Us Form with Tabs */}
          <div className="bg-white rounded-3xl shadow-xl border border-s2p-lavender/30 p-6 md:p-10">
            <JoinUsSection />
          </div>

          {/* Right: Contact Info Cards */}
          <div className="flex flex-col gap-6">
            {contactCards.map((card) => (
              <div
                key={card.title}
                className="flex items-start gap-4 bg-s2p-pale rounded-2xl shadow border border-s2p-lavender/30 p-6"
              >
                <div className="flex-shrink-0">{card.icon}</div>
                <div>
                  <div className="font-semibold text-lg text-s2p-dark-plum mb-1">
                    {card.title}
                  </div>
                  <div className="text-gray-700 text-base">{card.content}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Google Maps Iframe */}
        <div className="mt-12 rounded-3xl overflow-hidden shadow-xl border border-s2p-lavender/30">
          <iframe
            title="S2P Office Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019123456789!2d-122.419415684681!3d37.7749297797597!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c5b5b5b5b%3A0x5b5b5b5b5b5b5b5b!2s123%20S2P%20Street%2C%20Tech%20City!5e0!3m2!1sen!2sus!4v1631234567890!5m2!1sen!2sus"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </main>

      {/* Footer (reuse site footer if available) */}
      <footer className="bg-gradient-to-r from-s2p-primary to-s2p-dark-plum py-6 text-white text-center mt-12">
        <div className="text-base">
          &copy; {new Date().getFullYear()} S2P Community. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Contact;
