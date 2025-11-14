import React from "react";

export default function UserCommentsPolicy() {
  return (
    <div className="w-full min-h-screen bg-white text-gray-800 flex justify-center px-6 py-16">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            User Comments Policy – Shraddha Media
          </h1>
          <p className="text-sm text-gray-500">Last Updated: February 2025</p>
        </header>

        {/* Content */}
        <section className="space-y-6 leading-relaxed text-lg">
          <p>
            Shraddha Media encourages thoughtful and respectful discussions. When
            comments are enabled, they provide an opportunity for readers to
            share insights, offer constructive criticism, and engage meaningfully
            with our journalism. To maintain a safe environment, comments are
            moderated according to the standards below.
          </p>

          <p>
            We expect readers to communicate respectfully and remain on-topic.
            Disagreements are welcome, provided they are expressed in a civil
            manner. Comments should contribute positively to the conversation
            rather than disrupt it.
          </p>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              The following types of comments are not permitted:
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Hate speech, abusive language, or discrimination</li>
              <li>Threats, harassment, or personal attacks</li>
              <li>Defamation or unverified allegations</li>
              <li>Spam, promotional posts, or misleading information</li>
              <li>Obscene, vulgar, or harmful content</li>
            </ul>
          </div>

          <p>
            Users are also expected to refrain from sharing private or sensitive
            information in public comment sections. Moderators may edit or remove
            comments that violate these rules. Repeated violations may lead to
            restrictions on commenting privileges.
          </p>

          <p>
            Problematic comments may be reported to
            <span className="font-semibold"> shraddhamedia.corp@gmail.com</span>{" "}
            for review.
          </p>
        </section>
      </div>
    </div>
  );
}
