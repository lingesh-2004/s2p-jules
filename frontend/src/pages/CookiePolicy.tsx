import { Mail, MapPin } from "lucide-react";
import React from "react";

const CookiePolicy = () => (
  <div className="min-h-screen w-full flex flex-col items-center justify-start bg-white">
    <div className="max-w-3xl w-full mx-auto p-8 bg-gradient-to-r from-[#FAF5FF] to-[#F3E8FF] rounded-2xl shadow-lg mt-24 mb-16">
      <h1 className="text-4xl font-bold mb-6" style={{ color: "#5B21B6" }}>
        Cookies Policy for S2P App
      </h1>
      <p className="mb-2 text-gray-600">Last updated: May 23, 2025</p>
      <p className="mb-6 text-gray-700">
        This Cookies Policy explains how S2P (“Company,” “we,” “us,” and “our”)
        uses cookies and similar technologies to recognize you when you visit
        our website or use the S2P mobile application (“Service”). It explains
        what these technologies are, why we use them, and your rights to control
        our use of them.
      </p>
      <p className="mb-6 text-gray-700">
        In some cases, we may use cookies to collect personal information, or
        information that becomes personal when combined with other data.
      </p>
      <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: "#5B21B6" }}>
        What Are Cookies?
      </h2>
      <p className="mb-4 text-gray-700">
        Cookies are small text files that are placed on your computer or mobile
        device when you visit a website or use an app. They are widely used to
        make websites and applications work more efficiently, as well as to
        provide reporting information.
      </p>
      <p className="mb-4 text-gray-700">
        First-party cookies are set by us (S2P) and are used for essential
        functionality and performance.
      </p>
      <p className="mb-4 text-gray-700">
        Third-party cookies are set by external providers and enable features
        such as analytics, advertising, and social media integration.
      </p>
      <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: "#5B21B6" }}>
        Why We Use Cookies
      </h2>
      <ul className="mb-4 text-gray-700 list-disc pl-6">
        <li>
          <b>Essential Cookies</b> – Required for the core functionality of the
          S2P App (e.g., login, session management).
        </li>
        <li>
          <b>Performance Cookies</b> – Help us measure and improve the
          performance of our app and website.
        </li>
        <li>
          <b>Functionality Cookies</b> – Remember your preferences and
          personalize your experience.
        </li>
        <li>
          <b>Analytics Cookies</b> – Collect data on user behavior for analysis
          and improvement.
        </li>
        <li>
          <b>Advertising Cookies</b> – Deliver relevant ads and measure campaign
          performance.
        </li>
      </ul>
      <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: "#5B21B6" }}>
        Your Cookie Choices
      </h2>
      <ul className="mb-4 text-gray-700 list-disc pl-6">
        <li>
          Our Cookie Consent Manager – Allows you to choose which categories of
          cookies to accept or reject. Essential cookies cannot be disabled.
        </li>
        <li>
          Browser/App Settings – You can adjust your browser or device settings
          to block or delete cookies.
        </li>
        <li>
          If you reject certain cookies, some features of the S2P App may not
          function properly.
        </li>
      </ul>
      <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: "#5B21B6" }}>
        Similar Technologies
      </h2>
      <p className="mb-4 text-gray-700">
        In addition to cookies, we may use web beacons, tracking pixels, and
        similar technologies to monitor app usage, track conversions, and
        analyze engagement (e.g., in marketing emails).
      </p>
      <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: "#5B21B6" }}>
        Examples of Cookies We Use
      </h2>
      <table className="mb-6 w-full text-left border border-gray-200 rounded-lg overflow-hidden">
        <thead className="bg-s2p-lavender text-white">
          <tr>
            <th className="p-2">Name</th>
            <th className="p-2">Purpose</th>
            <th className="p-2">Provider</th>
            <th className="p-2">Type</th>
            <th className="p-2">Expiry</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b">
            <td className="p-2">S2P_SESSION</td>
            <td className="p-2">Maintains user session across the app</td>
            <td className="p-2">s2p.com</td>
            <td className="p-2">First-party cookie</td>
            <td className="p-2">Session</td>
          </tr>
          <tr className="border-b">
            <td className="p-2">PREF_USER</td>
            <td className="p-2">Stores user preferences (theme, language)</td>
            <td className="p-2">s2p.com</td>
            <td className="p-2">First-party cookie</td>
            <td className="p-2">1 year</td>
          </tr>
          <tr className="border-b">
            <td className="p-2">_GA</td>
            <td className="p-2">Google Analytics tracking</td>
            <td className="p-2">google.com</td>
            <td className="p-2">Third-party cookie</td>
            <td className="p-2">13 months</td>
          </tr>
          <tr>
            <td className="p-2">FB_PIXEL</td>
            <td className="p-2">Facebook Ads tracking</td>
            <td className="p-2">facebook.com</td>
            <td className="p-2">Third-party cookie</td>
            <td className="p-2">3 months</td>
          </tr>
        </tbody>
      </table>
      <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: "#5B21B6" }}>
        Contact Us
      </h2>
      <ul className="mb-4 text-gray-700 list-disc pl-6">
        <li>
          <Mail className="inline w-4 h-4 mr-1" /> Email: [your email]
        </li>
        <li>
          <MapPin className="inline w-4 h-4 mr-1" /> Address: [your address]
        </li>
      </ul>
    </div>
  </div>
);

export default CookiePolicy;
