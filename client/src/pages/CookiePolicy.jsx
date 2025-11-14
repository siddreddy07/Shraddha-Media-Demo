import React from "react";

const CookiePolicy = () => {
  return (
    <main className="bg-white min-h-screen py-12 px-4 sm:px-6 lg:px-24">
      {/* Page Header */}
      <header className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl font-bold mb-2 text-gray-900">Cookie Policy</h1>
        <p className="text-gray-500 text-sm sm:text-base mb-4">Last Updated: February 2025</p>
        <p className="text-gray-900 sm:text-lg leading-relaxed">
          This Cookie Policy describes how Shraddha Media (“we”, “our”, “us”) uses cookies and similar tracking technologies on 
          www.shraddhamedia.com. By accessing or using our website, you acknowledge that you have read and understood this policy 
          and consent to the use of cookies as described below.
        </p>
      </header>

      <section className="max-w-3xl mx-auto space-y-8 text-gray-900 sm:text-base leading-relaxed">

        {/* Section 1 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">1. What Are Cookies?</h2>
          <p>
            Cookies are small text files placed on your device—such as a computer, tablet, or mobile phone—when you visit a website.
            These files collect information about your browsing activity to help websites function effectively and improve the overall user experience.
          </p>
          <p>
            Cookies may remember your preferences, keep you signed in, personalize pages, and help websites analyze how visitors engage with content.
            They are widely used across the internet and are an essential component of modern web functionality.
          </p>
        </div>

        {/* Section 2 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">2. Types of Cookies We Use</h2>
          <p>
            Shraddha Media uses several categories of cookies for different purposes. Each category supports a specific function that helps us operate the website efficiently.
          </p>

          <h3 className="text-xl font-semibold mt-4">a) Essential Cookies</h3>
          <p>These cookies are necessary for the basic functionality of the website. Without them, some features and services may not work properly.</p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Website navigation</li>
            <li>Accessing secure areas</li>
            <li>Page loading and responsiveness</li>
            <li>Security and fraud prevention</li>
          </ul>

          <h3 className="text-xl font-semibold mt-4">b) Analytics & Performance Cookies</h3>
          <p>These cookies help us understand how visitors use the website, such as pages visited, time spent, click patterns, and device type. Examples include:</p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Google Analytics</li>
            <li>Traffic and engagement analysis tools</li>
          </ul>

          <h3 className="text-xl font-semibold mt-4">c) Advertising & Personalization Cookies</h3>
          <p>Used by Google AdSense and other partners to deliver relevant ads. They help with:</p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Showing personalized ads</li>
            <li>Limiting repetitive ads</li>
            <li>Measuring ad performance</li>
            <li>Improving ad relevance</li>
          </ul>

          <h3 className="text-xl font-semibold mt-4">d) Functional Cookies</h3>
          <p>These enhance your overall experience by remembering preferences such as:</p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Language settings</li>
            <li>Region or location</li>
            <li>Display preferences</li>
            <li>Login details (when applicable)</li>
          </ul>
        </div>

        {/* Section 3 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">3. Third-Party Cookies</h2>
          <p>We work with trusted external partners who may also place cookies on your device. Common third parties include:</p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Google AdSense</li>
            <li>Google Analytics</li>
            <li>Ad networks</li>
            <li>Embedded content providers</li>
          </ul>
          <p>
            These companies may use cookies to serve personalized ads, analyse user behaviour, track conversions, and improve targeting accuracy.
            You can manage ad personalization via Google Ads Settings or www.aboutads.info.
          </p>
        </div>

        {/* Section 4 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">4. Managing or Disabling Cookies</h2>
          <p>
            You have the right to control your cookie preferences. Most browsers allow you to block cookies, delete them, restrict certain types, or receive notifications.
            Disabling cookies may impact website functionality, personalization, content viewing, or login features.
          </p>
        </div>

        {/* Section 5 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">5. Consent</h2>
          <p>
            By continuing to browse or use our website, you consent to our use of cookies in accordance with this policy.
            You may disable cookies via your browser settings, but this may limit certain features.
          </p>
        </div>

        {/* Section 6 */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">6. Contact</h2>
          <p>
            For any questions or concerns about this Cookie Policy, please contact us at:
          </p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Email: <a href="mailto:shraddhamedia.corp@gmail.com" className="underline hover:text-blue-500">shraddhamedia.corp@gmail.com</a></li>
            <li>Website: <a href="https://www.shraddhamedia.com" className="underline hover:text-blue-500">www.shraddhamedia.com</a></li>
          </ul>
        </div>

      </section>
    </main>
  );
};

export default CookiePolicy;
