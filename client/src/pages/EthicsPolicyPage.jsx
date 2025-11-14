import React from "react";

export default function EthicsPolicyPage() {
  return (
    <main className="w-full min-h-screen bg-gray-50 text-gray-800 flex justify-center px-6 py-16">
      <div className="w-full max-w-4xl bg-white shadow-sm border border-gray-200 rounded-3xl p-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Ethics Policy – Shraddha Media</h1>
        <p className="text-sm text-gray-500 mb-10">Last Updated: February 2025</p>

        <p className="text-lg leading-relaxed mb-6">
          Shraddha Media is founded on the belief that ethical journalism is essential for a
          well-informed society. Every piece of content published on our platform is rooted in
          honesty, accuracy, independence, fairness, and respect for the truth. This Ethics Policy
          outlines the principles that guide our newsroom and the standards our writers and editors
          follow every day.
        </p>

        <p className="text-lg leading-relaxed mb-6">
          We maintain complete editorial independence and ensure that no political, commercial, or
          personal interest interferes with the creation of our journalism. Reporters must disclose
          any conflicts of interest and refrain from accepting gifts, favors, or compensation that
          could compromise neutrality.
        </p>

        <p className="text-lg leading-relaxed mb-6">
          We value transparency in our newsgathering and publishing processes. Information must be
          attributed to credible sources, and anonymous sources are used sparingly and only with the
          approval of senior editors. Our commitment extends to treating all individuals with
          dignity, especially when reporting on sensitive subjects.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-5">Key Ethical Commitments</h2>
        <ul className="list-disc pl-6 space-y-3 text-lg leading-relaxed">
          <li>Truthful and verified reporting</li>
          <li>No fabrication, manipulation, or deliberate omission of facts</li>
          <li>Respectful treatment of minors, victims, and vulnerable communities</li>
          <li>Avoidance of stereotypes, discrimination, and inflammatory language</li>
          <li>Immediate correction of factual errors</li>
        </ul>

        <p className="text-lg leading-relaxed mt-10">
          We hold ourselves accountable to these standards and encourage readers to write to us at
          <span className="font-medium"> shraddhamedia.corp@gmail.com </span>
          with concerns or questions.
        </p>
      </div>
    </main>
  );
}