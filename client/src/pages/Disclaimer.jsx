import React from "react";

const Disclaimer = () => {
  return (
    <main className="bg-white min-h-screen text-black px-4 sm:px-6 lg:px-20 py-12">
      {/* Page Header */}
      <header className="max-w-3xl mx-auto mb-10 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Disclaimer</h1>
        <p className="text-sm sm:text-base text-gray-600">Last Updated: February 2025</p>
        <p className="mt-4 text-base sm:text-lg leading-relaxed">
          This Disclaimer applies to all content, services, and features available on
          <a href="https://www.shraddhamedia.com" className="underline hover:text-gray-800 ml-1">www.shraddhamedia.com</a>.
          By using this website, you acknowledge that you have read, understood, and agreed to the terms outlined below.
        </p>
      </header>

      {/* Content Sections */}
      <section className="max-w-3xl mx-auto space-y-8">

        {/* Section 1 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">1. Accuracy of Information</h2>
          <ul className="list-disc list-inside space-y-2 text-base sm:text-lg leading-relaxed">
            <li>Information may occasionally contain unintentional errors, inaccuracies, or omissions.</li>
            <li>News developments may evolve rapidly and content may not always reflect the most current information.</li>
            <li>Analysis, opinions, and interpretations reflect the views of the writers and may not always be universally accurate.</li>
            <li>Shraddha Media does not guarantee completeness, reliability, or absolute accuracy. Readers should verify critical information independently.</li>
          </ul>
        </div>

        {/* Section 2 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">2. No Professional Advice</h2>
          <ul className="list-disc list-inside space-y-2 text-base sm:text-lg leading-relaxed">
            <li>Content is for informational purposes only and should not be interpreted as legal, medical, financial, or professional advice.</li>
            <li>Seek guidance from qualified professionals before making decisions based on website content.</li>
          </ul>
        </div>

        {/* Section 3 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">3. External Links</h2>
          <ul className="list-disc list-inside space-y-2 text-base sm:text-lg leading-relaxed">
            <li>Links to third-party websites are for reference only and do not imply endorsement.</li>
            <li>Shraddha Media is not responsible for external content, privacy practices, or accuracy.</li>
            <li>Access external links at your own risk.</li>
          </ul>
        </div>

        {/* Section 4 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">4. Advertisements & Sponsored Content</h2>
          <ul className="list-disc list-inside space-y-2 text-base sm:text-lg leading-relaxed">
            <li>Advertisements do not influence editorial decisions.</li>
            <li>Sponsored posts or paid promotions are clearly labeled.</li>
            <li>Shraddha Media does not guarantee advertiser claims or endorse products unless explicitly stated.</li>
          </ul>
        </div>

        {/* Section 5 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">5. No Liability</h2>
          <ul className="list-disc list-inside space-y-2 text-base sm:text-lg leading-relaxed">
            <li>Users agree that Shraddha Media is not liable for losses, damages, or injuries arising from website use or content reliance.</li>
            <li>Users access the website at their own risk.</li>
          </ul>
        </div>

        {/* Section 6 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">6. Copyright Notice</h2>
          <ul className="list-disc list-inside space-y-2 text-base sm:text-lg leading-relaxed">
            <li>All materials are protected under copyright law.</li>
            <li>Unauthorized copying, reproduction, distribution, or automated extraction is prohibited.</li>
            <li>Permission requests must be sent to <a href="mailto:shraddhamedia.corp@gmail.com" className="underline hover:text-gray-800">shraddhamedia.corp@gmail.com</a>.</li>
          </ul>
        </div>

        {/* Section 7 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">7. Contact Information</h2>
          <p className="text-base sm:text-lg leading-relaxed">
            For any queries or clarifications regarding this Disclaimer, contact us at:
            <br />
            Email: <a href="mailto:shraddhamedia.corp@gmail.com" className="underline hover:text-gray-800">shraddhamedia.corp@gmail.com</a>
          </p>
        </div>

      </section>
    </main>
  );
};

export default Disclaimer;
