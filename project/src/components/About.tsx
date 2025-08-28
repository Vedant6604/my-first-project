import React from 'react';
import { GraduationCap, Code, BarChart3 } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-10 right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">About Me</h2>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            A passionate developer with a love for creating innovative solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 shadow-2xl">
            <h3 className="text-3xl font-bold text-white mb-6">Hello! I'm Vedant Singh</h3>
            <p className="text-gray-300 mb-6 leading-relaxed text-lg">
              I'm a 3rd-year B.Tech Computer Science & Engineering student at Vivekananda Global University, 
              specializing in Full Stack Development. My journey in technology is driven by curiosity and 
              the desire to build solutions that make a real impact.
            </p>
            <p className="text-gray-300 mb-6 leading-relaxed text-lg">
              I'm passionate about web development, data analytics, and AI-powered tools. When I'm not coding, 
              you'll find me on the table tennis court, exploring the latest tech trends, or working on 
              innovative web projects.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">Web Developer</span>
              <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">Data Analytics</span>
              <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">AI Enthusiast</span>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-lg p-6 rounded-xl border border-blue-400/30 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <GraduationCap className="text-cyan-400 mb-4" size={32} />
              <h4 className="text-xl font-semibold text-white mb-2">Education</h4>
              <p className="text-blue-200">B.Tech Computer Science & Engineering</p>
              <p className="text-blue-300 text-sm">Vivekananda Global University</p>
            </div>

            <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-lg p-6 rounded-xl border border-purple-400/30 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <Code className="text-purple-400 mb-4" size={32} />
              <h4 className="text-xl font-semibold text-white mb-2">Specialization</h4>
              <p className="text-purple-200">Full Stack Development</p>
              <p className="text-purple-300 text-sm">Frontend & Backend Technologies</p>
            </div>

            <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-lg p-6 rounded-xl border border-green-400/30 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <BarChart3 className="text-green-400 mb-4" size={32} />
              <h4 className="text-xl font-semibold text-white mb-2">Focus Areas</h4>
              <p className="text-green-200">Data Analytics & AI Tools</p>
              <p className="text-green-300 text-sm">Making technology smarter</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;