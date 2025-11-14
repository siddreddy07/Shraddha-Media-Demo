import React from "react";

export default function GrievanceRedressalPolicy() {
  return (
    <main className="w-full min-h-screen bg-white text-gray-800 px-6 py-16 flex justify-center">
      <div className="w-full max-w-5xl">
        {/* Header */}
        <header className="mb-10 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Grievance Redressal Mechanism – Shraddha Media
          </h1>
          <p className="text-sm text-gray-500">
            <strong>Last Updated:</strong> February 2025
          </p>
          <p className="text-red-600 font-medium mt-1 text-sm">
            (Compliant with IT Rules, 2021 – India)
          </p>
        </header>

        {/* Content */}
        <section className="space-y-6 text-[15px] leading-relaxed">
          <p>
            Shraddha Media is committed to addressing reader concerns fairly,
            transparently, and within prescribed timeframes. In accordance with
            Indian digital media rules, we offer a formal system for raising
            grievances related to content published on our platform.
          </p>

          <p>
            Our designated <strong>Grievance Officer</strong> serves as the primary
            point of contact for complaints involving factual inaccuracies,
            ethical concerns, privacy violations, or other content-related
            issues. Complaints should clearly describe the issue and include the
            relevant article URL and supporting information.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-8">
            What a Valid Grievance Must Include
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Name and contact details of the complainant</li>
            <li>URL of the content in question</li>
            <li>A clear description of the concern</li>
            <li>Supporting documents, if applicable</li>
            <li>A declaration that all information provided is accurate</li>
          </ul>

          <p>
            The Grievance Officer will acknowledge all complaints within
            <strong> 48 hours</strong> and issue a response or resolution within
            <strong> 15 working days</strong>. Where necessary, corrections or removals
            will be carried out in accordance with Shraddha Media’s editorial and
            corrections policies.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-8">
            Contact for Grievances
          </h2>
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
            <p>
              <strong>Email:</strong> shraddhamedia.corp@gmail.com
            </p>
          </div>

          <p className="mt-6">
            We maintain a formal record of all complaints received and actions
            taken to ensure full compliance with the <strong>IT Rules, 2021</strong>.
          </p>
        </section>
      </div>
    </main>
  );
}
