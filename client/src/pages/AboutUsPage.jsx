import { Newspaper, Rocket } from 'lucide-react';
import React from 'react';

const AboutUsPage = () => {
  return (
    <div className="min-h-screen -mb-28 bg-zinc-100 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full text-center py-16">
        {/* Logo Section */}
        <img
          src="/SM_about.png"
          alt="Shraddha Media Logo"
          className="mx-auto w-62 sm:w-62 lg:w-82 h-auto animate-scale-in"
        />

        {/* Header Section */}
        <h1 className="md:text-4xl text-xl sm:text-5xl lg:text-6xl font-bold text-gray-800 mb-2 lg:mb-6 animate-fade-in">
          About Shraddha Media
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 lg:mb-12 animate-slide-up">
          Crafting stories that inspire, inform, and connect.
        </p>

        {/* Main Content */}
        <div className="lg:space-y-8 space-y-4 md:space-y-6 text-gray-700">
          <p className="text-base sm:text-lg lg:text-xl leading-relaxed animate-slide-up delay-100">
            Shraddha Media is a next-generation media company with a clear mission — to create stories that inspire, inform, and connect audiences everywhere. Founded on the values of trust, creativity, and innovation, we bring together passionate storytellers, content creators, and technology-driven minds to deliver impactful content across digital, print, and broadcast platforms.
          </p>
          <p className="text-base sm:text-lg lg:text-xl leading-relaxed animate-slide-up delay-200">
            At Shraddha Media, we believe in quality over noise, substance over clickbait, and meaningful engagement over fleeting attention.
          </p>
          <p className="text-base sm:text-lg lg:text-xl leading-relaxed font-semibold italic animate-slide-up delay-300">
            We’re not just building a media company — we’re shaping a movement for informed, inspired, and empowered communities.
          </p>
        </div>

        {/* Call to Action */}

            <div className='flex items-center justify-center gap-4'>
        <div className="lg:mt-12 mt-4 animate-slide-up delay-400">
          <a
            href="/"
            className="inline-block lg:px-8 py-3 px-4 lg:py-3 bg-gray-800 text-white rounded-full text-lg font-medium hover:bg-gray-700 transition-colors duration-300"
          >
            <p className='flex items-center text-[14px] lg:text-md justify-center gap-2'>News Section <Newspaper /></p>
          </a>
        </div>
        <div className="lg:mt-12 mt-4 animate-slide-up delay-400">
          <a
            href="/contact-us"
            className="inline-block lg:px-8 py-3 px-4 lg:py-3 bg-gray-800 text-white rounded-full text-lg font-medium hover:bg-gray-700 transition-colors duration-300"
          >
            <p className='flex items-center text-[14px] lg:text-md justify-center gap-2'>Join Our Mission <Rocket /></p>
          </a>
        </div>
            </div>

      </div>
    </div>
  );
};

export default AboutUsPage;