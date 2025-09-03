import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  Code,
  Smartphone,
  Users,
  Lightbulb,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Twitter,
  CheckCircle,
  Star,
  TrendingUp,
  Shield,
  Zap,
  Sun,
  Moon,
  Sparkles,
  Rocket,
  Globe,
  Database,
} from "lucide-react";
import Jupiter from "./assets/images/jupiter.jpeg";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setIsDarkMode(savedTheme === "dark");
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setIsDarkMode(true);
    }
  }, []);

  useEffect(() => {
    // Apply theme to document
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "services", "team", "contact"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const portfolioProjects = [
    {
      title: "Jupiter Fund Management",
      description:
        "Comprehensive investment management platform with advanced portfolio analytics and client reporting systems.",
      url: "https://www.jupiterfundmanagement.com/",
      category: "Finance",
      technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
      features: [
        "Portfolio Analytics",
        "Client Dashboard",
        "Risk Management",
        "Reporting",
      ],
      color: "from-blue-600 to-indigo-700",
      icon: <TrendingUp className="w-8 h-8" />,
      image: Jupiter,
    },
    {
      title: "Orbit Financial",
      description:
        "Modern fintech platform providing seamless financial services and digital banking solutions for Nigerian market.",
      url: "https://orbitfinancial.ng/",
      category: "Finance",
      technologies: ["Next.js", "TypeScript", "MongoDB", "Stripe"],
      features: [
        "Digital Banking",
        "Payment Processing",
        "KYC Integration",
        "Mobile App",
      ],
      color: "from-green-600 to-emerald-700",
      icon: <Globe className="w-8 h-8" />,
      image: Jupiter,
    },
    {
      title: "DevTage Financial Services",
      description:
        "Enterprise financial services platform with advanced trading capabilities and real-time market data integration.",
      url: "https://devtagefs.com/",
      category: "Finance",
      technologies: ["Vue.js", "Python", "Redis", "Docker"],
      features: [
        "Trading Platform",
        "Market Data",
        "Risk Analytics",
        "Compliance",
      ],
      color: "from-purple-600 to-violet-700",
      icon: <Shield className="w-8 h-8" />,
      image: Jupiter,
    },
    {
      title: "Lending Platform",
      description:
        "Innovative peer-to-peer lending platform with automated credit scoring and seamless loan management system.",
      url: "https://lendingdevweb.vercel.app/",
      category: "Finance",
      technologies: ["React", "Express", "MySQL", "Vercel"],
      features: [
        "Credit Scoring",
        "Loan Management",
        "P2P Lending",
        "Analytics",
      ],
      color: "from-orange-600 to-red-700",
      icon: <Zap className="w-8 h-8" />,
      image: Jupiter,
    },
  ];

  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Web Development",
      description:
        "Custom web applications built with cutting-edge technologies for optimal performance and user experience.",
      features: [
        "React & Next.js",
        "Node.js Backend",
        "Cloud Deployment",
        "SEO Optimized",
      ],
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile Development",
      description:
        "Native and cross-platform mobile apps that deliver exceptional user experiences across all devices.",
      features: [
        "iOS & Android",
        "React Native",
        "Flutter",
        "App Store Optimization",
      ],
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Consulting & Architecture",
      description:
        "Strategic technology consulting and solution architecture to drive your business forward.",
      features: [
        "Technology Strategy",
        "System Architecture",
        "Digital Transformation",
        "Performance Optimization",
      ],
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Product Development",
      description:
        "End-to-end product development from concept to launch, turning your ideas into reality.",
      features: [
        "MVP Development",
        "UI/UX Design",
        "Product Strategy",
        "Market Validation",
      ],
    },
  ];

  const industries = [
    {
      title: "Finance",
      description: "Secure, scalable fintech solutions",
      icon: <TrendingUp className="w-6 h-6" />,
      color: "bg-green-500",
    },
    {
      title: "Education",
      description: "Innovative learning platforms",
      icon: <Shield className="w-6 h-6" />,
      color: "bg-blue-500",
    },
    {
      title: "Lifestyle",
      description: "Consumer-focused applications",
      icon: <Zap className="w-6 h-6" />,
      color: "bg-purple-500",
    },
  ];

  const team = [
    {
      name: "Ayodeji Saba",
      role: "CEO",
      image:
        "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      bio: "Visionary leader driving Codakraft's mission to solve real-world problems through innovative technology solutions",
    },
    {
      name: "Valentina Atewogbade",
      role: "COO",
      image:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      bio: "Operations expert ensuring seamless project delivery and exceptional client experiences across all sectors",
    },
    {
      name: "Adedamola Agunbiade",
      role: "CTO",
      image:
        "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      bio: "Technical architect specializing in scalable solutions across finance, education, and lifestyle platforms",
    },
  ];

  const floatingElements = [
    { icon: <Code className="w-6 h-6" />, delay: 0, color: "text-blue-500" },
    {
      icon: <Smartphone className="w-6 h-6" />,
      delay: 1,
      color: "text-purple-500",
    },
    {
      icon: <Database className="w-6 h-6" />,
      delay: 2,
      color: "text-green-500",
    },
    { icon: <Globe className="w-6 h-6" />, delay: 3, color: "text-orange-500" },
    { icon: <Rocket className="w-6 h-6" />, delay: 4, color: "text-red-500" },
    {
      icon: <Sparkles className="w-6 h-6" />,
      delay: 5,
      color: "text-yellow-500",
    },
  ];

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDarkMode ? "dark" : ""
      }`}
    >
      <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800 z-50 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Codakraft
                  </span>
                </div>
              </div>

              <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-8">
                  {[
                    "Home",
                    "About",
                    "Services",
                    "Portfolio",
                    "Team",
                    "Contact",
                  ].map((item) => (
                    <button
                      key={item}
                      onClick={() => scrollToSection(item.toLowerCase())}
                      className={`px-3 py-2 text-sm font-medium transition-colors ${
                        activeSection === item.toLowerCase()
                          ? "text-blue-600 dark:text-blue-400"
                          : "text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                  aria-label="Toggle theme"
                >
                  {isDarkMode ? (
                    <Sun className="w-5 h-5" />
                  ) : (
                    <Moon className="w-5 h-5" />
                  )}
                </button>

                <div className="md:hidden">
                  <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    {isMenuOpen ? (
                      <X className="w-6 h-6" />
                    ) : (
                      <Menu className="w-6 h-6" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {[
                  "Home",
                  "About",
                  "Services",
                  "Portfolio",
                  "Team",
                  "Contact",
                ].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="block px-3 py-2 text-base font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 w-full text-left"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </nav>

        {/* Enhanced Hero Section */}
        <section
          id="home"
          className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900 relative overflow-hidden"
        >
          {/* Animated Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            {/* Floating geometric shapes */}
            <div
              className="absolute top-20 left-10 w-20 h-20 bg-blue-200 dark:bg-blue-800 rounded-full opacity-20 animate-bounce"
              style={{ animationDelay: "0s", animationDuration: "3s" }}
            ></div>
            <div
              className="absolute top-40 right-20 w-16 h-16 bg-purple-200 dark:bg-purple-800 rounded-lg opacity-20 animate-pulse"
              style={{ animationDelay: "1s" }}
            ></div>
            <div
              className="absolute bottom-40 left-20 w-12 h-12 bg-green-200 dark:bg-green-800 rounded-full opacity-20 animate-ping"
              style={{ animationDelay: "2s" }}
            ></div>
            <div
              className="absolute bottom-20 right-40 w-24 h-24 bg-yellow-200 dark:bg-yellow-800 rounded-lg opacity-20 animate-bounce"
              style={{ animationDelay: "3s", animationDuration: "4s" }}
            ></div>

            {/* Floating tech icons */}
            {floatingElements.map((element, index) => (
              <div
                key={index}
                className={`absolute ${element.color} opacity-30 animate-float`}
                style={{
                  top: `${20 + index * 15}%`,
                  left: `${10 + index * 15}%`,
                  animationDelay: `${element.delay}s`,
                  animationDuration: "6s",
                }}
              >
                {element.icon}
              </div>
            ))}

            {/* Grid pattern */}
            <div className="absolute inset-0 bg-grid-pattern opacity-5 dark:opacity-10"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                {/* Animated badge */}
                <div className="inline-flex items-center px-4 py-2 bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium animate-fade-in-up">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Crafting Digital Excellence Since 2020
                </div>

                <h1
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight animate-fade-in-up"
                  style={{ animationDelay: "0.2s" }}
                >
                  <span className="block text-gray-900 dark:text-white">
                    Transforming Ideas
                  </span>
                  <span className="block text-gray-900 dark:text-white">
                    Into Digital
                  </span>
                  <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient">
                    Reality
                  </span>
                </h1>

                <p
                  className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl animate-fade-in-up"
                  style={{ animationDelay: "0.4s" }}
                >
                  We provide value and solve real-life problems through
                  innovative technology solutions. From web and mobile
                  applications to strategic consulting, we're your partners in
                  digital transformation across
                  <span className="font-semibold text-blue-600 dark:text-blue-400">
                    {" "}
                    finance
                  </span>
                  ,
                  <span className="font-semibold text-green-600 dark:text-green-400">
                    {" "}
                    education
                  </span>
                  , and
                  <span className="font-semibold text-purple-600 dark:text-purple-400">
                    {" "}
                    lifestyle
                  </span>{" "}
                  sectors.
                </p>

                {/* Stats */}
                <div
                  className="flex flex-wrap gap-8 animate-fade-in-up"
                  style={{ animationDelay: "0.6s" }}
                >
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                      50+
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Projects Delivered
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                      3
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Industries Served
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                      100%
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Client Satisfaction
                    </div>
                  </div>
                </div>

                <div
                  className="flex flex-col sm:flex-row gap-4 animate-fade-in-up"
                  style={{ animationDelay: "0.8s" }}
                >
                  <button
                    onClick={() => scrollToSection("services")}
                    className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    Explore Services
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button
                    onClick={() => scrollToSection("contact")}
                    className="inline-flex items-center px-8 py-4 border-2 border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 font-medium rounded-xl hover:bg-blue-600 dark:hover:bg-blue-400 hover:text-white dark:hover:text-gray-900 transition-all duration-300 backdrop-blur-sm"
                  >
                    Get Started
                  </button>
                </div>
              </div>

              <div className="lg:justify-self-end">
                <div className="relative">
                  {/* Main gradient orb */}
                  <div className="w-80 h-80 lg:w-96 lg:h-96 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 rounded-full opacity-20 blur-3xl animate-pulse-slow"></div>

                  {/* Secondary orbs */}
                  <div
                    className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-br from-green-400 to-blue-500 rounded-full opacity-30 blur-2xl animate-float"
                    style={{ animationDelay: "1s" }}
                  ></div>
                  <div
                    className="absolute bottom-10 left-10 w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-25 blur-xl animate-float"
                    style={{ animationDelay: "2s" }}
                  ></div>

                  {/* Interactive tech stack showcase */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="grid grid-cols-3 gap-6">
                      {/* Center piece - larger */}
                      <div className="col-span-3 flex justify-center mb-4">
                        <div className="w-24 h-24 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl flex items-center justify-center hover:scale-110 transition-all duration-500 hover:rotate-12 cursor-pointer border border-gray-100 dark:border-gray-700">
                          <Rocket className="w-12 h-12 text-gradient bg-gradient-to-r from-blue-600 to-purple-600" />
                        </div>
                      </div>

                      {/* Surrounding tech icons */}
                      <div
                        className="w-16 h-16 bg-white dark:bg-gray-800 rounded-xl shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-300 hover:-rotate-6 cursor-pointer border border-gray-100 dark:border-gray-700 animate-float"
                        style={{ animationDelay: "0s" }}
                      >
                        <Code className="w-8 h-8 text-blue-600" />
                      </div>
                      <div
                        className="w-16 h-16 bg-white dark:bg-gray-800 rounded-xl shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-300 hover:rotate-6 cursor-pointer border border-gray-100 dark:border-gray-700 animate-float"
                        style={{ animationDelay: "1s" }}
                      >
                        <Smartphone className="w-8 h-8 text-purple-600" />
                      </div>
                      <div
                        className="w-16 h-16 bg-white dark:bg-gray-800 rounded-xl shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-300 hover:-rotate-6 cursor-pointer border border-gray-100 dark:border-gray-700 animate-float"
                        style={{ animationDelay: "2s" }}
                      >
                        <Database className="w-8 h-8 text-green-600" />
                      </div>
                      <div
                        className="w-16 h-16 bg-white dark:bg-gray-800 rounded-xl shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-300 hover:rotate-6 cursor-pointer border border-gray-100 dark:border-gray-700 animate-float"
                        style={{ animationDelay: "3s" }}
                      >
                        <Users className="w-8 h-8 text-orange-600" />
                      </div>
                      <div
                        className="w-16 h-16 bg-white dark:bg-gray-800 rounded-xl shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-300 hover:-rotate-6 cursor-pointer border border-gray-100 dark:border-gray-700 animate-float"
                        style={{ animationDelay: "4s" }}
                      >
                        <Globe className="w-8 h-8 text-indigo-600" />
                      </div>
                      <div
                        className="w-16 h-16 bg-white dark:bg-gray-800 rounded-xl shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-300 hover:rotate-6 cursor-pointer border border-gray-100 dark:border-gray-700 animate-float"
                        style={{ animationDelay: "5s" }}
                      >
                        <Lightbulb className="w-8 h-8 text-yellow-600" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                About Codakraft
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Our vision is to provide value and solve real-life problems
                through technology, delivering innovative solutions across
                finance, education, and lifestyle sectors.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Why Choose Codakraft?
                </h3>
                <div className="space-y-4">
                  {[
                    "Proven track record in finance, education, and lifestyle sectors",
                    "Expert team with deep technical expertise",
                    "Client-focused approach with transparent communication",
                    "Cutting-edge technologies and best practices",
                    "End-to-end solutions from concept to deployment",
                  ].map((item, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 dark:text-gray-300">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {industries.map((industry, index) => (
                  <div
                    key={index}
                    className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                  >
                    <div
                      className={`inline-flex items-center justify-center w-12 h-12 ${industry.color} text-white rounded-lg mb-4`}
                    >
                      {industry.icon}
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {industry.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      {industry.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section
          id="services"
          className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Our Services
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Comprehensive technology solutions tailored to your business
                needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-100 dark:border-gray-700"
                >
                  <div className="flex items-center mb-6">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-lg mr-4">
                      <div className="text-blue-600 dark:text-blue-400">
                        {service.icon}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    {service.description}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {service.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-center text-sm text-gray-500 dark:text-gray-400"
                      >
                        <Star className="w-4 h-4 text-yellow-500 mr-2" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section
          id="portfolio"
          className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Our Portfolio
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Showcasing our expertise through successful projects across
                finance, education, and lifestyle sectors
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {portfolioProjects.map((project, index) => (
                <div
                  key={index}
                  className="group relative bg-white dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-gray-100 dark:border-gray-700 overflow-hidden"
                >
                  {/* Gradient overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  ></div>

                  {/* Website Preview Placeholder */}
                  <div
                    className="relative h-48 overflow-hidden"
                    style={{
                      backgroundImage: `url(${project.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-30`}
                    ></div>
                    <div className="absolute inset-0 bg-black/40"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div
                          className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${project.color} rounded-2xl text-white mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                        >
                          {project.icon}
                        </div>
                        <div className="text-sm font-medium text-white drop-shadow-lg">
                          {project.category} Platform
                        </div>
                      </div>
                    </div>

                    {/* Browser mockup */}
                    <div className="absolute top-4 left-4 right-4">
                      <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg shadow-sm p-2">
                        <div className="flex items-center space-x-2 mb-2">
                          <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                          <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                          <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                        </div>
                        <div className="bg-gray-100/80 dark:bg-gray-700/80 rounded text-xs px-2 py-1 text-gray-600 dark:text-gray-400 truncate">
                          {project.url}
                        </div>
                      </div>
                    </div>

                    {/* Floating elements */}
                    <div className="absolute top-6 right-6 w-8 h-8 bg-white/30 rounded-full animate-pulse"></div>
                    <div
                      className="absolute bottom-6 left-6 w-6 h-6 bg-white/40 rounded-full animate-bounce"
                      style={{ animationDelay: "1s" }}
                    ></div>
                  </div>

                  {/* Content */}
                  <div className="relative p-8">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                            {project.title}
                          </h3>
                          <span
                            className={`inline-block px-3 py-1 text-xs font-medium bg-gradient-to-r ${project.color} text-white rounded-full mt-2`}
                          >
                            {project.category}
                          </span>
                        </div>
                      </div>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 hover:scale-110 transform"
                      >
                        <ArrowRight className="w-5 h-5" />
                      </a>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Features */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                        Key Features
                      </h4>
                      <div className="grid grid-cols-2 gap-2">
                        {project.features.map((feature, featureIndex) => (
                          <div
                            key={featureIndex}
                            className="flex items-center text-sm text-gray-600 dark:text-gray-400"
                          >
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                        Technologies Used
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-3 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/50 hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Visit button */}
                    <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-700">
                      <div className="flex space-x-3">
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex-1 inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r ${project.color} text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 group-hover:shadow-xl`}
                        >
                          Visit Live Site
                          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <button className="px-4 py-3 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                          <Globe className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Decorative elements */}
                  <div className="absolute top-52 right-4 w-20 h-20 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute bottom-4 left-4 w-16 h-16 bg-gradient-to-br from-green-400/20 to-blue-400/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                </div>
              ))}
            </div>

            {/* Call to action */}
            <div className="text-center mt-16">
              <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <Sparkles className="w-5 h-5 mr-2" />
                Ready to start your project?
              </div>
              <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
                Join our satisfied clients and let us transform your ideas into
                exceptional digital solutions
              </p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        {/* <section
          id="team"
          className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Meet Our Team
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Talented professionals dedicated to bringing your vision to life
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
              {team.map((member, index) => (
                <div key={index} className="text-center group">
                  <div className="relative mb-4">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-32 h-32 rounded-full mx-auto object-cover shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                    />
                    <div className="absolute inset-0 bg-blue-600 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {member.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section> */}

        {/* Contact Section */}
        <section
          id="contact"
          className="py-20 bg-gradient-to-br from-gray-900 to-blue-900 dark:from-gray-800 dark:to-blue-800 text-white transition-colors duration-300"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                Let's discuss your project and bring your ideas to life with our
                expertise
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold mb-8">Get in Touch</h3>
                <div className="space-y-6">
                  <div className="flex items-center">
                    <div className="p-3 bg-blue-600 rounded-lg mr-4">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-blue-100">hello@codakraft.com</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="p-3 bg-blue-600 rounded-lg mr-4">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-blue-100">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="p-3 bg-blue-600 rounded-lg mr-4">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-blue-100">San Francisco, CA</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <h4 className="text-lg font-medium mb-4">Follow Us</h4>
                  <div className="flex space-x-4">
                    <a
                      href="#"
                      className="p-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                    >
                      <Github className="w-6 h-6" />
                    </a>
                    <a
                      href="#"
                      className="p-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                    >
                      <Linkedin className="w-6 h-6" />
                    </a>
                    <a
                      href="#"
                      className="p-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                    >
                      <Twitter className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <form className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium mb-2"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-400 focus:bg-white/20 transition-colors text-white placeholder-blue-100"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-400 focus:bg-white/20 transition-colors text-white placeholder-blue-100"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-400 focus:bg-white/20 transition-colors text-white placeholder-blue-100 resize-none"
                      placeholder="Tell us about your project"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors transform hover:scale-105 duration-300"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 dark:bg-gray-800 text-white py-8 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="mb-4">
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Codakraft
                </span>
              </div>
              <p className="text-gray-400">
                © 2025 Codakraft. All rights reserved. Crafting digital
                excellence through innovative technology solutions.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
