
"use client";
import Image from "next/image";
import React, {useEffect} from 'react';
import { Linkedin, Github } from 'lucide-react';

export default function Home() {

  useEffect(() => {
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);

    const trails = [];

    document.addEventListener('mousemove', (e) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      cursor.style.transform = `translate(${mouseX - 10}px, ${mouseY - 10}px)`;

      const trail = document.createElement('div');
      trail.classList.add('cursor-trail');
      trail.style.width = `${Math.random() * 5 + 2}px`;
      trail.style.height = `${Math.random() * 5 + 2}px`;
      trail.style.transform = `translate(${mouseX}px, ${mouseY}px) rotate(${Math.random() * 60 - 30}deg)`;
      trail.style.opacity = '0.8';
      document.body.appendChild(trail);
      trails.push(trail);

      // Remove the trail after fading out
      setTimeout(() => {
        trail.style.opacity = '0';
        setTimeout(() => {
          document.body.removeChild(trail);
          trails.shift(); // Remove the first trail from the array
        }, 1000); // matches the CSS transition duration for opacity
      }, 2000);
    });

    return () => {
      document.body.removeChild(cursor);
      trails.forEach(trail => document.body.removeChild(trail));
    };
  }, []);

  return (
    
    <div className=" min-h-screen bg-gray-200">
      {/* Navbar */}
      <nav >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-start py-1">
            <div className="space-x-4">
              <a href="#about" className="text-gray-500 hover:text-red-600">About</a>
              <a href="#projects" className="text-gray-500 hover:text-red-600">Projects</a>
              <a href="#contact" className="text-gray-500  hover:text-red-600">Contact</a>
            </div>
            <div className="space-x-4 flex">
              <a href="https://linkedin.com/in/yourprofile" target="_blank" className="text-gray-500 hover:text-red-600">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="https://github.com/yourprofile" target="_blank" className="text-gray-500 hover:text-red-600">
                <Github className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center m-2 py-20 rounded-lg text-slate-600">
        <h1 className="text-4xl font-bold">Hello, I'm Pratima Rajbanshi</h1>
      </section>

      <section id="about" className="max-w-7xl mx-auto py-20 px-4">
        <h2 className="text-3xl font-bold text-gray-800">About Me</h2>
        <p className="text-gray-600 mt-4">
          I'm a Computer Science student at the University of Southern Mississippi, with a strong interest in software development and AI. I enjoy learning new technologies and applying them to real-world problems through coursework and personal projects.
        </p>
        <p className="text-gray-600 mt-4">
          Outside of academics, I work on projects that let me explore web development, artificial intelligence, and cybersecurity. I'm always eager to expand my knowledge and take on new challenges.
        </p>
      </section>
      

      {/* Projects Section */}
      <section id="projects" className="max-w-7xl mx-auto py-20 px-4">
        <h2 className="text-3xl font-bold text-gray-800">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
          <div className="bg-white rounded-lg overflow-hidden">
            <img src="/Ramp_Project.png" alt="Project 1" className="w-full h-48 object-cover"/>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800">Effects of Postural Sway and Illumination on Affordance Perception</h3>
              <p className="text-gray-600 mt-2">This research examines how posture and lighting impact visual perception in virtual reality. By simulating environments and tracking head movements, we aim to understand their effects on perceiving and interacting with sloped surfaces, offering insights for improving human-computer interaction, ergonomics, and cognitive science.</p>
            </div>
          </div>
          <div className="bg-white rounded-lg overflow-hidden">
            <img src="/destouch.png" alt="Project 2" className="w-full h-48 object-cover"/>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800">The Designers Touch</h3>
              <p className="text-gray-600 mt-2">Platform where users can design and customize t-shirts in a 3D environment. The site features AI-driven design tools, allowing users to generate and visualize unique designs before ordering custom-printed t-shirts. This project highlights my work in web development and user experience design.
              </p>
            </div>
          </div>
          <div className="bg-white rounded-lg overflow-hidden">
            <img src="/emoki.png" alt="Project 3" className="w-full h-48 object-cover"/>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800">Emoki</h3>
              <p className="text-gray-600 mt-2">App that performs sentiment analysis on both typed text and conversations with a chatbot.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-7xl mx-auto py-20 px-4">
        <h2 className="text-3xl font-bold text-gray-800">Contact Me</h2>
        <p className="text-gray-600 mt-4">I'd love to hear from you! Feel free to reach out for collaborations or just to say hello.</p>
        <form className="mt-8 max-w-xl">
          <input 
            type="text" 
            placeholder="Name" 
            className="w-full px-4 py-2 border-b border-gray-300 focus:outline-none focus:border-black mb-4" 
          />
          <input 
            type="email" 
            placeholder="Email" 
            className="w-full px-4 py-2 border-b border-gray-300 focus:outline-none focus:border-black mb-4" 
          />
          <textarea 
            placeholder="Message" 
            className="w-full px-4 py-2 border-b border-gray-300 focus:outline-none focus:border-black mb-4 h-32 resize-none" 
          ></textarea>
          <button className="w-full bg-slate-900 text-white px-4 py-2 rounded-md mt-4 hover:bg-gray-800 transition">
            Send
          </button>
        </form>
      </section>



      {/* Footer */}
      <footer className="bg-gray-800 text-white py-4 text-center">
        &copy; 2024 Pratima Rajbanshi. All rights reserved.
      </footer>

      
    </div>
  );
}

