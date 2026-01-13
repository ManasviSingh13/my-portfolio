import React from 'react';
import { Code, Globe, Palette, Smartphone, Star, Award, Zap, Target } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

const Skills = () => {
  const iconMap = {
    Code: Code,
    Globe: Globe,
    Palette: Palette,
    Smartphone: Smartphone
  };

  const skillLevels = {
    'React': 90,
    'Vue.js': 85,
    'TypeScript': 80,
    'Tailwind CSS': 95,
    'Next.js': 75,
    'Node.js': 85,
    'Python': 80,
    'PostgreSQL': 70,
    'MongoDB': 75,
    'Express': 80,
    'Figma': 90,
    'Adobe XD': 85,
    'Photoshop': 80,
    'Illustrator': 75,
    'React Native': 85,
    'Flutter': 70,
    'iOS': 75,
    'Android': 80,
    'Cross-platform': 85
  };

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="section-header">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-white/10 rounded-full px-6 py-2 mb-6">
            <Zap className="w-5 h-5 text-yellow-400" />
            <span className="text-white font-medium">Skills & Expertise</span>
          </div>
          <h2 className="section-title text-white">What I Bring to the Table</h2>
          <p className="section-subtitle text-gray-300">
            A comprehensive toolkit of modern technologies and creative skills to turn your vision into reality
          </p>
        </div>

        {/* Main Skills Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {skillCategories.map((category, index) => {
            const IconComponent = iconMap[category.icon];

            return (
              <div
                key={index}
                className="group relative bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25"
              >
                {/* Background Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Icon */}
                <div className="relative z-10 flex justify-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:rotate-6">
                    <IconComponent size={36} />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white text-center mb-6 relative z-10">
                  {category.title}
                </h3>

                {/* Skills with Progress Bars */}
                <div className="space-y-4 relative z-10">
                  {category.skills.map((skill, skillIndex) => {
                    const level = skillLevels[skill] || 80;
                    return (
                      <div key={skillIndex} className="group/skill">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-gray-300 text-sm font-medium">{skill}</span>
                          <div className="flex items-center space-x-1">
                            <span className="text-xs text-gray-400">{level}%</span>
                            {level >= 85 && <Star className="w-3 h-3 text-yellow-400 fill-current" />}
                          </div>
                        </div>
                        <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-400 to-purple-500 rounded-full transition-all duration-1000 ease-out group-hover/skill:from-blue-300 group-hover/skill:to-purple-400"
                            style={{width: `${level}%`}}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-blue-400 rounded-full opacity-60 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute bottom-4 left-4 w-3 h-3 bg-purple-400 rounded-full opacity-40 group-hover:opacity-100 transition-opacity delay-100"></div>
              </div>
            );
          })}
        </div>

        {/* Additional Skills - Interactive Tags */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center justify-center space-x-2">
            <Target className="w-6 h-6 text-green-400" />
            <span>Additional Technologies</span>
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { name: 'Git', level: 'Expert', color: 'from-green-400 to-emerald-500' },
              { name: 'Docker', level: 'Advanced', color: 'from-blue-400 to-cyan-500' },
              { name: 'AWS', level: 'Intermediate', color: 'from-orange-400 to-red-500' },
              { name: 'Linux', level: 'Advanced', color: 'from-gray-400 to-slate-500' },
              { name: 'Webpack', level: 'Intermediate', color: 'from-purple-400 to-indigo-500' },
              { name: 'Jest', level: 'Advanced', color: 'from-red-400 to-pink-500' },
              { name: 'Redux', level: 'Expert', color: 'from-purple-400 to-violet-500' },
              { name: 'GraphQL', level: 'Intermediate', color: 'from-pink-400 to-rose-500' },
              { name: 'REST APIs', level: 'Expert', color: 'from-teal-400 to-green-500' },
              { name: 'Agile', level: 'Advanced', color: 'from-indigo-400 to-blue-500' }
            ].map((tech, index) => (
              <div
                key={index}
                className="group relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 hover:bg-white/20 hover:border-white/30 transition-all duration-300 hover:transform hover:scale-110 hover:shadow-lg hover:shadow-white/10 cursor-pointer"
              >
                <div className="flex items-center space-x-2">
                  <span className="text-white font-medium">{tech.name}</span>
                  <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${tech.color} group-hover:animate-pulse`}></div>
                </div>
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                  {tech.level}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievement Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: <Award className="w-8 h-8" />, number: '25+', label: 'Projects Completed', color: 'from-yellow-400 to-orange-500' },
            { icon: <Star className="w-8 h-8" />, number: '2+', label: 'Years Experience', color: 'from-blue-400 to-purple-500' },
            { icon: <Target className="w-8 h-8" />, number: '15+', label: 'Technologies', color: 'from-green-400 to-teal-500' },
            { icon: <Zap className="w-8 h-8" />, number: '100%', label: 'Dedication', color: 'from-pink-400 to-rose-500' }
          ].map((stat, index) => (
            <div key={index} className="text-center group">
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${stat.color} rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <div className="text-white">
                  {stat.icon}
                </div>
              </div>
              <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;