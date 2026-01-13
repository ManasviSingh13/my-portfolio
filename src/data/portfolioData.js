export const personalInfo = {
  name: "Manasvi Singh",
  title: "Full-Stack Developer & UI/UX Designer",
  education: "Babu Banarasi Das Northern India Institute of Technology B.Tech CSE, 2026",
  description: "Computer Science Engineering student crafting beautiful digital experiences",
  email: "singhmanasvi341@gmail.com",
  github: "https://github.com/ManasviSingh13",
  linkedin: "https://www.linkedin.com/in/manasvisingh1",
  projectsCompleted: "25+",
  yearsExperience: "2+",
  location: "Lucknow, Uttar Pradesh, India",
  resumeUrl: "/resume.pdf"
};

export const skillCategories = [
  {
    title: "Frontend Development",
    skills: ["React", "Vue.js", "TypeScript", "Tailwind CSS", "Next.js"],
    color: "blue",
    icon: "Code"
  },
  {
    title: "Backend Development", 
    skills: ["Node.js", "Python", "PostgreSQL", "MongoDB", "Express"],
    color: "green",
    icon: "Globe"
  },
  {
    title: "Design & UI/UX",
    skills: ["Figma", "Adobe XD", "Photoshop", "Illustrator", "Prototyping"],
    color: "purple",
    icon: "Palette"
  },
  {
    title: "Mobile Development",
    skills: ["React Native", "Flutter", "iOS", "Android", "Cross-platform"],
    color: "pink",
    icon: "Smartphone"
  }
];

export const projects = [
  {
    title: "Zerodha Clone",
    description: "Stock trading platform clone with real-time market data, portfolio tracking, and trading features",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=500&h=300&fit=crop",
    technologies: ["React", "Node.js", "MongoDB", "WebSocket", "Chart.js"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/ManasviSinghh/zerodha-clone",
    category: "Full Stack"
  },
  {
    title: "Hotstar Clone",
    description: "Video streaming platform with user authentication, content library, and responsive video player",
    image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=500&h=300&fit=crop",
    technologies: ["React", "Firebase", "Redux", "Video.js", "Tailwind CSS"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/ManasviSinghh/hotstar-clone",
    category: "Full Stack"
  },
  {
    title: "Weather Application",
    description: "Weather forecasting app with location-based predictions, interactive maps, and detailed weather analytics",
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=500&h=300&fit=crop",
    technologies: ["React", "OpenWeather API", "Leaflet", "TypeScript", "Vite"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/ManasviSinghh/weather-app",
    category: "Frontend"
  },
  {
    title: "Online Game Page",
    description: "Interactive gaming platform with multiple games, user profiles, and leaderboard system",
    image: "https://images.unsplash.com/photo-1556438064-2d7646166914?w=500&h=300&fit=crop",
    technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Canvas API"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/ManasviSinghh/online-game-page",
    category: "Full Stack"
  }
];

export const socialLinks = [
  {
    name: "GitHub",
    url: personalInfo.github,
    icon: "Github"
  },
  {
    name: "LinkedIn", 
    url: personalInfo.linkedin,
    icon: "Linkedin"
  },
  {
    name: "Email",
    url: `mailto:${personalInfo.email}`,
    icon: "Mail"
  }
];