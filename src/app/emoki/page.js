import React from 'react';
import { Poppins } from 'next/font/google';

// Load Poppins font globally
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '700'] });

// Set basePath for handling the environment variable correctly
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const Emoki = () => {
  return (
    <div className={poppins.className}>
      {/* First Section with Full Screen Emoki Content */}
      <section className="bg-gradient-to-b to-pink-50 from-white py-16 lg:py-8 min-h-screen flex items-center justify-center relative" style={{ overflow: 'hidden' }}>
        
        {/* SVG Background Image */}
        <div 
          className="absolute inset-0 bg-no-repeat bg-left opacity-5 z-0"
          style={{ 
            backgroundImage: `url(${basePath}/emoki/logo.svg)`,  
            backgroundSize: 'cover',
            backgroundPosition: '70% 50%',  
          }}
        ></div>

        <div className="max-w-7xl space-y-24 lg:flex-row lg:space-x-36 mx-auto px-6 flex flex-col items-center justify-center text-center relative z-10">
          
          {/* Logo, Heading, and Text Section */}
          <div className="flex flex-col items-center justify-center lg:items-start  space-y-4 lg:space-y-6">
            <div className="flex flex-row items-center space-x-6 lg:space-x-8">
              <img 
                src={`${basePath}/emoki/logo.svg`}  
                alt="Emoki Logo"
                width="80"
                height="80"
                className="inline-block lg:w-40 lg:h-40"  // Make the logo bigger on larger screens
              />
              <h1 className="text-5xl lg:text-7xl text-gray-700 font-bold">Emoki</h1>  {/* Larger text on larger screens */}
            </div>

            {/* "Track Your Feelings, Improve Your Day" text */}
            <p className="text-2xl lg:text-2xl text-gray-700">
              Track Your Feelings, Improve Your Day
            </p>
          </div>

          {/* Phone Mockups */}
          <div className="flex justify-center mt-8 relative">
            <img
              src={`${basePath}/emoki/mockups.png`}  
              alt="Phone Mockup"
              className="w-full max-w-md lg:max-w-2xl"  // Increase the size on larger screens
            />
          </div>
        </div>
      </section>

      {/* Second Section with Problem Statement and Objective & Goals */}
      <section className="bg-pink-50 py-16 lg:py-24 flex flex-col lg:flex-row lg:justify-center lg:space-x-8 items-center justify-center space-y-16 lg:space-y-0">
        
        {/* Problem Statement Section */}
        <div className="relative m-4 p-4 max-w-md lg:max-w-xl border-2 border-blue-500 text-center">
          {/* Small Rectangles in the corners */}
          <div className="absolute top-0 left-0 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 lg:w-6 lg:h-6 border-2 bg-white border-blue-500"></div>
          <div className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 w-4 h-4 lg:w-6 lg:h-6 border-2 bg-white border-blue-500"></div>
          <div className="absolute bottom-0 left-0 transform -translate-x-1/2 translate-y-1/2 w-4 h-4 lg:w-6 lg:h-6 border-2 bg-white border-blue-500"></div>
          <div className="absolute bottom-0 right-0 transform translate-x-1/2 translate-y-1/2 w-4 h-4 lg:w-6 lg:h-6 border-2 bg-white border-blue-500"></div>

          <h2 className="text-2xl lg:text-4xl font-bold text-gray-900 mb-4">Problem Statement</h2>
          <p className="text-lg lg:text-2xl text-gray-700">
            People often fail to recognize and understand their emotions in real time, 
            leading to unmanaged stress, anxiety, and decreased well-being.
          </p>
        </div>
        
        {/* Objective & Goals Section */}
        <div className="p-8 max-w-md lg:max-w-xl text-center">
          <h2 className="text-2xl lg:text-4xl font-bold text-gray-900 mb-4">Objective & Goals</h2>
          <ul className="list-disc list-inside text-lg lg:text-2xl text-gray-700 space-y-2 lg:space-y-4">
            <li>Enable real-time tracking and analysis of users&apos; emotions.</li>
            <li>Help users better understand and manage their emotional well-being.</li>
          </ul>
        </div>

      </section>


      {/* Third Section with User Persona and About */}
      <section className="bg-gradient-to-b from-pink-50 to-white py-8 lg:py-16 flex flex-col items-center justify-center">
        
        {/* Heading */}
        <h1 className="text-3xl lg:text-3xl font-bold text-center mb-6 lg:mb-8 lg:text-3xl text-gray-700">User Persona</h1>
        
        {/* Profile Section */}
        <div className="p-6 max-w-md lg:max-w-5xl w-full lg:flex lg:space-x-12">
          
          {/* Left Side: Profile Image and Basic Info */}
          <div className="flex flex-col items-center lg:items-start lg:w-1/3 mb-8 lg:mb-0">
            <img 
              src="https://randomuser.me/api/portraits/women/80.jpg"  
              alt="Sarah Reynolds"
              className="w-24 h-24 lg:w-40 lg:h-40 rounded-full object-cover mb-4"
            />
            <h2 className="text-xl lg:text-3xl font-bold text-gray-700">Sarah Reynolds</h2>
            <p className="text-blue-500 text-lg lg:text-xl">Marketing Manager</p>

            {/* About Section */}
            <div className="flex justify-center lg:justify-start items-center space-x-8 lg:space-x-12 text-gray-700 mt-4">
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-blue-500 text-l lg:text-2xl">28</span>
                <span className="text-gray-500 text-sm lg:text-lg">Age</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-blue-500 text-l lg:text-2xl">Seattle, WA</span>
                <span className="text-gray-500 text-sm lg:text-lg">Location</span>
              </div>
            </div>
          </div>
          
          {/* Right Side: Description, A Day in Their Life, and Pain Points */}
          <div className="lg:w-2/3">
            
            {/* Description */}
            <div className="mb-6">
              <h3 className="text-lg lg:text-2xl font-bold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-700 text-sm lg:text-xl">
                Sarah, a marketing manager, struggles to manage stress while balancing work and well-being.
              </p>
            </div>

            {/* A Day in Their Life Section */}
            <div className="mb-6">
              <h3 className="text-lg lg:text-2xl font-bold text-gray-900 mb-2">A day in their life</h3>
              <ul className="list-disc list-inside text-gray-700 text-sm lg:text-xl space-y-2">
                <li>Meditates, then faces high-pressure meetings.</li>
                <li>Feels overwhelmed by the afternoon.</li>
              </ul>
            </div>

            {/* Pain Points Section */}
            <div>
              <h3 className="text-lg lg:text-2xl font-bold text-gray-900 mb-2">Pain points</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2 lg:space-y-4 text-sm lg:text-xl">
                <li>Struggles to find stress triggers.</li>
                <li>Lacks emotional awareness at work.</li>
                <li>Needs feedback to manage emotions.</li>
              </ul>
            </div>
          </div>

        </div>
      </section>


      {/* UserFlow */}
      <section className="bg-white py-16 lg:py-24 px-4 flex flex-col items-center justify-center">
        
        {/* Section Title */}
        <h1 className="text-3xl lg:text-3xl font-bold text-center mb-8 lg:mb-12 text-gray-700">User Flow</h1>
        
        {/* Image Container */}
        <div className="w-full max-w-4xl overflow-x-auto lg:overflow-visible">
          <img 
            src={`${basePath}/emoki/userflow.png`}  
            alt="User Flow Diagram"
            className="min-w-[1000px] lg:min-w-full h-auto object-cover"  // Ensure scrollability on small screens
          />
        </div>
      </section>



      {/* Poppins Typeface Section */}
      <section className="bg-white px-4 lg:flex-row  lg:space-x-60 flex flex-col items-center justify-center">
        
        {/* Heading */}
        <div className="text-center mb-8 lg:mb-12">
          <h1 className="text-3xl lg:text-3xl font-bold text-gray-700">Poppins</h1>
          <p className="text-lg lg:text-2xl text-gray-500">Typeface</p>
        </div>
        
        {/* Image Container */}
        <div className="w-full max-w-xs lg:max-w-md">
          <img 
            src={`${basePath}/emoki/colors.png`}  
            alt="Poppins Typeface and Colors"
            className="w-full h-auto object-cover"  
          />
        </div>

      </section>

      {/* Figma Prototype Section */}
      <section className="bg-white py-16 flex flex-col items-center justify-center">
        {/* Section Title */}
        <h1 className="text-3xl lg:text-3xl font-bold text-center mb-8 lg:mb-12 text-gray-700">Prototype Preview</h1>

        {/* Figma Embed Container */}
        <div className="w-full max-w-6xl bg-white p-4  rounded-lg">
          <iframe 
            
            width="100%" 
            height="800" 
            src="https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FwFuiMsKC1L7zRfljP5qeM0%2FEmokiii%3Fnode-id%3D58-5052%26node-type%3DFRAME%26t%3DIbEsLaK0IPmif4ub-1%26scaling%3Dscale-down%26content-scaling%3Dfixed%26page-id%3D0%253A1%26starting-point-node-id%3D58%253A5052%26show-proto-sidebar%3D1" 
            allowFullScreen
          ></iframe>
        </div>
      </section>


    </div>
  );
};

export default Emoki;
