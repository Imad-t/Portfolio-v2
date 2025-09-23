import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Code, Users, Award, Zap } from "lucide-react"

export default function About() {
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