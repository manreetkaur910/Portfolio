export default function Certifications() {
  const certifications = [
    {
      title: "MERN Stack Course",
      issuer: "Apna College",
      date: "Aug 2024",
      description:
        "Comprehensive full-stack development course covering MongoDB, Express.js, React, and Node.js with real-world project implementations.",
      skills: ["MongoDB", "Express.js", "React", "Node.js", "JavaScript", "REST APIs", "Full-Stack Development"],
    },
  ]

  // Removed achievements section and grid layout - now shows only certifications

  return (
    <section id="certifications" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
      <h2 className="text-sm uppercase tracking-widest text-accent font-semibold mb-4">Professional Development</h2>
      <h3 className="text-4xl md:text-5xl font-bold mb-12 text-balance">Certifications</h3>

      <div>
        <h4 className="text-lg font-semibold text-accent mb-6 uppercase text-sm tracking-wide">Certifications</h4>
        <div className="space-y-6">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="bg-card border border-border rounded-lg p-5 hover:border-accent/50 transition-colors"
            >
              <div className="flex justify-between items-start mb-2">
                <h5 className="font-semibold text-foreground">{cert.title}</h5>
                <span className="text-xs text-muted-foreground">{cert.date}</span>
              </div>
              <p className="text-accent text-sm font-medium mb-2">{cert.issuer}</p>
              <p className="text-foreground/70 text-sm mb-3">{cert.description}</p>
              <div className="flex flex-wrap gap-2">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs bg-primary/10 text-accent px-2 py-1 rounded border border-accent/30"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
