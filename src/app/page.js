
"use client";
import React, {useEffect} from 'react';
import { Linkedin, Github } from 'lucide-react';
import Projects from './Projects';

export default function Home() {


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
              <a href="https://www.linkedin.com/in/pratima-rajbanshi-54385525a/" target="_blank" className="text-gray-500 hover:text-red-600">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="https://github.com/appyjuss" target="_blank" className="text-gray-500 hover:text-red-600">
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
          I am a Computer Science student at the University of Southern Mississippi, with a strong interest in software development and AI. I enjoy learning new technologies and applying them to real-world problems through coursework and personal projects.
        </p>
        <p className="text-gray-600 mt-4">
          Outside of academics, I work on projects that let me explore web development, artificial intelligence, and cybersecurity. I'm always eager to expand my knowledge and take on new challenges.
        </p>
      </section>
      
      <Projects />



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

