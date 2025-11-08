import { useState, useEffect } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";
import { HiExternalLink } from "react-icons/hi";
import { IoMoon, IoSunny } from "react-icons/io5";
import backgroundImage from "@/assets/background.jpg";

const Index = () => {
  const getInitialTheme = () => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    
    // Auto detect based on time (6am-6pm = light, 6pm-6am = dark)
    const hour = new Date().getHours();
    return hour < 6 || hour >= 18;
  };

  const [isDark, setIsDark] = useState(getInitialTheme);

  useEffect(() => {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const links = [
    {
      title: "Portfólio",
      url: "https://portifolio-edicarlos.vercel.app",
      icon: HiExternalLink,
    },
    {
      title: "GitHub",
      url: "https://github.com/ediicarllos",
      icon: FaGithub,
    },
    {
      title: "LinkedIn",
      url: "https://www.linkedin.com/in/ediicarlos",
      icon: FaLinkedin,
    },
    {
      title: "Email",
      url: "mailto:ediicarloscs@gmail.com",
      icon: FaEnvelope,
    },
    {
      title: "WhatsApp",
      url: "https://wa.me/5538998430475",
      icon: FaWhatsapp,
    },
  ];

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 sm:p-6">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-700"
        style={{ 
          backgroundImage: `url(${backgroundImage})`,
          filter: isDark ? 'brightness(0.5) saturate(1.2)' : 'brightness(1.1) saturate(0.9)',
        }}
      />
      
      {/* Overlay */}
      <div className={`absolute inset-0 backdrop-blur-[2px] transition-colors duration-700 ${
        isDark ? "bg-black/30" : "bg-white/20"
      }`} />

      {/* Theme Toggle Button */}
      <button
        onClick={() => setIsDark(!isDark)}
        className={`fixed top-6 right-6 z-50 p-3 rounded-full backdrop-blur-md border transition-all duration-300 hover:scale-110 ${
          isDark 
            ? "bg-white/10 border-white/30 text-yellow-300 hover:bg-white/20" 
            : "bg-white/20 border-white/40 text-gray-700 hover:bg-white/30"
        }`}
        aria-label="Toggle theme"
      >
        {isDark ? (
          <IoSunny className="w-6 h-6" />
        ) : (
          <IoMoon className="w-6 h-6" />
        )}
      </button>

      {/* Content */}
      <div className="relative w-full max-w-md space-y-3 animate-fade-in">
        {links.map((link, index) => {
          const Icon = link.icon;
          return (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`backdrop-blur-md border rounded-2xl p-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg ${
                isDark
                  ? "bg-white/10 border-white/20 hover:bg-white/15"
                  : "bg-white/20 border-white/30 hover:bg-white/30"
              }`}>
                <div className="flex items-center justify-center gap-3">
                  <Icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${
                    isDark ? "text-gray-100" : "text-gray-700"
                  }`} />
                  <span className={`text-lg font-medium ${
                    isDark ? "text-gray-100" : "text-gray-800"
                  }`}>
                    {link.title}
                  </span>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default Index;
