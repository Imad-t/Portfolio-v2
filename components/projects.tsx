import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Github, Code } from "lucide-react"

export default function Projects() {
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