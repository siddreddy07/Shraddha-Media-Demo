import React from "react";

const FactCheckingPolicy = () => {
  return (
    <main className="bg-white min-h-screen text-gray-900 px-4 sm:px-6 lg:px-20 py-12">
      {/* Page Header */}
      <header className="max-w-4xl mx-auto mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-2">
          Fact-Checking Policy
        </h1>
        <p className="text-sm sm:text-base text-gray-500 text-center">
          Last Updated: February 2025
        </p>
        <p className="mt-6 text-base sm:text-lg leading-relaxed text-center">
          At Shraddha Media, we are committed to delivering accurate, reliable,
          and trustworthy information to our readers. This Fact-Checking Policy
          describes the standards, procedures, and principles we follow to
          verify content published on{" "}
          <a href="https://www.shraddhamedia.com" className="underline hover:text-blue-600">
            www.shraddhamedia.com
          </a>.
        </p>
      </header>

      {/* Sections */}
      <section className="max-w-4xl mx-auto space-y-8">
        {/* Section Template */}
        {[
          {
            title: "1. Our Commitment to Accuracy",
            content: [
              "We prioritize factual accuracy in all forms of content, including articles, videos, interviews, graphics, and reports.",
              "All information is thoroughly reviewed before publication.",
              "We do not publish unverified, misleading, or speculative claims.",
              "Our editorial decisions remain independent of political, commercial, or personal influence.",
              "Each story is reviewed by an editor responsible for verifying its accuracy.",
            ],
          },
          {
            title: "2. Verification of Information",
            content: [
              "To ensure correctness, we verify facts using credible and authoritative sources such as official government or institutional websites, verified press releases, public records, reputable national and international news organizations, subject-matter experts, academic journals, research papers, and statistical surveys.",
              "We do NOT rely on unverified social media posts, rumors, anonymous forwarded messages, conspiracy or fringe sources. Any information lacking trustworthy evidence is excluded.",
            ],
          },
          {
            title: "3. Use of Multiple Sources",
            content: [
              "Key facts are cross-checked with at least two independent, reliable sources whenever possible.",
              "When information from different sources conflicts, we investigate further before including it.",
              "If clarity is not achievable, we clearly attribute statements to their source and mark them as developing or disputed.",
            ],
          },
          {
            title: "4. Handling Sensitive Information",
            content: [
              "Sensitive topics such as crime, legal matters, health, minors, public safety, and tragedies require heightened verification.",
              "We avoid sensationalism or speculation.",
              "We present information with care and respect for affected individuals.",
              "We follow ethical journalism guidelines and legal requirements.",
            ],
          },
          {
            title: "5. Anonymous Sources",
            content: [
              "Anonymous or confidential sources are used only when necessary and under strict conditions.",
              "The information must be of strong public interest.",
              "The source must have direct, first-hand knowledge.",
              "Their identity must be verified privately by our editorial team.",
              "Additional documentation or evidence must support their claim.",
              "No article is ever based solely on anonymous statements.",
            ],
          },
          {
            title: "6. Corrections & Updates",
            content: [
              "Maintaining transparency is essential. When errors occur, we correct mistakes promptly (usually within 24–72 hours) once verified.",
              "Minor corrections (typos, phrasing) may be done silently if they do not alter meaning.",
              "Major corrections are clearly marked at the bottom of the article.",
              "Updates adding new information are labeled “Update”, not “Correction”.",
              "Readers can report errors at: shraddhamedia.corp@gmail.com",
            ],
          },
          {
            title: "7. Verification of Images & Videos",
            content: [
              "For all visual content, we conduct manual and digital checks including reverse image searches and metadata inspection.",
              "We compare content with official or original footage.",
              "We check for editing, manipulation, AI-generated visuals, or misrepresentation.",
              "We never publish manipulated or misleading media.",
            ],
          },
          {
            title: "8. Use of AI Tools",
            content: [
              "AI tools may assist in drafting or background research, but all AI-generated information is independently verified by human editors.",
              "AI outputs are treated as secondary and never used as primary evidence.",
              "Final editorial decisions are always made by human journalists.",
            ],
          },
          {
            title: "9. Reader Feedback & Participation",
            content: [
              "We value our readers’ contributions in maintaining accuracy.",
              "If you spot an error, inconsistency, outdated detail, or have additional evidence, email us at shraddhamedia.corp@gmail.com",
              "Visit our website: www.shraddhamedia.com",
              "We review all feedback and take corrective action where necessary.",
            ],
          },
        ].map((section, index) => (
          <div
            key={index}
            className="bg-white shadow-md border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300"
          >
            <h2 className="text-2xl font-semibold mb-4">{section.title}</h2>
            <ul className="list-disc list-inside space-y-2 text-base sm:text-lg leading-relaxed">
              {section.content.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </main>
  );
};

export default FactCheckingPolicy;
