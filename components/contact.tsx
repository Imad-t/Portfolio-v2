import { Button } from "@/components/ui/button"
import { Linkedin } from "lucide-react"

export default function Contact() {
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