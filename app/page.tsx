"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Github, Linkedin, FileText, Menu, X, Award, Code, Users, Zap, ChevronUp } from "lucide-react"
import ConvaiAvatar from "@/components/convai-avatar"
import { Progress } from "@/components/ui/progress"

function useScrollAnimation() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      },
    )

    // Observe all elements with scroll-animate class
    const animatedElements = document.querySelectorAll(".scroll-animate")
    animatedElements.forEach((el) => observer.observe(el))

    return () => {
      animatedElements.forEach((el) => observer.unobserve(el))
    }
  }, [])
}

// Navigation Component
function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsOpen(false)
    }
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      {
        threshold: 0.3,
        rootMargin: "-20% 0px -20% 0px",
      },
    )

    const sections = document.querySelectorAll("section[id]")
    sections.forEach((section) => observer.observe(section))

    return () => {
      sections.forEach((section) => observer.unobserve(section))
    }
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-purple-400">
          <img src="/myLogo.png" alt="Logo" className="h-10 w-12 inline-block mr-2" /> 
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8">
          {["Home", "About", "Projects", "Contact"].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className={`text-foreground hover:text-purple-400 transition-colors relative ${
                activeSection === item.toLowerCase() ? "text-purple-400" : ""
              }`}
            >
              {item}
              {activeSection === item.toLowerCase() && (
                <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-purple-400 rounded-full"></div>
              )}
            </button>
          ))}
        </div>

        {/* Mobile Navigation */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-background/95 backdrop-blur-md border-b border-border md:hidden">
            <div className="flex flex-col space-y-4 p-4">
              {["Home", "About", "Projects", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-left text-foreground hover:text-purple-400 transition-colors ${
                    activeSection === item.toLowerCase() ? "text-purple-400" : ""
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 p-3 bg-purple-600 hover:bg-purple-700 text-white rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          aria-label="Scroll to top"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}
    </>
  )
}

// Hero Section
function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20">
      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 scroll-animate fade-in-left">
          <h1 className="text-5xl lg:text-7xl font-bold text-balance">
            Front-End React
            <span className="text-purple-400 block">Developer</span>
          </h1>
          <p className="text-xl text-muted-foreground text-pretty">
            Hi, I am Imad-Eddine Terraf, a passionate front-end React developer based in Algiers, Algeria.
          </p>

          {/* Social Links */}
          <div className="flex space-x-4">
            <Button variant="outline" size="icon" asChild>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-5 h-5" />
              </a>
            </Button>
            <Button variant="outline" size="icon" asChild>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5" />
              </a>
            </Button>
            <Button variant="outline" size="icon" asChild>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <FileText className="w-5 h-5" />
              </a>
            </Button>
          </div>

          {/* Tech Stack */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Tech Stack</h3>
            <div className="grid grid-cols-5 gap-4">
              {[
                { name: "HTML5", color: "bg-orange-500" },
                { name: "CSS3", color: "bg-blue-500" },
                { name: "Tailwind", color: "bg-cyan-500" },
                { name: "JavaScript", color: "bg-yellow-500" },
                { name: "React", color: "bg-blue-400" },
                { name: "Figma", color: "bg-purple-500" },
                { name: "Framer", color: "bg-green-500" },
                { name: "Bootstrap", color: "bg-purple-600" },
                { name: "Git", color: "bg-red-500" },
                { name: "VS Code", color: "bg-blue-600" },
              ].map((tech, index) => (
                <div
                  key={tech.name}
                  className={`flex flex-col items-center space-y-2 scroll-animate fade-in-up`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div
                    className={`w-12 h-12 rounded-lg ${tech.color} flex items-center justify-center text-white font-bold text-sm`}
                  >
                    {tech.name.slice(0, 2)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="h-96 lg:h-[500px] scroll-animate fade-in-right">
          <ConvaiAvatar />
        </div>
      </div>
    </section>
  )
}

// About Section
function AboutSection() {
  const skills = [
    { name: "React & Next.js", level: 95 },
    { name: "TypeScript", level: 90 },
    { name: "Tailwind CSS", level: 92 },
    { name: "JavaScript", level: 88 },
    { name: "Node.js", level: 75 },
    { name: "Three.js", level: 70 },
  ]

  const achievements = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "50+ Projects",
      description: "Successfully delivered web applications",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "30+ Clients",
      description: "Satisfied clients worldwide",
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "3+ Years",
      description: "Professional development experience",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "99% Uptime",
      description: "Reliable and performant applications",
    },
  ]

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-balance scroll-animate fade-in-up">
            About <span className="text-purple-400">Me</span>
          </h2>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
            <div className="space-y-6 scroll-animate fade-in-left">
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-purple-400">My Story</h3>
                <p className="text-lg text-muted-foreground text-pretty">
                  I'm a passionate front-end developer with expertise in React and modern web technologies. My journey
                  began with a curiosity about how websites work, which evolved into a deep love for creating beautiful,
                  functional, and user-friendly interfaces.
                </p>
                <p className="text-lg text-muted-foreground text-pretty">
                  Based in Algiers, Algeria, I work with clients worldwide to bring their digital visions to life. My
                  focus is on clean code, responsive design, and cutting-edge technologies that deliver exceptional user
                  experiences.
                </p>
                <p className="text-lg text-muted-foreground text-pretty">
                  I believe in continuous learning and staying up-to-date with the latest trends in web development.
                  Whether it's exploring new frameworks, optimizing performance, or implementing innovative UI/UX
                  patterns, I'm always excited to push the boundaries of what's possible on the web.
                </p>
              </div>

              {/* Skills Progress Bars */}
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-purple-400">Technical Skills</h3>
                <div className="space-y-4">
                  {skills.map((skill, index) => (
                    <div
                      key={skill.name}
                      className={`space-y-2 scroll-animate fade-in-up`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-muted-foreground">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6 scroll-animate fade-in-right">
              {/* Quick Facts Card */}
              <Card className="p-6">
                <CardContent className="space-y-4">
                  <h3 className="text-xl font-semibold">Quick Facts</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Location</span>
                      <span>Algiers, Algeria</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Experience</span>
                      <span>3+ Years</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Specialization</span>
                      <span>React Development</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Languages</span>
                      <span>Arabic, French, English</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Availability</span>
                      <span className="text-green-500">Open to work</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Services Card */}
              <Card className="p-6">
                <CardContent className="space-y-4">
                  <h3 className="text-xl font-semibold">What I Do</h3>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium">Frontend Development</h4>
                        <p className="text-sm text-muted-foreground">Modern React applications with TypeScript</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium">UI/UX Implementation</h4>
                        <p className="text-sm text-muted-foreground">Pixel-perfect designs with smooth animations</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium">Performance Optimization</h4>
                        <p className="text-sm text-muted-foreground">Fast, SEO-friendly web applications</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium">3D Web Experiences</h4>
                        <p className="text-sm text-muted-foreground">Interactive 3D elements with Three.js</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {achievements.map((achievement, index) => (
              <Card
                key={index}
                className={`p-6 text-center hover:shadow-lg transition-shadow scroll-animate fade-in-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="space-y-3">
                  <div className="flex justify-center text-purple-400">{achievement.icon}</div>
                  <h4 className="text-2xl font-bold">{achievement.title}</h4>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Technology Stack */}
          <div className="text-center scroll-animate fade-in-up">
            <h3 className="text-2xl font-semibold mb-8 text-purple-400">Technology Stack</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {[
                { name: "React", color: "bg-blue-500", icon: "⚛️" },
                { name: "Next.js", color: "bg-gray-800", icon: "▲" },
                { name: "TypeScript", color: "bg-blue-600", icon: "TS" },
                { name: "Tailwind", color: "bg-cyan-500", icon: "🎨" },
                { name: "Three.js", color: "bg-green-600", icon: "🎮" },
                { name: "Node.js", color: "bg-green-500", icon: "🟢" },
                { name: "Git", color: "bg-orange-500", icon: "📝" },
                { name: "Figma", color: "bg-purple-500", icon: "🎯" },
                { name: "Vercel", color: "bg-black", icon: "▲" },
                { name: "Firebase", color: "bg-yellow-500", icon: "🔥" },
                { name: "Framer", color: "bg-pink-500", icon: "✨" },
                { name: "VS Code", color: "bg-blue-600", icon: "💻" },
              ].map((tech, index) => (
                <div
                  key={tech.name}
                  className={`flex flex-col items-center space-y-2 group scroll-animate fade-in-up`}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div
                    className={`w-16 h-16 rounded-xl ${tech.color} flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform`}
                  >
                    {tech.icon}
                  </div>
                  <span className="text-sm font-medium">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Projects Section
function ProjectsSection() {
  const webProjects = [
    {
      title: "E-Commerce Platform",
      description: "A modern e-commerce platform with payment integration, user authentication, and admin dashboard",
      tech: ["React", "Next.js", "Tailwind", "Stripe", "PostgreSQL"],
      image: "/ecommerce-platform-interface.png",
      github: "https://github.com",
      live: "https://example.com",
      featured: true,
    },
    {
      title: "Portfolio Website",
      description: "A responsive portfolio website with 3D elements and interactive animations",
      tech: ["React", "Three.js", "Framer Motion", "TypeScript"],
      image: "/portfolio-website-design.png",
      github: "https://github.com",
      live: "https://example.com",
      featured: true,
    },
    {
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates and team collaboration",
      tech: ["React", "TypeScript", "Firebase", "Material-UI"],
      image: "/task-management-app.png",
      github: "https://github.com",
      live: "https://example.com",
      featured: false,
    },
    {
      title: "Social Media Dashboard",
      description: "Analytics dashboard for social media management with data visualization",
      tech: ["React", "Next.js", "Chart.js", "Tailwind"],
      image: "/social-media-analytics-dashboard.png",
      github: "https://github.com",
      live: "https://example.com",
      featured: false,
    },
    {
      title: "Real Estate Platform",
      description: "Property listing platform with advanced search and filtering capabilities",
      tech: ["React", "Next.js", "MongoDB", "Mapbox"],
      image: "/real-estate-website.png",
      github: "https://github.com",
      live: "https://example.com",
      featured: false,
    },
    {
      title: "Learning Management System",
      description: "Educational platform with course management, progress tracking, and video streaming",
      tech: ["React", "Node.js", "Express", "MySQL"],
      image: "/online-learning-platform.png",
      github: "https://github.com",
      live: "https://example.com",
      featured: false,
    },
  ]

  const mobileProjects = [
    {
      title: "Weather App",
      description: "A beautiful weather app with location-based forecasts, weather alerts, and detailed analytics",
      tech: ["React Native", "Expo", "Weather API", "AsyncStorage"],
      image: "/weather-mobile-app-interface.jpg",
      github: "https://github.com",
      live: "https://example.com",
      featured: true,
    },
    {
      title: "Fitness Tracker",
      description: "A comprehensive fitness tracking mobile application with workout plans and progress monitoring",
      tech: ["React Native", "Redux", "SQLite", "React Navigation"],
      image: "/fitness-tracker-mobile-app.jpg",
      github: "https://github.com",
      live: "https://example.com",
      featured: true,
    },
    {
      title: "Food Delivery App",
      description: "Food ordering and delivery app with real-time tracking and payment integration",
      tech: ["React Native", "Firebase", "Stripe", "Google Maps"],
      image: "/food-delivery-app.png",
      github: "https://github.com",
      live: "https://example.com",
      featured: false,
    },
    {
      title: "Expense Tracker",
      description: "Personal finance management app with budget tracking and expense categorization",
      tech: ["React Native", "Expo", "Chart.js", "AsyncStorage"],
      image: "/expense-tracker-mobile-app.jpg",
      github: "https://github.com",
      live: "https://example.com",
      featured: false,
    },
    {
      title: "Music Player",
      description: "Modern music player with playlist management, offline playback, and social features",
      tech: ["React Native", "Expo AV", "Redux", "AsyncStorage"],
      image: "/music-player-mobile-app-interface.jpg",
      github: "https://github.com",
      live: "https://example.com",
      featured: false,
    },
  ]

  const ProjectCard = ({ project, index }: { project: any; index: number }) => (
    <Card
      className={`overflow-hidden hover:shadow-lg transition-all duration-300 scroll-animate fade-in-up ${project.featured ? "ring-2 ring-purple-400/50 shadow-purple-400/20" : ""}`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {project.featured && (
        <div className="bg-gradient-to-r from-purple-600 to-purple-400 text-white text-xs font-semibold px-3 py-1 text-center">
          Featured Project
        </div>
      )}
      <div className="aspect-video bg-muted">
        <img src={project.image || "/placeholder.svg"} alt={project.title} className="w-full h-full object-cover" />
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
        <p className="text-muted-foreground mb-4 text-pretty">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech: string) => (
            <Badge key={tech} variant="secondary" className="text-xs">
              {tech}
            </Badge>
          ))}
        </div>
        <div className="flex space-x-4">
          <Button variant="outline" size="sm" asChild>
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4 mr-2" />
              Code
            </a>
          </Button>
          <Button size="sm" asChild>
            <a href={project.live} target="_blank" rel="noopener noreferrer">
              Live Demo
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-6 text-balance scroll-animate fade-in-up">
          My <span className="text-purple-400">Projects</span>
        </h2>
        <p
          className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty scroll-animate fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          Here's a showcase of my recent work, featuring both web and mobile applications built with modern technologies
          and best practices.
        </p>

        <Tabs defaultValue="web" className="max-w-7xl mx-auto">
          <TabsList
            className="grid w-full grid-cols-2 mb-8 max-w-md mx-auto scroll-animate fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <TabsTrigger value="web" className="flex items-center space-x-2">
              <Code className="w-4 h-4" />
              <span>Web Projects</span>
            </TabsTrigger>
            <TabsTrigger value="mobile" className="flex items-center space-x-2">
              <span>📱</span>
              <span>Mobile Projects</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="web" className="space-y-8">
            {/* Featured Projects */}
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-purple-400 scroll-animate fade-in-left">
                Featured Web Projects
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {webProjects
                  .filter((project) => project.featured)
                  .map((project, index) => (
                    <ProjectCard key={index} project={project} index={index} />
                  ))}
              </div>
            </div>

            {/* Other Projects */}
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-purple-400 scroll-animate fade-in-left">
                Other Web Projects
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {webProjects
                  .filter((project) => !project.featured)
                  .map((project, index) => (
                    <ProjectCard key={index} project={project} index={index} />
                  ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="mobile" className="space-y-8">
            {/* Featured Projects */}
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-purple-400 scroll-animate fade-in-left">
                Featured Mobile Projects
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {mobileProjects
                  .filter((project) => project.featured)
                  .map((project, index) => (
                    <ProjectCard key={index} project={project} index={index} />
                  ))}
              </div>
            </div>

            {/* Other Projects */}
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-purple-400 scroll-animate fade-in-left">
                Other Mobile Projects
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mobileProjects
                  .filter((project) => !project.featured)
                  .map((project, index) => (
                    <ProjectCard key={index} project={project} index={index} />
                  ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Call to Action */}
        <div className="text-center mt-12 scroll-animate fade-in-up">
          <p className="text-muted-foreground mb-6">Interested in working together? Let's discuss your next project!</p>
          <Button size="lg" asChild>
            <a href="#contact">Get In Touch</a>
          </Button>
        </div>
      </div>
    </section>
  )
}

// Contact Section
function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center scroll-animate fade-in-up">
          <h2 className="text-4xl font-bold mb-6 text-balance">
            Get In <span className="text-purple-400">Touch</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 text-pretty">
            I'm always open to discussing new opportunities and interesting projects. Let's create something amazing
            together!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <a href="mailto:imad@example.com">Send Email</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-5 h-5 mr-2" />
                LinkedIn
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Portfolio() {
  useScrollAnimation()

  useEffect(() => {
    // Set dark theme as default
    document.documentElement.classList.add("dark")
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
      <ScrollToTop />
    </div>
  )
}
