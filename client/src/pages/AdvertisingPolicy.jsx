import React from "react";

const AdvertisingPolicy = () => {
  const sections = [
    {
      title: "1. Use of Advertising",
      content: [
        "Advertising helps support the operation, maintenance, and growth of our platform.",
        "We may work with the following advertising partners: Google AdSense, display advertising networks, sponsored content partners, and affiliate marketing programs.",
        "Advertisements allow us to offer our content free and accessible to all users.",
      ],
    },
    {
      title: "2. Clear Separation of Ads & Editorial Content",
      content: [
        "Advertisers have no influence over our reporting or editorial decisions.",
        "All news and articles are produced independently of commercial interests.",
        "Ads are always distinguishable from editorial content through formatting, labels, or placement.",
        "Editorial teams and advertising teams operate separately.",
        "We comply with ASCI (Advertising Standards Council of India) and FTC (Federal Trade Commission) guidelines for ad disclosures.",
      ],
    },
    {
      title: "3. Types of Ads We Display",
      content: [
        "Shraddha Media may display banner/display ads, in-article ads, video ads, limited pop-ups/overlays, native or sponsored ads (always clearly labeled), and mobile/responsive ad formats.",
        "All advertisements must comply with Google AdSense policies, ASCI guidelines, Indian advertising laws, and relevant digital advertising regulations.",
        "We do not allow ads that confuse or mislead readers.",
      ],
    },
    {
      title: "4. Sponsored Content",
      content: [
        "Sponsored content will be clearly labelled as “Sponsored”, “Paid Promotion”, or “Advertisement.”",
        "Sponsorship does not influence our editorial opinions, reviews, or ratings.",
        "Sponsored posts must meet our editorial quality standards and cannot contain misleading claims.",
        "Hidden advertising or undisclosed brand promotion is strictly prohibited.",
      ],
    },
    {
      title: "5. Affiliate Links",
      content: [
        "Some articles may include affiliate links to products or services.",
        "When users make purchases through these links, Shraddha Media may receive a commission at no extra cost to the user.",
        "Affiliate links are clearly disclosed, added only when relevant, and never allowed to influence editorial decisions.",
        "We maintain full editorial independence regardless of affiliate partnerships.",
      ],
    },
    {
      title: "6. Prohibited Advertising",
      content: [
        "Ads that are misleading, deceptive, or false are prohibited.",
        "Ads promoting illegal services, harmful activities, hate speech, violence, or adult content are not allowed.",
        "Ads violating Google AdSense or Indian advertising standards are removed.",
        "Unsafe ads for children or general audiences, or ads promoting scams, malware, or fraud are strictly prohibited.",
        "We reserve the right to remove any ad that violates our ethical standards or user safety guidelines.",
      ],
    },
    {
      title: "7. Third-Party Ad Networks & Cookies",
      content: [
        "Google and other third-party vendors may use cookies to deliver personalized ads, limit ad repetition, measure performance, and improve relevance.",
        "Users may opt out of personalized advertising via Google Ads Settings or www.aboutads.info.",
        "We do not share personally identifiable information (PII) with advertisers without explicit user consent.",
      ],
    },
    {
      title: "8. User Experience Commitment",
      content: [
        "Ads will not obstruct or interfere with content readability.",
        "Pop-ups and overlays are used sparingly and responsibly.",
        "Pages are optimized for speed and smooth display.",
        "Ads will not autoplay audio or video without user action.",
        "Advertisements must not mimic site content or mislead users.",
        "We continuously monitor ads for safety, relevance, and user experience.",
      ],
    },
    {
      title: "9. Reporting Problems with Ads",
      content: [
        "We welcome reader feedback regarding inappropriate advertisements.",
        "If you find an ad offensive, misleading, harmful, or unsafe, please contact us:",
        "Email: shraddhamedia.corp@gmail.com",
        "Website: www.shraddhamedia.com",
        "We will investigate and take appropriate action promptly.",
      ],
    },
  ];

  return (
    <main className="bg-white min-h-screen text-gray-900 px-4 sm:px-6 lg:px-20 py-12">
      {/* Header */}
      <header className="max-w-4xl mx-auto mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-2">
          Advertising Policy
        </h1>
        <p className="text-sm sm:text-base text-gray-500 text-center">
          Last Updated: February 2025
        </p>
        <p className="mt-6 text-base sm:text-lg leading-relaxed text-center">
          At Shraddha Media, we are committed to maintaining transparency, trust, and a safe reading experience for all visitors.
          This Advertising Policy outlines how advertising appears on{" "}
          <a href="https://www.shraddhamedia.com" className="underline hover:text-blue-600">
            www.shraddhamedia.com
          </a>{" "}
          and the ethical principles we follow when displaying commercial content.
        </p>
      </header>

      {/* Sections */}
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

export default AdvertisingPolicy;
