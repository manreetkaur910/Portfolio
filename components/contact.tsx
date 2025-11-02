import { Github, Linkedin, Mail } from "lucide-react"

export default function Contact() {
  // Replace with your actual GitHub URL
  const GITHUB_URL = "https://github.com/yourusername"

  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
      <div className="text-center mb-12">
        <h2 className="text-sm uppercase tracking-widest text-accent font-semibold mb-4">Contact</h2>
        <h3 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Let's Work Together</h3>
        <p className="text-foreground/70 max-w-2xl mx-auto">
          I'm always open to internships, collaborations, and opportunities where I can apply my learning and contribute
          to impactful solutions. Let's connect!
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <a
          href="mailto:manreetkaur587@gmail.com"
          className="bg-card border border-border rounded-lg p-6 hover:border-accent/50 transition-colors text-center group"
        >
          <Mail className="w-8 h-8 text-accent mx-auto mb-4 group-hover:scale-110 transition-transform" />
          <h4 className="font-semibold mb-2">Email</h4>
          <p className="text-foreground/60 text-sm break-all">manreetkaur587@gmail.com</p>
        </a>

        <a
          href="https://www.linkedin.com/in/manreet-kaur-9b7857315"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-card border border-border rounded-lg p-6 hover:border-accent/50 transition-colors text-center group"
        >
          <Linkedin className="w-8 h-8 text-accent mx-auto mb-4 group-hover:scale-110 transition-transform" />
          <h4 className="font-semibold mb-2">LinkedIn</h4>
          <p className="text-foreground/60 text-sm">Connect with me on LinkedIn</p>
        </a>

        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-card border border-border rounded-lg p-6 hover:border-accent/50 transition-colors text-center group"
        >
          <Github className="w-8 h-8 text-accent mx-auto mb-4 group-hover:scale-110 transition-transform" />
          <h4 className="font-semibold mb-2">GitHub</h4>
          <p className="text-foreground/60 text-sm">Check out my repositories</p>
        </a>
      </div>

      <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-8 text-center">
        <p className="text-foreground/80 mb-4">
          I'm open to internships and opportunities. Let's build something amazing together!
        </p>
        <a
          href="mailto:manreetkaur587@gmail.com"
          className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors font-semibold"
        >
          Send Me an Email
        </a>
      </div>
    </section>
  )
}
