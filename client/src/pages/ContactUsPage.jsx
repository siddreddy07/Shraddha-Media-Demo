import React from 'react';
import { Mail, MapPin, Clock, Shield, MessageSquare, Building2, Check } from 'lucide-react';

export default function ContactUsPage() {
  return (
    <>
      <div className="min-h-screen mt-4 bg-white">
        {/* Header */}
        <header className="border-b border-gray-200">
          <div className="container mx-auto px-4 py-6">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-black">Contact Us</h1>
              <p className="mt-2 text-black/70 max-w-3xl mx-auto">
                At Shraddha Media, we value open communication and are committed to maintaining a transparent and responsive relationship with our readers, partners, and stakeholders.
              </p>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-12 max-w-5xl">
          {/* Last Updated */}
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-gray-300 text-sm text-black">
              <Clock className="w-3.5 h-3.5" />
              Last Updated: February 2025
            </span>
          </div>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* General Enquiries */}
            <div className="border border-gray-300 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-black" />
                </div>
                <h3 className="text-xl font-semibold text-black">General Enquiries & Email Support</h3>
              </div>
              <p className="text-black/70 text-sm leading-relaxed mb-4">
                For all questions related to our content, editorial processes, website navigation, or general assistance.
              </p>
              <a
                href="mailto:shraddhamedia.corp@gmail.com"
                className="inline-flex items-center gap-2 text-black font-medium hover:underline text-sm"
              >
                <Mail className="w-4 h-4" />
                shraddhamedia.corp@gmail.com
              </a>
            </div>

            {/* Business & Partnerships */}
            <div className="border border-gray-300 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-black" />
                </div>
                <h3 className="text-xl font-semibold text-black">Business, Media & Partnership Enquiries</h3>
              </div>
              <p className="text-black/70 text-sm leading-relaxed mb-4">
                Sponsorship requests, advertising opportunities, media partnerships, interviews, events, or corporate communication.
              </p>
              <a
                href="mailto:shraddhamedia.corp@gmail.com"
                className="inline-flex items-center gap-2 text-black font-medium hover:underline text-sm"
              >
                <Mail className="w-4 h-4" />
                shraddhamedia.corp@gmail.com
              </a>
            </div>

            {/* Complaints */}
            <div className="border border-gray-300 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-black" />
                </div>
                <h3 className="text-xl font-semibold text-black">Complaints & Grievance Redressal</h3>
              </div>
              <p className="text-black/70 text-sm leading-relaxed mb-4">
                Report inaccurate, incomplete, misleading content, or violations of our editorial standards.
              </p>
              <a
                href="mailto:shraddhamedia.corp@gmail.com"
                className="inline-flex items-center gap-2 text-black font-medium hover:underline text-sm"
              >
                <Mail className="w-4 h-4" />
                shraddhamedia.corp@gmail.com
              </a>
            </div>
          </div>

          {/* Office & Response Time */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Office Location */}
            <div className="border border-gray-300 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-black mb-2">Office Location</h3>
                  <p className="text-black">
                    Madhapur, Hyderabad, Telangana, India
                  </p>
                  <p className="text-sm text-black/60 mt-1">
                    Administrative and editorial coordination center. Visits by prior appointment only.
                  </p>
                </div>
              </div>
            </div>

            {/* Response Time */}
            <div className="border border-gray-300 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-black mb-2">Response Time</h3>
                  <p className="text-black">
                    We respond within <span className="font-medium">48–72 hours</span>.
                  </p>
                  <p className="text-sm text-black/60 mt-1">
                    Urgent editorial corrections are prioritized per our Corrections Policy.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Complaint Guidelines */}
          <div className="border border-gray-300 rounded-xl p-6 mb-16">
            <h3 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5" />
              When Submitting a Complaint
            </h3>
            <p className="text-black/70 text-sm mb-4">
              Please include the following to help us resolve your concern efficiently:
            </p>
            <ul className="space-y-2">
              {[
                'URL of the article',
                'Description of the issue',
                'Supporting evidence (if any)',
                'Your preferred contact details'
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm text-black">
                  <Check className="w-4 h-4 text-black flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Commitment */}
          <div className="text-center border-t border-gray-200 pt-10">
            <h2 className="text-2xl font-bold text-black mb-3">Our Commitment to Communication</h2>
            <p className="text-black/70 max-w-3xl mx-auto leading-relaxed">
              We believe in maintaining an open and accessible channel between our newsroom and our readers. 
              All correspondence is treated with <span className="font-medium text-black">professionalism</span>, 
              <span className="font-medium text-black"> respect</span>, and 
              <span className="font-medium text-black"> confidentiality</span>.
            </p>
            <p className="mt-4 text-black/70 font-medium">
              Your feedback plays an important role in shaping the quality and direction of our journalism.
            </p>
          </div>
        </main>
      </div>
    </>
  );
}