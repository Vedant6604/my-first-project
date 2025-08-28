import React from 'react';
import { Award, ExternalLink } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      title: 'Build Your Portfolio Website with HTML & CSS',
      category: 'Web Development',
      color: 'blue'
    },
    {
      title: 'Google Ads for Beginners',
      category: 'Digital Marketing',
      color: 'green'
    },
    {
      title: 'Data Visualization',
      category: 'Data Analytics',
      color: 'purple'
    },
    {
      title: 'Office Masters Excel Using AI Tools',
      category: 'Productivity',
      color: 'orange'
    },
    {
      title: 'Python with Data Analytics',
      category: 'Programming',
      color: 'red'
    }
  ];

  const colorClasses = {
    blue: 'from-blue-500/20 to-cyan-500/20 border-blue-400/30 text-cyan-400',
    green: 'from-green-500/20 to-emerald-500/20 border-green-400/30 text-green-400',
    purple: 'from-purple-500/20 to-pink-500/20 border-purple-400/30 text-purple-400',
    orange: 'from-orange-500/20 to-yellow-500/20 border-orange-400/30 text-orange-400',
    red: 'from-red-500/20 to-pink-500/20 border-red-400/30 text-red-400'
  };

  return (
    <section id="certifications" className="py-20 bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-10 right-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse animation-delay-800"></div>
      </div>
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">Certifications</h2>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            Continuous learning and skill development through professional certifications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {certifications.map((cert, index) => {
            const colorClass = colorClasses[cert.color as keyof typeof colorClasses];
            return (
              <div
                key={index}
                className={`bg-gradient-to-br ${colorClass} backdrop-blur-lg p-8 rounded-2xl border hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 hover:scale-105`}
              >
                <div className="flex items-start justify-between mb-4">
                  <Award className={`${cert.color === 'blue' ? 'text-cyan-400' : 
                                   cert.color === 'green' ? 'text-green-400' : 
                                   cert.color === 'purple' ? 'text-purple-400' : 
                                   cert.color === 'orange' ? 'text-orange-400' : 'text-red-400'}`} size={32} />
                  <button className="text-gray-300 hover:text-white transition-colors duration-300">
                    <ExternalLink size={20} />
                  </button>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{cert.title}</h3>
                <p className="text-gray-300 text-sm">{cert.category}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certifications;