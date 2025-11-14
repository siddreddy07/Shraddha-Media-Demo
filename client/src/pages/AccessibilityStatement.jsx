import React from "react";

export default function AccessibilityStatement() {
  return (
    <div className="w-full bg-white min-h-screen flex justify-center px-6 py-12">
      <div className="w-full max-w-4xl bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          Accessibility Statement – Shraddha Media
        </h1>
        <p className="text-sm text-gray-600 mb-10">Last Updated: February 2025</p>

        <div className="text-gray-800 leading-relaxed space-y-6 text-[17px]">
          <p>
            Shraddha Media is committed to offering an inclusive reading experience for all
            users, including those with disabilities. We believe that access to information
            should not be limited by physical, sensory, or technological barriers.
          </p>

          <p>
            Our website is developed with accessibility in mind, ensuring compatibility with
            assistive technologies and usability tools. We aim to align with WCAG 2.1 Level AA
            standards by prioritizing clear layouts, readable typography, keyboard navigation,
            and meaningful alt text.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6">Accessibility measures on our website include:</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Structured headings for easy screen-reader navigation</li>
            <li>High contrast text for better readability</li>
            <li>Keyboard-friendly menus and buttons</li>
            <li>Descriptive alternative text for images where applicable</li>
            <li>Mobile-responsive design</li>
          </ul>

          <p>
            We continuously review and update our features to improve accessibility. Users who
            encounter difficulties or identify accessibility gaps are encouraged to contact us
            at <span className="font-semibold">shraddhamedia.corp@gmail.com</span> so we can
            take corrective action promptly.
          </p>
        </div>
      </div>
    </div>
  );
}
