import React from 'react';
import { Trophy, Medal, Target, Award } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      title: 'National Table Tennis Player',
      description: 'Competed at the national level representing my region',
      icon: Trophy,
      color: 'gold'
    },
    {
      title: 'State Gold Medalist',
      description: 'Won gold medal in state-level competition',
      icon: Medal,
      color: 'yellow'
    },
    {
      title: 'Karate Player',
      description: 'Skilled martial artist with competitive experience',
      icon: Target,
      color: 'red'
    },
    {
      title: 'All-Rounder Award Winner',
      description: 'Recognized for excellence in multiple disciplines',
      icon: Award,
      color: 'purple'
    }
  ];

  const colorClasses = {
    gold: {
      bg: 'from-yellow-500/20 to-amber-500/20',
      border: 'border-amber-400/30',
      icon: 'text-amber-400'
    },
    yellow: {
      bg: 'from-yellow-500/20 to-yellow-400/20',
      border: 'border-yellow-400/30',
      icon: 'text-yellow-400'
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
    }
  };

  return (
    <section id="achievements" className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse animation-delay-400"></div>
      </div>
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-yellow-400 to-purple-400 bg-clip-text text-transparent mb-4">Achievements</h2>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            Recognition for excellence in sports and academics
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {achievements.map((achievement, index) => {
            const colors = colorClasses[achievement.color as keyof typeof colorClasses];
            const Icon = achievement.icon;
            
            return (
              <div
                key={index}
                className={`bg-gradient-to-br ${colors.bg} backdrop-blur-lg p-8 rounded-2xl border ${colors.border} hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 hover:scale-105 text-center`}
              >
                <Icon className={`${colors.icon} mx-auto mb-4`} size={40} />
                <h3 className="text-xl font-semibold text-white mb-2">{achievement.title}</h3>
                <p className="text-gray-300 text-sm">{achievement.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;