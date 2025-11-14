import { Newspaper, Rocket } from 'lucide-react';
import React from 'react';

const AboutUsPage = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-16">
      {/* Logo Section */}
      <img
        src="/SM_about.png"
        alt="Shraddha Media Logo"
        className="mx-auto w-52 sm:w-64 lg:w-72 h-auto mb-8 animate-scale-in"
      />

      {/* Header */}
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 text-center mb-4 animate-fade-in">
        About Shraddha Media
      </h1>
      <p className="text-lg sm:text-xl text-gray-600 text-center mb-12 animate-slide-up">
        Crafting stories that inspire, inform, and connect.
      </p>

      {/* Main Content */}
      <div className="max-w-4xl w-full space-y-8 text-gray-800">
        <p className="text-base sm:text-lg lg:text-xl leading-relaxed animate-slide-up delay-100">
          Shraddha Media is a next-generation media company with a clear mission — to create stories that inspire, inform, and connect audiences everywhere. Founded on the values of trust, creativity, and innovation, we bring together passionate storytellers, content creators, and technology-driven minds to deliver impactful content across digital, print, and broadcast platforms.
        </p>
        <p className="text-base sm:text-lg lg:text-xl leading-relaxed animate-slide-up delay-200">
          At Shraddha Media, we believe in quality over noise, substance over clickbait, and meaningful engagement over fleeting attention.
        </p>
        <p className="text-base sm:text-lg lg:text-xl leading-relaxed font-semibold italic animate-slide-up delay-300">
          We’re not just building a media company — we’re shaping a movement for informed, inspired, and empowered communities.
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 animate-slide-up delay-400">
          <a
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-full text-sm sm:text-base lg:text-lg font-medium hover:bg-gray-800 transition-colors duration-300"
          >
            News Section <Newspaper size={16} />
          </a>
          <a
            href="/contact-us"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-full text-sm sm:text-base lg:text-lg font-medium hover:bg-gray-800 transition-colors duration-300"
          >
            Join Us <Rocket size={16} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default AboutUsPage;
