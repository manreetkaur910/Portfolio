export default function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "JavaScript", proficiency: 85 },
        { name: "Python", proficiency: 80 },
        { name: "C", proficiency: 70 },
      ],
    },
    {
      title: "Frameworks & Libraries",
      skills: [
        { name: "React", proficiency: 85 },
        { name: "Node.js", proficiency: 80 },
        { name: "Express.js", proficiency: 90 },
      ],
    },
    {
      title: "Database & Tools",
      skills: [
        { name: "MongoDB", proficiency: 85 },
        { name: "SQL", proficiency: 80 },
        { name: "Git", proficiency: 90 },
        { name: "VS Code", proficiency: 95 },
      ],
    },
  ]

  return (
    <section id="skills" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
      <h2 className="text-sm uppercase tracking-widest text-accent font-semibold mb-4">Skills & Expertise</h2>
      <h3 className="text-4xl md:text-5xl font-bold mb-8 text-balance">What I Bring to the Table</h3>
      <p className="text-foreground/70 mb-12 max-w-2xl">
        A comprehensive skill set built through continuous learning and hands-on experience
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {skillCategories.map((category) => (
          <div key={category.title}>
            <h4 className="text-lg font-semibold text-accent mb-6 uppercase text-sm tracking-wide">{category.title}</h4>
            <div className="space-y-4">
              {category.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">{skill.name}</span>
                    <span className="text-xs text-muted-foreground">{skill.proficiency}%</span>
                  </div>
                  <div className="h-2 bg-card border border-border rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-accent to-primary rounded-full transition-all"
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
