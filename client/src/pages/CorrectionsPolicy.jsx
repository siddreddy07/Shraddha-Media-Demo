import React from "react";

const CorrectionsPolicy = () => {
  const sections = [
    {
      title: "1. Commitment to Correcting Errors",
      content: [
        "We take full responsibility for the accuracy of information on our platform.",
        "If factual inaccuracies, outdated information, misquotes, or misleading statements are identified, we correct them as quickly as possible.",
        "Corrections are made regardless of whether an error is detected by our editorial team or reported by our readers.",
        "We do not hide or silently fix major factual issues that may mislead readers.",
        "Significant corrections include a public correction note for transparency.",
        "Our goal is to maintain trust and uphold the integrity of our journalism.",
      ],
    },
    {
      title: "2. Types of Corrections",
      content: [
        "Minor Corrections: small, non-substantive issues such as typographical errors, spelling mistakes, minor grammar adjustments, and formatting inconsistencies. If these do not affect the meaning of the content, they may be corrected without a formal note.",
        "Major Corrections: substantial issues that may affect reader understanding, such as incorrect facts or numbers, wrong names, places, or dates, misinterpretation of data, misreported quotes or statements, statements that change the meaning of the story, or misleading/incomplete information. Major corrections are clearly noted at the bottom of the article, along with a brief explanation of what was corrected and why.",
      ],
    },
    {
      title: "3. Updates to Content",
      content: [
        "Articles may be updated for reasons unrelated to errors, such as adding new information, reflecting ongoing developments, providing additional context, or improving clarity.",
        'Such changes are labeled “Update” rather than “Correction.” Updates clarify or expand content but do not indicate an error in the original version.',
      ],
    },
    {
      title: "4. Retractions",
      content: [
        "In rare circumstances, we may retract an article. Retractions occur when the entire story is found to be inaccurate, claims cannot be verified even after rechecking, ethical or legal standards were violated, or content was found to be misleading beyond correction.",
        "In such cases, a clear Retraction Notice is added to the page, or the article may be removed entirely with an explanation provided.",
        "Retractions are handled with full transparency to maintain reader trust.",
      ],
    },
    {
      title: "5. Correction Timelines",
      content: [
        "Minor issues are usually corrected immediately upon detection.",
        "Major factual corrections are generally resolved within 24–72 hours, after verification by a senior editor.",
        "If a correction requires additional investigation or external verification, we may extend this timeline and update the reader accordingly.",
      ],
    },
    {
      title: "6. Reader Submissions & Feedback",
      content: [
        "We strongly encourage reader participation in maintaining accuracy.",
        "If you notice any error or believe information needs clarification, please contact us at:",
        "Email: shraddhamedia.corp@gmail.com",
        "Website: www.shraddhamedia.com",
        "We review all reader submissions and take corrective action where appropriate.",
      ],
    },
  ];

  return (
    <main className="bg-white min-h-screen text-gray-900 px-4 sm:px-6 lg:px-20 py-12">
      {/* Page Header */}
      <header className="max-w-4xl mx-auto mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-2">
          Corrections Policy
        </h1>
        <p className="text-sm sm:text-base text-gray-500 text-center">
          Last Updated: February 2025
        </p>
        <p className="mt-6 text-base sm:text-lg leading-relaxed text-center">
          At Shraddha Media, we uphold the highest standards of accuracy, transparency, and accountability.
          Our commitment to responsible journalism includes correcting mistakes promptly, clearly, and openly.
          This Corrections Policy explains how we address errors across all content published on{" "}
          <a href="https://www.shraddhamedia.com" className="underline hover:text-blue-600">
            www.shraddhamedia.com
          </a>.
        </p>
      </header>

      {/* Policy Sections */}
      <section className="max-w-4xl mx-auto space-y-8">
        {sections.map((section, idx) => (
          <div
            key={idx}
            className="bg-white border border-gray-200 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <h2 className="text-2xl font-semibold mb-4">{section.title}</h2>
            <ul className="list-disc list-inside space-y-2 text-base sm:text-lg leading-relaxed">
              {section.content.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </main>
  );
};

export default CorrectionsPolicy;
