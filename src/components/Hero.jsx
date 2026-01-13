import React from 'react';
import { ChevronDown, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';

const Hero = () => {
  const iconMap = {
    Github: Github,
    Linkedin: Linkedin,
    Mail: Mail
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-600 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-orange-400 rounded-full mix-blend-multiply filter blur-xl opacity-25 animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/2 w-80 h-80 bg-green-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="animate-fade-in">
          {/* Greeting */}
          <p className="text-lg md:text-xl text-white mb-4 font-medium drop-shadow-lg">
            Hello, I'm
          </p>
          
          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            <span className="gradient-text bg-gradient-to-r from-yellow-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent">
              {personalInfo.name}
            </span>
          </h1>
          
          {/* Subtitle */}
          <h2 className="text-2xl md:text-3xl text-white mb-4 font-semibold drop-shadow-lg">
            {personalInfo.title}
          </h2>
          
          {/* Education */}
          <div className="flex items-center justify-center space-x-2 text-white mb-8 drop-shadow-lg">
            <MapPin size={18} />
            <span>{personalInfo.education}</span>
          </div>
          
          {/* Description */}
          <p className="text-xl md:text-2xl text-white mb-12 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
            {personalInfo.description}
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="#projects"
              className="btn-primary"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="btn-secondary"
            >
              Get In Touch
            </a>
          </div>
          
          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            {socialLinks.map((social, index) => {
              const IconComponent = iconMap[social.icon];
              return (
                <a
                  key={index}
                  href={social.url}
                  className="text-white hover:text-yellow-300 transition-all duration-300 hover:scale-110 drop-shadow-lg"
                  target={social.icon !== 'Mail' ? '_blank' : undefined}
                  rel={social.icon !== 'Mail' ? 'noopener noreferrer' : undefined}
                  aria-label={social.name}
                >
                  <IconComponent size={28} />
                </a>
              );
            })}
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <a href="#about" className="text-white hover:text-yellow-300 transition-colors drop-shadow-lg">
            <ChevronDown size={32} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;