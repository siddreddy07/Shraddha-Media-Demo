import React from 'react'

export default function TermsAndConditions() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16 text-gray-800">
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Terms & Conditions</h1>
        <p className="text-sm text-gray-500">
          <strong>Last Updated:</strong> November 12, 2025
        </p>
      </section>

      <div className="prose prose-gray max-w-none">
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing or using{" "}
          <a
            href="https://www.shraddhamedia.com"
            className="text-blue-600 hover:underline"
          >
            www.shraddhamedia.com
          </a>{" "}
          (“Website”), you agree to be bound by these Terms and Conditions (“Terms”)
          and our{" "}
          <a
            href="/privacy-policy"
            className="text-blue-600 hover:underline"
          >
            Privacy Policy
          </a>
          . If you do not agree, please discontinue using the Website immediately.
        </p>

        <h2>2. Use of the Website</h2>
        <p>
          You agree to use the Website only for lawful purposes and in a manner that
          does not infringe or restrict the rights of others. Unauthorized use, data
          scraping, reverse engineering, or interference with the Website’s
          functionality is strictly prohibited.
        </p>

        <h2>3. Intellectual Property</h2>
        <p>
          All content, design, graphics, logos, text, images, and other materials on
          this Website are the intellectual property of <strong>Shraddha Media</strong>,
          unless otherwise stated. You may not copy, reproduce, distribute, or modify
          any content without prior written permission.
        </p>

        <h2>4. User Content</h2>
        <p>
          If you submit any content (comments, media, feedback, etc.), you grant
          <strong> Shraddha Media</strong> a worldwide, non-exclusive, royalty-free
          license to use, reproduce, and display that content. You are solely
          responsible for ensuring your content does not violate any rights or laws.
        </p>

        <h2>5. Third-Party Links and Services</h2>
        <p>
          The Website may contain links to third-party sites or services (e.g.,
          advertisements, analytics, or embedded content). We are not responsible for
          the content or privacy practices of these external sites.
        </p>

        <h2>6. Advertising and Third-Party Cookies</h2>
        <p>
          Our Website uses Google AdSense and other third-party vendors that use cookies
          to serve personalized ads based on your previous visits to our Website or other
          websites. To learn more or opt out of personalized ads, visit{" "}
          <a
            href="https://adssettings.google.com/"
            className="text-blue-600 hover:underline"
          >
            https://adssettings.google.com/
          </a>.
        </p>

        <h2>7. Disclaimer of Warranties</h2>
        <p>
          The Website and its content are provided “as is” without any warranties,
          express or implied. We do not guarantee that the Website will be available,
          secure, or error-free at all times.
        </p>

        <h2>8. Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by law, <strong>Shraddha Media</strong> and its
          affiliates shall not be liable for any direct, indirect, incidental, or
          consequential damages arising out of your use or inability to use the Website.
        </p>

        <h2>9. Indemnification</h2>
        <p>
          You agree to indemnify and hold harmless <strong>Shraddha Media</strong>,
          its affiliates, employees, and partners from any claims, damages, or losses
          resulting from your use of the Website or violation of these Terms.
        </p>

        <h2>10. Changes to These Terms</h2>
        <p>
          We may update these Terms from time to time. Updates will be posted on this
          page with a revised “Last Updated” date. Continued use of the Website after
          changes constitutes your acceptance of the updated Terms.
        </p>

        <h2>11. Governing Law & Jurisdiction</h2>
        <p>
          These Terms are governed by the laws of India. Any disputes shall be subject
          to the exclusive jurisdiction of the courts in Hyderabad, Telangana, India.
        </p>

        <h2>12. Contact</h2>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mt-2">
          <p>
            <strong>Email:</strong>{" "}
            <a
              href="mailto:shraddhamedia.corp@gmail.com"
              className="text-blue-600 hover:underline"
            >
              shraddhamedia.corp@gmail.com
            </a>
            <br />
            <strong>Address:</strong> Madhapur, Hyderabad, India
          </p>
        </div>
      </div>

    </main>
  );
}
