import React from 'react';
import { Code, Database, Brain, FileSpreadsheet } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: Code,
      color: 'blue',
      skills: ['HTML', 'CSS', 'JavaScript']
    },
    {
      title: 'Programming',
      icon: Database,
      color: 'purple',
      skills: ['Python (with Data Analytics)']
    },
    {
      title: 'Productivity Tools',
      icon: FileSpreadsheet,
      color: 'green',
      skills: ['MS Office', 'Excel (Advanced with AI tools)']
    },
    {
      title: 'AI & Innovation',
      icon: Brain,
      color: 'orange',
      skills: ['AI-based productivity tools', 'Development tools']
    }
  ];

  const colorClasses = {
    blue: {
      bg: 'from-blue-500/20 to-cyan-500/20',
      border: 'border-blue-400/30',
      icon: 'text-cyan-400',
      tag: 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
    },
    purple: {
      bg: 'from-purple-500/20 to-pink-500/20',
      border: 'border-purple-400/30',
      icon: 'text-purple-400',
      tag: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
    },
    green: {
      bg: 'from-green-500/20 to-emerald-500/20',
      border: 'border-green-400/30',
      icon: 'text-green-400',
      tag: 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
    },
    orange: {
      bg: 'from-orange-500/20 to-yellow-500/20',
      border: 'border-orange-400/30',
      icon: 'text-orange-400',
      tag: 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white'
    }
  };

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse animation-delay-400"></div>
      </div>
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">Technical Skills</h2>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            A comprehensive toolkit for modern web development and data analytics
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => {
            const colors = colorClasses[category.color as keyof typeof colorClasses];
            const Icon = category.icon;
            
            return (
              <div
                key={index}
                className={`bg-gradient-to-br ${colors.bg} backdrop-blur-lg p-8 rounded-2xl border ${colors.border} hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 hover:scale-105`}
              >
                <Icon className={`${colors.icon} mb-4`} size={40} />
                <h3 className="text-2xl font-semibold text-white mb-4">{category.title}</h3>
                <div className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className={`inline-block ${colors.tag} px-4 py-2 rounded-full text-sm font-medium mr-2 mb-2 shadow-lg`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;