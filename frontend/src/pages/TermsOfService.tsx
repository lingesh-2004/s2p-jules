import { Mail, MapPin } from "lucide-react";
import React from "react";

const TermsOfService = () => (
  <div className="min-h-screen w-full flex flex-col items-center justify-start bg-white">
    <div className="max-w-3xl w-full mx-auto p-8 bg-gradient-to-r from-[#FAF5FF] to-[#F3E8FF] rounded-2xl shadow-lg mt-24 mb-16">
      <h1 className="text-4xl font-bold mb-6" style={{ color: "#5B21B6" }}>
        Terms of Service
      </h1>
      <p className="mb-2 text-gray-600">Effective Date: [Insert Date]</p>
      <p className="mb-2 text-gray-600">Last Updated: [Insert Date]</p>
      <p className="mb-6 text-gray-700">
        S2P (“we,” “our,” or “us”) values your privacy and is committed to
        protecting your personal information. This Privacy Policy outlines how
        we collect, use, and safeguard the data you provide when using our
        mobile application (“S2P App”).
      </p>
      <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: "#5B21B6" }}>
        1. Information We Collect
      </h2>
      <p className="mb-4 text-gray-700">
        We may collect the following types of information:
      </p>
      <ul className="mb-4 text-gray-700 list-disc pl-6">
        <li>
          <b>Personal Information:</b> Name, email address, phone number, and
          any other details you provide when creating an account or contacting
          us.
        </li>
        <li>
          <b>Usage Data:</b> Information about how you interact with the app,
          including pages viewed, features used, and time spent.
        </li>
        <li>
          <b>Device Information:</b> Device type, operating system, IP address,
          and app version.
        </li>
        <li>
          <b>Location Data (if applicable):</b> Your GPS location when you use
          location-based features.
        </li>
      </ul>
      <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: "#5B21B6" }}>
        2. How We Use Your Information
      </h2>
      <ul className="mb-4 text-gray-700 list-disc pl-6">
        <li>Providing and improving our services.</li>
        <li>Personalizing your app experience.</li>
        <li>Processing your requests and responding to inquiries.</li>
        <li>
          Sending you important updates, alerts, or promotional messages (if
          opted in).
        </li>
        <li>Ensuring security and preventing fraud.</li>
      </ul>
      <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: "#5B21B6" }}>
        3. Data Sharing and Disclosure
      </h2>
      <ul className="mb-4 text-gray-700 list-disc pl-6">
        <li>
          We do not sell your personal information. However, we may share it in
          the following cases:
        </li>
        <li>With service providers who assist in operating the app.</li>
        <li>If required by law or legal process.</li>
        <li>To protect our rights, security, or property.</li>
      </ul>
      <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: "#5B21B6" }}>
        4. Data Storage and Security
      </h2>
      <p className="mb-4 text-gray-700">
        We take reasonable measures to protect your personal data from
        unauthorized access, alteration, or destruction. However, no method of
        transmission or storage is 100% secure.
      </p>
      <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: "#5B21B6" }}>
        5. Your Rights
      </h2>
      <ul className="mb-4 text-gray-700 list-disc pl-6">
        <li>Request access to your personal data.</li>
        <li>Update or correct your information.</li>
        <li>Request deletion of your account and data.</li>
        <li>Opt out of marketing communications.</li>
      </ul>
      <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: "#5B21B6" }}>
        6. Third-Party Links and Services
      </h2>
      <p className="mb-4 text-gray-700">
        The S2P App may contain links to third-party services. We are not
        responsible for the privacy practices of these external sites or apps.
      </p>
      <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: "#5B21B6" }}>
        7. Changes to This Privacy Policy
      </h2>
      <p className="mb-4 text-gray-700">
        We may update this Privacy Policy from time to time. Updates will be
        posted with a revised “Last Updated” date.
      </p>
      <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: "#5B21B6" }}>
        8. Contact Us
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

export default TermsOfService;
