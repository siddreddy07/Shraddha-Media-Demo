import React from "react";
import { Link, Outlet } from "react-router-dom";

export default function PoliciesLayout() {
  const links = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/cookie-policy", label: "Cookie Policy" },
  { href: "/editorial-guidelines", label: "Editorial Guidelines" },
  { href: "/fact-checking-policy", label: "Fact-Checking Policy" },
  { href: "/corrections-policy", label: "Corrections Policy" },
  { href: "/advertising-policy", label: "Advertising Policy" },
  { href: "/dmca-copyright-policy", label: "DMCA / Copyright" },
  { href: "/ethics-policy", label: "Ethics Policy" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/owner-disclaimer", label: "Ownership & Funding" },
  { href: "/comment-policy", label: "User Comments Policy" },
  { href: "/accessibility-statement", label: "Accessibility Statement" },
  { href: "/submission-guidelines", label: "Submission Guidelines" },
  { href: "/grievance-redressal-policy", label: "Grievance Redressal Mechanism" }
];


  return (
    <main className="w-full min-h-screen bg-white text-gray-900">
      
      {/* Header Banner */}
      <section className="w-full bg-zinc-800 text-white py-16 px-6 text-center">
        <h1 className="text-4xl font-bold mb-3">Policies & Legal Information</h1>
        <p className="text-gray-300 max-w-2xl mx-auto text-lg">
          Learn how Shraddha Media operates with accountability, transparency, 
          and responsible practices.
        </p>
      </section>

      {/* Grid of Policies */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-xl font-semibold mb-8 text-gray-800">All Policies</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {links.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg 
                         transition-all duration-300 hover:-translate-y-1"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.label}</h3>
              <p className="text-sm text-gray-600">
                View details about our {item.label.toLowerCase()} and how we operate.
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-5xl mx-auto py-10 px-6">
        <Outlet />
      </section>
    </main>
  );
}
