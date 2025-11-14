import React from "react";

const EditorialGuidelines = () => {
  return (
    <main className="bg-white min-h-screen text-black px-4 sm:px-6 lg:px-20 py-12">
      {/* Page Header */}
      <header className="max-w-3xl mx-auto mb-10 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Editorial Guidelines</h1>
        <p className="text-sm sm:text-base text-gray-600">Last Updated: February 2025</p>
        <p className="mt-4 text-base sm:text-lg leading-relaxed">
          Shraddha Media is committed to producing journalism that is accurate, ethical, independent, and responsible.
          These Editorial Guidelines define the values, processes, and standards that shape all content published on
          <a href="https://www.shraddhamedia.com" className="underline hover:text-gray-800 ml-1">www.shraddhamedia.com</a>.
        </p>
      </header>

      {/* Content Sections */}
      <section className="max-w-3xl mx-auto space-y-8">

        {/* Section 1 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">1. Accuracy & Verification</h2>
          <ul className="list-disc list-inside space-y-2 text-base sm:text-lg leading-relaxed">
            <li>Fact-check all claims, statements, and data points before publication.</li>
            <li>Use credible, authoritative, and verifiable sources.</li>
            <li>Validate information through cross-referencing whenever possible.</li>
            <li>Avoid speculation, exaggeration, or unverified assumptions.</li>
            <li>Correct inaccuracies promptly and transparently, following our Corrections Policy.</li>
          </ul>
        </div>

        {/* Section 2 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">2. Independence & Integrity</h2>
          <ul className="list-disc list-inside space-y-2 text-base sm:text-lg leading-relaxed">
            <li>Maintain strict editorial independence free from political, commercial, or personal influence.</li>
            <li>Editorial decisions are made solely by the newsroom based on public interest and journalistic standards.</li>
            <li>Advertisers or sponsors do not influence story selection, headlines, or editorial conclusions.</li>
          </ul>
        </div>

        {/* Section 3 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">3. Fairness & Balance</h2>
          <ul className="list-disc list-inside space-y-2 text-base sm:text-lg leading-relaxed">
            <li>Present facts objectively and seek multiple viewpoints when necessary.</li>
            <li>Provide proper context to avoid misinterpretation.</li>
            <li>Avoid one-sided narratives and sensationalism.</li>
            <li>Ensure headlines accurately reflect the story.</li>
          </ul>
        </div>

        {/* Section 4 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">4. Transparency</h2>
          <ul className="list-disc list-inside space-y-2 text-base sm:text-lg leading-relaxed">
            <li>Attribute information to legitimate sources.</li>
            <li>Explain when anonymous sources are used and why anonymity was granted.</li>
            <li>Clearly differentiate news, opinion, and analysis.</li>
            <li>Declare when stories include sponsored or paid content.</li>
          </ul>
        </div>

        {/* Section 5 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">5. Respect & Sensitivity</h2>
          <ul className="list-disc list-inside space-y-2 text-base sm:text-lg leading-relaxed">
            <li>Exercise care when reporting on crime, legal matters, children, victims, health, accidents, disasters, or sensitive issues.</li>
            <li>Avoid hate speech, discriminatory language, and privacy violations.</li>
            <li>Protect the dignity and safety of individuals featured in coverage.</li>
          </ul>
        </div>

        {/* Section 6 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">6. Originality & Plagiarism</h2>
          <ul className="list-disc list-inside space-y-2 text-base sm:text-lg leading-relaxed">
            <li>All content must be original and properly credited.</li>
            <li>No copying or reproduction from other publishers without permission.</li>
            <li>AI-assisted content must be verified and approved by human editors.</li>
            <li>Uphold copyright laws and contributor compliance.</li>
          </ul>
        </div>

        {/* Section 7 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">7. Visual Media Standards</h2>
          <ul className="list-disc list-inside space-y-2 text-base sm:text-lg leading-relaxed">
            <li>Verify source, date, and origin of images and videos.</li>
            <li>Conduct reverse image searches when needed.</li>
            <li>Avoid manipulated, misleading, or AI-altered visuals.</li>
            <li>Label illustrative or representational visuals clearly.</li>
            <li>Follow ethical guidelines for photos of minors or vulnerable individuals.</li>
          </ul>
        </div>

        {/* Section 8 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">8. User-Generated Content</h2>
          <ul className="list-disc list-inside space-y-2 text-base sm:text-lg leading-relaxed">
            <li>Moderate user submissions, comments, or contributions strictly.</li>
            <li>Remove abusive, misleading, defamatory, or plagiarized content.</li>
            <li>Repeated violations may result in restrictions or removal of access.</li>
          </ul>
        </div>

        {/* Section 9 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">9. Corrections & Accountability</h2>
          <ul className="list-disc list-inside space-y-2 text-base sm:text-lg leading-relaxed">
            <li>Respond promptly to reported inaccuracies.</li>
            <li>Issue clear correction notes for major errors.</li>
            <li>Label updates clearly for evolving stories.</li>
            <li>Encourage reader feedback to maintain accuracy and transparency.</li>
          </ul>
        </div>

      </section>
    </main>
  );
};

export default EditorialGuidelines;
