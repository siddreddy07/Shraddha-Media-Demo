import React from "react";

export default function OwnershipFundingDisclosure() {
  return (
    <main className="w-full min-h-screen bg-white text-gray-900 px-6 py-14 flex justify-center">
      <article className="w-full max-w-4xl prose prose-lg">
        <h1 className="text-3xl font-bold tracking-tight mb-4">
          Ownership & Funding Disclosure – Shraddha Media
        </h1>

        <p className="text-sm text-gray-500 mb-10">Last Updated: February 2025</p>

        <p>
          Shraddha Media is an independently owned digital news platform headquartered in Hyderabad, Telangana. We operate without ties to political organisations, corporate networks, or external investors. This independence allows us to report without bias or influence.
        </p>

        <p>
          Our financial model is transparent. We are primarily supported through online advertising and limited, clearly labeled sponsored collaborations. Editorial and business operations are kept strictly separate to prevent commercial influence on our reporting.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Sources of funding include:</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Display advertising (including Google AdSense)</li>
          <li>Sponsored features that are clearly marked</li>
          <li>Occasional affiliate links that never influence editorial choices</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Shraddha Media does not accept:</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Political donations or campaign funding</li>
          <li>Payments that require modifying editorial content</li>
          <li>Financial contributions tied to specific coverage</li>
        </ul>

        <p className="mt-8">
          Our goal is to maintain a newsroom driven by public interest—not external agendas.
        </p>
      </article>
    </main>
  );
}
