export default function Projects() {
  const projects = [
    {
      title: "SkillUp E-Learning Platform",
      status: "Ongoing",
      date: "Aug'25 - Ongoing",
      description:
        "Developed a modern, responsive e-learning platform using React, Node.js, and Bootstrap. Integrated gamification features including leaderboards, badges, and quizzes to enhance user engagement.",
      tags: ["JavaScript", "React", "Node.js", "Express", "MySQL"],
      features: ["Responsive Design", "Gamification", "Real-time Progress", "Secure Auth"],
      links: { demo: "#", code: "#" },
    },
    {
      title: "E-Commerce Platform",
      status: "Completed",
      date: "Dec'24 - Feb'25",
      description:
        "Full-stack MERN application with user authentication, product catalog, shopping cart, and payment integration. Implemented dynamic UI/UX with smooth animations and interactive elements.",
      tags: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
      features: ["Responsive Design", "Payment Integration", "Real-time Updates", "User Dashboard"],
      links: { demo: "#", code: "#" },
    },
    {
      title: "Task Management System",
      status: "Completed",
      date: "Sept'24 - Nov'24",
      description:
        "Real-time collaborative task management system with user roles, notifications, and persistent data storage. Focused on seamless user experience and performance optimization.",
      tags: ["React", "Firebase", "Tailwind CSS", "Redux"],
      features: ["Real-time Sync", "User Roles", "Notifications", "Data Persistence"],
      links: { demo: "#", code: "#" },
    },
    {
      title: "AI Movie Recommendation Engine",
      status: "Completed",
      date: "July'24 - Sept'24",
      description:
        "Machine learning model trained on movie datasets using collaborative filtering. Provides personalized content recommendations with 85% accuracy rate.",
      tags: ["Python", "Pandas", "Scikit-learn", "NumPy", "Matplotlib"],
      features: ["ML Model", "Collaborative Filtering", "Data Analysis", "Visualization"],
      links: { demo: "#", code: "#" },
    },
  ]

  return (
    <section id="projects" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
      <h2 className="text-sm uppercase tracking-widest text-accent font-semibold mb-4">Featured Work</h2>
      <h3 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Projects That Define Me</h3>
      <p className="text-foreground/70 mb-12 max-w-2xl">
        A showcase of my technical skills and creative problem-solving abilities
      </p>

      <div className="space-y-6">
        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-card border border-border rounded-lg p-6 hover:border-accent/50 transition-all hover:shadow-lg hover:shadow-accent/10"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-xl font-semibold text-foreground">{project.title}</h4>
                  <span
                    className={`text-xs px-2 py-1 rounded font-medium ${
                      project.status === "Ongoing" ? "bg-accent/20 text-accent" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                <p className="text-foreground/60 text-sm">
                  <strong className="text-accent">#{project.date}</strong>
                </p>
              </div>
            </div>

            <p className="text-foreground/80 text-sm mb-4 leading-relaxed">{project.description}</p>

            <div className="mb-4">
              <p className="text-xs uppercase tracking-wide text-foreground/60 font-semibold mb-2">Key Features:</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.features.map((feature) => (
                  <span
                    key={feature}
                    className="bg-primary/10 text-accent text-xs px-2 py-1 rounded border border-accent/30"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <p className="text-xs uppercase tracking-wide text-foreground/60 font-semibold mb-2">Technologies:</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-secondary/10 text-secondary text-xs px-2 py-1 rounded border border-secondary/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-4 pt-4 border-t border-border">
              <a
                href={project.links.demo}
                className="text-accent text-sm font-semibold hover:underline flex items-center gap-1"
              >
                Live Demo →
              </a>
              <a
                href={project.links.code}
                className="text-accent text-sm font-semibold hover:underline flex items-center gap-1"
              >
                View Code →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
