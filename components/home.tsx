import { Button } from "@/components/ui/button"
import { Github, Linkedin, FileText } from "lucide-react"
import ConvaiAvatar from "@/components/convai-avatar"

export default function Home() {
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