import React, { useState } from "react";

const DmcaPolicy = () => {
  const sections = [
    {
      title: "Copyright Ownership",
      content: [
        "All original content published on Shraddha Media is protected under applicable copyright laws, including the Indian Copyright Act, 1957, the DMCA, and international copyright treaties.",
        "We do not knowingly publish copyrighted material without permission.",
        "If copyrighted material is unintentionally published, we will remove or correct it promptly upon receiving proper notification.",
      ],
    },
    {
      title: "DMCA Compliance",
      content: [
        "Shraddha Media complies with the DMCA for international copyright protection.",
        "If you believe your copyrighted work has been used, reproduced, or distributed without authorization, you may submit a valid DMCA Takedown Notice.",
        "All legitimate copyright complaints are taken seriously and acted upon promptly.",
      ],
    },
    {
      title: "Filing a DMCA Notice",
      content: [
        "Your DMCA notice must include:",
        "• Identification of the copyrighted work claimed to be infringed",
        "• Exact URL(s) of the infringing material on our site",
        "• Contact information (Name, Email, Phone, Address)",
        "• Statement declaring good faith belief of unauthorized use",
        "• Statement that information is accurate and you are the copyright owner or authorized agent",
        "• Your physical or electronic signature",
        "Send your notice to: shraddhamedia.corp@gmail.com (Subject: DMCA Takedown Request – Shraddha Media)",
      ],
    },
    {
      title: "After Receiving a DMCA Notice",
      content: [
        "We review the claim, remove or disable access to the allegedly infringing material, notify the uploader, and attempt to resolve the complaint fairly and quickly.",
        "Repeat offenders may have accounts restricted or terminated.",
      ],
    },
    {
      title: "Counter-Notification",
      content: [
        "If your content was removed and you believe it was mistaken, you may file a counter-notice including:",
        "• Identification of the content removed",
        "• Your contact info",
        "• Statement under penalty of perjury that removal was a mistake",
        "• Consent to jurisdiction of courts",
        "• Your signature",
        "Upon valid counter-notice, we may restore content unless legal action is taken.",
      ],
    },
    {
      title: "Repeat Infringer Policy",
      content: [
        "Users who repeatedly violate copyright laws may have accounts restricted or terminated.",
        "Content repeatedly flagged may result in broader platform restrictions.",
        "We comply with DMCA Safe Harbor requirements where applicable.",
      ],
    },
    {
      title: "No Legal Advice",
      content: [
        "This document is for informational purposes only and does not constitute legal advice.",
        "For guidance, consult a qualified attorney.",
      ],
    },
    {
      title: "Contact Information",
      content: [
        "For all copyright, DMCA, or content-related enquiries:",
        "Email: shraddhamedia.corp@gmail.com",
        "Website: www.shraddhamedia.com",
        "We aim to respond promptly to valid copyright requests.",
      ],
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleSection = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <main className="bg-white min-h-screen py-12 px-4 sm:px-6 lg:px-24">
      {/* Header */}
      <header className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl font-bold mb-2 text-gray-900">DMCA / Copyright Policy</h1>
        <p className="text-gray-500 text-sm sm:text-base mb-4">Last Updated: February 2025</p>
        <p className="text-gray-900 sm:text-lg leading-relaxed">
          Shraddha Media respects the intellectual property rights of creators, copyright holders, and contributors.
          This policy explains how we address copyright concerns and respond to DMCA takedown notices.
        </p>
      </header>

      {/* Accordion Sections */}
      <section className="max-w-3xl mx-auto space-y-4">
        {sections.map((section, idx) => (
          <div
            key={idx}
            className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow duration-300 border border-gray-200"
          >
            <button
              onClick={() => toggleSection(idx)}
              className="w-full text-left px-6 py-4 focus:outline-none flex justify-between items-center"
            >
              <h2 className="text-xl font-semibold text-gray-900">{section.title}</h2>
              <span className="text-gray-500 text-2xl">{openIndex === idx ? "−" : "+"}</span>
            </button>
            {openIndex === idx && (
              <div className="px-6 pb-6 text-gray-900 sm:text-base space-y-2">
                {section.content.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            )}
          </div>
        ))}
      </section>
    </main>
  );
};

export default DmcaPolicy;
