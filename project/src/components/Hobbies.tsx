import React from 'react';
import { Gamepad2, Play, Cpu, Code } from 'lucide-react';

const Hobbies = () => {
  const hobbies = [
    {
      title: 'Sports Enthusiast',
      description: 'Playing Table Tennis, Basketball, and Football',
      icon: Gamepad2,
      color: 'blue'
    },
    {
      title: 'Entertainment',
      description: 'Watching Netflix & exploring tech content',
      icon: Play,
      color: 'red'
    },
    {
      title: 'AI Explorer',
      description: 'Experimenting with AI tools and technologies',
      icon: Cpu,
      color: 'purple'
    },
    {
      title: 'Project Builder',
      description: 'Building innovative web projects',
      icon: Code,
      color: 'green'
    }
  ];

  const colorClasses = {
    blue: {
      bg: 'from-blue-500/20 to-cyan-500/20',
      border: 'border-blue-400/30',
      icon: 'text-cyan-400'
    },
    red: {
      bg: 'from-red-500/20 to-pink-500/20',
      border: 'border-red-400/30',
      icon: 'text-red-400'
    },
    purple: {
      bg: 'from-purple-500/20 to-pink-500/20',
      border: 'border-purple-400/30',
      icon: 'text-purple-400'
    },
    green: {
      bg: 'from-green-500/20 to-emerald-500/20',
      border: 'border-green-400/30',
      icon: 'text-green-400'
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-10 right-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse animation-delay-600"></div>
      </div>
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">Hobbies & Interests</h2>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            Beyond coding, here's what keeps me inspired and motivated
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {hobbies.map((hobby, index) => {
            const colors = colorClasses[hobby.color as keyof typeof colorClasses];
            const Icon = hobby.icon;
            
            return (
              <div
                key={index}
                className={`bg-gradient-to-br ${colors.bg} backdrop-blur-lg p-8 rounded-2xl border ${colors.border} hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 hover:scale-105 text-center`}
              >
                <Icon className={`${colors.icon} mx-auto mb-4`} size={40} />
                <h3 className="text-xl font-semibold text-white mb-2">{hobby.title}</h3>
                <p className="text-gray-300 text-sm">{hobby.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Hobbies;