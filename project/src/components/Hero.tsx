import React from 'react';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden flex items-center justify-center pt-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse animation-delay-400"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-pulse animation-delay-800"></div>
      </div>
      
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 animate-fade-in-up">
            <div className="w-40 h-40 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-5xl font-bold shadow-2xl border-4 border-white/20 backdrop-blur-sm animate-bounce">
              VS
            </div>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 animate-fade-in-up animation-delay-200">
            Hi, I'm <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-pulse">Vedant Singh</span>
          </h1>
          
          <p className="text-2xl md:text-3xl text-blue-100 mb-8 animate-fade-in-up animation-delay-400 font-semibold">
            Full Stack Developer & 3rd Year B.Tech CSE Student
          </p>
          
          <p className="text-xl text-purple-100 mb-12 max-w-2xl mx-auto animate-fade-in-up animation-delay-600">
            Passionate about web development, data analytics, and AI-powered tools that make technology smarter and easier.
          </p>
          
          <div className="flex justify-center space-x-6 animate-fade-in-up animation-delay-800">
            <a
              href="https://github.com/Vedant6604"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-white px-8 py-4 rounded-full flex items-center space-x-2 transition-all duration-300 transform hover:scale-110 shadow-2xl border border-white/20 backdrop-blur-sm"
            >
              <Github size={20} />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/vedant-singh2312"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white px-8 py-4 rounded-full flex items-center space-x-2 transition-all duration-300 transform hover:scale-110 shadow-2xl border border-white/20 backdrop-blur-sm"
            >
              <Linkedin size={20} />
              <span>LinkedIn</span>
            </a>
            <a
              href="mailto:vedantsingh2312@gmail.com"
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white px-8 py-4 rounded-full flex items-center space-x-2 transition-all duration-300 transform hover:scale-110 shadow-2xl border border-white/20 backdrop-blur-sm"
            >
              <Mail size={20} />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;