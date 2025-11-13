import React from 'react'

export default function PrivacyPolicy() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16 text-gray-800">
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Privacy Policy</h1>
        <p className="text-sm text-gray-500">
          <strong>Last Updated:</strong> November 12, 2025
        </p>
      </section>

      <div className="prose prose-gray max-w-none">
        <h2>1. Introduction</h2>
        <p>
          Welcome to <strong>Shraddha Media</strong> (“we”, “us”, “our”). We are
          committed to protecting the privacy and security of visitors (“you”, “your”)
          who access our website at{" "}
          <a
            href="https://www.shraddhamedia.com"
            className="text-blue-600 hover:underline"
          >
            www.shraddhamedia.com
          </a>
          . This Privacy Policy explains how we collect, use, disclose, store,
          and process your personal data when you interact with our Website, and your rights regarding that data.
        </p>

        <h2>2. Scope</h2>
        <p>
          This policy applies to all personal data collected by us in digital form via
          the Website, or thereafter stored or processed in connection with your
          interaction (including services, enquiries, subscriptions, or content submission).
          It applies globally to users accessing from India or elsewhere.
        </p>

        <h2>3. What personal data we collect</h2>
        <ul>
          <li><strong>Contact information</strong>: name, email, phone number, postal address.</li>
          <li><strong>Technical/usage data</strong>: IP address, browser, device info, pages viewed, cookies, etc.</li>
          <li><strong>Content you provide</strong>: comments, feedback, or submissions.</li>
          <li><strong>Marketing & communications data</strong>: newsletter preferences.</li>
          <li><strong>Other information</strong> you explicitly provide through forms or registrations.</li>
        </ul>

        <h2>4. How and why we use your data</h2>
        <ul>
          <li>To operate, maintain, and improve our Website and services.</li>
          <li>To respond to enquiries and provide support.</li>
          <li>To send updates or marketing communications (with consent).</li>
          <li>To perform analytics and understand usage patterns.</li>
          <li>To comply with legal obligations or defend rights.</li>
        </ul>

        <h2>5. Legal basis and consent</h2>
        <p>
          We collect and process personal data with your informed consent or as required by law.
          You may withdraw consent anytime (see Section 10).
        </p>

        <h2>6. Cookies, Ads, and Tracking</h2>
        <p>
          Our Website uses cookies to enhance functionality and improve experience.
          You can disable cookies in your browser, but some features may not work properly.
        </p>

        <p>
          <strong>Advertising (Google AdSense):</strong> Third-party vendors, including Google,
          use cookies to serve ads based on a user’s prior visits to our website or other websites.
          Google’s use of advertising cookies enables it and its partners to serve ads based on
          your visit to our site and/or other sites on the Internet. You can opt out of personalized
          advertising by visiting{" "}
          <a
            href="https://adssettings.google.com/"
            className="text-blue-600 hover:underline"
          >
            https://adssettings.google.com/
          </a>.
        </p>

        <p>
          <strong>Analytics (Google Analytics):</strong> We use Google Analytics (including GA4)
          to understand how visitors use our Website and improve performance.
          You can opt out of Google Analytics tracking by installing the{" "}
          <a
            href="https://tools.google.com/dlpage/gaoptout"
            className="text-blue-600 hover:underline"
          >
            Google Analytics Opt-out Browser Add-on
          </a>.
        </p>

        <p>
          <strong>Consent Management:</strong> You can review or change cookie preferences anytime via{" "}
          <button
            type="button"
            onClick={() =>
              window?.__cmp?.('showConsentManager') || window?.open?.('#', '_self')
            }
            className="text-blue-600 hover:underline"
          >
            Cookie Settings
          </button>.
        </p>

        <h2>7. Disclosure of personal data</h2>
        <ul>
          <li>To service providers (hosting, analytics, or marketing support).</li>
          <li>To third parties with your explicit consent.</li>
          <li>To authorities where legally required.</li>
          <li>During mergers or acquisitions, subject to this Policy.</li>
        </ul>

        <h2>8. International transfers</h2>
        <p>
          If data is transferred outside India, we apply appropriate safeguards
          (such as contractual protections) under applicable laws.
        </p>

        <h2>9. Retention of personal data</h2>
        <p>
          We retain personal data only as long as necessary for the purposes stated.
          Afterwards, we securely delete or anonymize it.
        </p>

        <h2>10. Your rights</h2>
        <ul>
          <li><strong>Access</strong> – request a copy of your personal data.</li>
          <li><strong>Correction</strong> – request rectification of inaccurate data.</li>
          <li><strong>Deletion</strong> – request erasure unless retention is legally required.</li>
          <li><strong>Withdraw consent</strong> – stop processing where consent applies.</li>
          <li><strong>Object or restrict</strong> – where permitted by law.</li>
          <li><strong>Complaint</strong> – lodge one with the relevant authority.</li>
        </ul>
        <p>
          Contact us (see Section 12) to exercise these rights. We’ll respond per applicable laws.
        </p>

        <h2>11. Security</h2>
        <p>
          We use reasonable technical and organizational safeguards to protect your data
          from unauthorized access, misuse, loss, or alteration.
        </p>

        <h2>12. Contact & Grievance</h2>
        <p>
          If you have any questions, concerns, or grievances, reach out to us:
        </p>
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

        <h2>13. Policy updates</h2>
        <p>
          We may update this Privacy Policy occasionally. Updated versions will be posted here
          with the new “Last Updated” date. Please review periodically.
        </p>

        <h2>14. Children’s data</h2>
        <p>
          We do not knowingly collect data from children under 18. If we become aware of such data,
          we will delete it promptly.
        </p>

        <h2>15. Miscellaneous</h2>
        <p>
          If any provision is found invalid, others remain effective. This Policy is governed by
          Indian law and subject to the jurisdiction of Indian courts.
        </p>
      </div>

    </main>
  );
}

