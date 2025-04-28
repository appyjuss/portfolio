import React from 'react';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const Firefront = () => {
  return (
    <section className='h-full relative flex flex-col'>
      {/**Landing */}
      <div className="relative flex lg:flex-row flex-col items-center justify-center h-screen bg-yellow-400 text-white px-4 lg:w-screen lg:p-24">
        {/* big cricle */}
        <div className="absolute lg:left-0 lg:top-1/2 top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full lg:w-3/2 bg-yellow-700 rounded-full"></div>
        {/* logo and text */}
        <div className="text-center z-10 lg:text-left lg:justify-start lg:w-3/4">
          <div className="flex lg:justify-start justify-center">
            <img
              src={`${basePath}/firefront/logo.png`}
              alt="Fire Front Logo"
              width={80}
              height={80}
            />
          </div>
          <h1 className="text-3xl lg:text-7xl font-bold lg:text-left mt-4 whitespace-nowrap leading-tight">
            Fire Front
          </h1>
          <p className="text-lg lg:text-2xl font-medium mt-2">
            Smarter Evacuations, <br /> Safer Communities.
          </p>
          <p className="mt-2 lg:text-lg text-sm opacity-80">Designed for WooHack 2025</p>
        </div>
        {/* mocks */}
        {/* Mobile Mock Image */}
        <div className="relative mt-10 flex items-center justify-center w-full z-10 block lg:hidden">
          <img
            src={`${basePath}/firefront/mocks-mobile.png`} // Change this to your mobile version
            alt="Mobile App Screen Mockups"
            className="w-full max-w-xs sm:max-w-sm md:max-w-md h-auto rounded-lg"
          />
        </div>

        {/* Desktop Mock Image */}
        <div className="absolute top-0 right-0 h-screen w-1/2 hidden lg:block">
          <img
            src={`${basePath}/firefront/mocks-desktop.png`}
            alt="Desktop App Screen Mockups"
            className="w-full h-full object-cover"
          />
        </div>

      </div>

      <div className="relative flex flex-col items-center justify-center w-full h-screen min-h-[600px] z-10 bg-white text-black px-4 lg:px-16 overflow-hidden lg:space-y-24">
        {/* Text Content */}
        <div className="w-full text-center flex flex-col items-center py-12">
          <h2 className="text-4xl lg:text-3xl font-extrabold text-gray-800 mb-2">Survey Insights</h2>
          <div className="w-20 h-1 bg-yellow-400 rounded-full mb-6"></div>
          <span className="inline-block text-base lg:text-lg font-semibold px-4 py-1 rounded-full mb-6 shadow-none">Sample Space: 5</span>
          <div className="bg-yellow-50 rounded-xl px-8 py-6 max-w-2xl mx-auto mb-10 border border-yellow-100">
            <p className="text-lg lg:text-xl text-gray-700 leading-relaxed">
              We conducted a survey to gather quantitative insights on evacuation challenges, 
              focusing on preparedness, decision-making, and transportation barriers. 
              This data directly shaped our solution.
            </p>
          </div>
        </div>

        {/* Survey Image (Responsive) */}
        <div className="relative mt-10 lg:mt-0 flex items-center justify-center w-full lg:w-1/2 z-10">
          {/* Mobile Image */}
          <img
            src={`${basePath}/firefront/survey-mobile.png`}  // Update for mobile version
            alt="Survey Data"
            className="block lg:hidden w-full max-w-xs sm:max-w-sm md:max-w-md h-auto rounded-lg"
          />
          
          {/* Desktop Image */}
          <img
            src={`${basePath}/firefront/survey-desktop.png`} // Update for desktop version
            alt="Survey Data"
            className="hidden lg:block w-full  h-auto rounded-lg"
          />
        </div>
      </div>

      
      <section className="bg-white py-16 lg:py-24 flex flex-col lg:flex-row lg:justify-around items-center justify-center space-y-16 ">
        <div className="relative m-4 p-4 max-w-md lg:max-w-xl border-2 border-yellow-500 text-center">
          <div className="absolute top-0 left-0 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 lg:w-6 lg:h-6 border-2 bg-white border-yellow-500"></div>
          <div className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 w-4 h-4 lg:w-6 lg:h-6 border-2 bg-white border-yellow-500"></div>
          <div className="absolute bottom-0 left-0 transform -translate-x-1/2 translate-y-1/2 w-4 h-4 lg:w-6 lg:h-6 border-2 bg-white border-yellow-500"></div>
          <div className="absolute bottom-0 right-0 transform translate-x-1/2 translate-y-1/2 w-4 h-4 lg:w-6 lg:h-6 border-2 bg-white border-yellow-500"></div>
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-700 mb-4">Problem Statement</h2>
          <p className="text-lg lg:text-2xl text-gray-700">
            Wildfire evacuations are often chaotic and inefficient. Survey data shows that 70% of people feel unprepared, 60% rely on social media for updates, and over 50% hesitate to evacuate immediately. Additionally, 30% lack personal transportation, making evacuation more challenging. Without a structured system for preparation and real-time decision-making, delays and inefficiencies put lives at risk.
          </p>
        </div>
        <div className="p-8 max-w-md lg:max-w-xl text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-700 mb-4 ">Solution</h2>
          <ul className="list-disc list-inside text-lg lg:text-2xl text-gray-700 space-y-2 lg:space-y-4 text-left">
            <li>Smart Route Optimization</li>
            <li>Ride-Sharing for Evacuation</li>
            <li>Pre-Evacuation Preparedness Module</li>
            <li>Community-Driven Safety</li>
          </ul>
        </div>
      </section>

      <section className="bg-white py-8 lg:py-16 flex flex-col items-center justify-center">
        <h1 className="text-2xl lg:text-3xl font-bold text-center mb-6 lg:mb-8 lg:text-3xl text-gray-700">User Persona</h1>
        <div className="p-6 max-w-md lg:max-w-5xl w-full lg:flex lg:space-x-12">
          <div className="flex flex-col items-center lg:items-start lg:w-1/3 mb-8 lg:mb-0">
            <img 
              src="https://randomuser.me/api/portraits/women/10.jpg"  
              alt="Sarah Reynolds"
              className="w-24 h-24 lg:w-40 lg:h-40 rounded-full object-cover mb-4"
            />
            <h2 className="text-xl lg:text-3xl font-bold text-gray-700">Sarah Reynolds</h2>
            <div className="flex justify-center lg:justify-start items-center space-x-8 lg:space-x-12 text-gray-700 mt-4">
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-blue-500 text-l lg:text-2xl">24</span>
                <span className="text-gray-500 text-sm lg:text-lg">Age</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-blue-500 text-l lg:text-2xl">Hemet, CA</span>
                <span className="text-gray-500 text-sm lg:text-lg">Location</span>
              </div>
            </div>
          </div>
          <div className="lg:w-2/3">
            <div className="mb-6">
              <p className="text-gray-700 text-sm lg:text-xl">
                Sarah is a 24-year-old from Hemet, California, with firsthand experience of wildfire evacuations. She prioritizes community safety and is dedicated to staying informed and prepared for emergencies. Passionate about helping others, she navigates the challenges of unclear communication and seeks ways to improve support during crises.
              </p>
            </div>
            <div className="mb-6">
              <h3 className="text-lg lg:text-2xl font-bold text-gray-900 mb-2">Core Needs</h3>
              <ul className="list-disc list-inside text-gray-700 text-sm lg:text-xl space-y-2">
                <li>Clear communication</li>
                <li>Reliable Transportation</li>
                <li>Emergency Preparedness</li>
                <li>Assurance and Guidance</li>
                <li>Community and Support</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg lg:text-2xl font-bold text-gray-900 mb-2">Pain points</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2 lg:space-y-4 text-sm lg:text-xl">
                <li>Insufficient Alerts</li>
                <li>Unexpected Situations</li>
                <li>Limited Resources</li>
                <li>Decision Delay</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24 px-4 flex flex-col items-center justify-center">
        <h1 className="text-2xl lg:text-3xl font-bold text-center mb-8 lg:mb-12 text-gray-700">User Flow</h1>
        {/* Image (Responsive) */}
        <div className="relative mt-10 lg:mt-0 flex items-center justify-center w-full lg:w-1/2 z-10">
          {/* Mobile Image */}
          <img
            src={`${basePath}/firefront/userflow-mobile.png`}  // Update for mobile version
            alt="Userflow Data"
            className="block lg:hidden w-full max-w-xs sm:max-w-sm md:max-w-md h-auto rounded-lg"
          />
          
          {/* Desktop Image */}
          <img
            src={`${basePath}/firefront/userflow-desktop.png`} // Update for desktop version
            alt="Userflow Data"
            className="hidden lg:block w-full max-w-lg xl:max-w-xl h-auto rounded-lg"
          />
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24 px-4 flex flex-col items-center justify-center">
        <h1 className="text-2xl lg:text-3xl font-bold text-center mb-8 lg:mb-12 text-gray-700">Initial Exploration</h1>
        <div className="flex flex-col w-full max-w-4xl">
          <img 
            src={`${basePath}/firefront/wireframe.png`}  
            alt="wireframe"
            className="min-w-[1000px] lg:min-w-full h-auto object-cover"
          />
        </div>
        <div className="flex flex-col w-full max-w-4xl">
          <img 
            src={`${basePath}/firefront/initial_ui.png`}  
            alt="initial_ui"
            className="min-w-[1000px] lg:min-w-full h-auto object-cover"
          />
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24 px-4 flex flex-col items-center justify-center">
        <h1 className="text-2xl lg:text-3xl font-bold text-center mb-8 lg:mb-12 text-gray-700">Final Screens</h1>
        <div className="flex flex-col w-full max-w-4xl space-y-8">
          <img 
            src={`${basePath}/firefront/final_screens.png`}  
            alt="Final Screens"
            className="w-full h-auto object-cover "
          />
        </div>
      </section>

      <section className="bg-white px-4 lg:flex-row lg:space-x-60 flex flex-col items-center justify-center">
        <div className="w-full max-w-xs lg:max-w-md">
          <img 
            src={`${basePath}/firefront/footer.png`}  
            alt="Material UI Design System and Colors Information"
            className="w-full h-auto object-cover"
          />
        </div>
      </section>
    </section>
  );
};

export default Firefront;