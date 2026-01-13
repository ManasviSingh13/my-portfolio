import React from 'react';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const About = () => {
  const stats = [
    {
      icon: <Award className="w-6 h-6" />,
      number: personalInfo.projectsCompleted,
      label: "Projects Completed"
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      number: personalInfo.yearsExperience,
      label: "Years Experience"
    },
    {
      icon: <GraduationCap className="w-6 h-6" />,
      number: "2026",
      label: "Graduation Year"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      number: "India",
      label: "Based In"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-white via-blue-50 to-purple-50 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 mx-auto mb-6 rounded-full"></div>
          <p className="section-subtitle">
            Passionate about creating innovative solutions and bringing ideas to life through code
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center shadow-2xl overflow-hidden">
                <img 
                  src="/profile.jpg" 
                  alt={personalInfo.name}
                  className="w-72 h-72 object-cover rounded-full"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-500 rounded-full opacity-20"></div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-purple-500 rounded-full opacity-20"></div>
            </div>
          </div>
          
          {/* Content */}
          <div className="space-y-6">
            <h3 className="text-3xl font-semibold text-gray-900">
              Computer Science Student & Passionate Developer
            </h3>
            
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                I'm a Computer Science Engineering student at <span className="font-semibold text-blue-600">{personalInfo.education.split(',')[0]}</span> 
                with a passion for creating beautiful, functional, and user-centered digital experiences. 
                Currently pursuing my B.Tech degree, graduating in <span className="font-semibold">2026</span>, I specialize in React, Node.js, 
                and modern design principles.
              </p>
              
              <p>
                My journey in technology started with curiosity about how things work behind the scenes. 
                This led me to explore various programming languages, frameworks, and design tools. 
                I believe in writing clean, efficient code and creating intuitive user interfaces that 
                solve real-world problems.
              </p>
              
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing to 
                open-source projects, or enjoying a good cup of coffee while sketching out ideas 
                for my next project. I'm always eager to learn and collaborate with fellow developers.
              </p>
            </div>
            
            {/* Education Badge */}
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full font-medium">
              <GraduationCap size={20} />
              <span>{personalInfo.education}</span>
            </div>
          </div>
        </div>
        
        {/* Stats Grid */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6 bg-white/70 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl hover-lift group border border-white/50 transition-all duration-300">
              <div className="text-blue-600 mb-3 flex justify-center group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">{stat.number}</div>
              <div className="text-gray-600 text-sm group-hover:text-gray-700 transition-colors">{stat.label}</div>
              <div className="w-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-3 group-hover:w-12 transition-all duration-500 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;