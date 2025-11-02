export default function About() {
  return (
    <section id="education" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <div>
          <h2 className="text-sm uppercase tracking-widest text-accent font-semibold mb-4"></h2>
          <h3 className="text-3xl md:text-4xl font-bold text-balance">Who I Am</h3>
        </div>
        <div className="md:col-span-2">
          <p className="text-foreground/80 leading-relaxed mb-4">
            I am a Computer Applications student at Lovely Professional University (LPU) in Punjab, India, with a keen
            interest in exploring cutting-edge technologies. During my BCA, I learned MERN stack development and built
            full-stack projects that strengthened my practical skills.
          </p>
          <p className="text-foreground/80 leading-relaxed">
            I'm now deepening my knowledge in AI & ML, studying Python, Pandas, NumPy, Matplotlib, and Scikit-learn. My
            goal is to combine full-stack web development with AI-driven solutions to create innovative and impactful
            applications that make a real difference.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-card border border-border rounded-xl p-6">
          <h4 className="font-semibold text-lg mb-2">Education</h4>
          <div className="space-y-4">
            <div>
              <p className="text-accent font-semibold">Bachelor of Computer Applications (BCA)</p>
              <p className="text-foreground/60 text-sm">Lovely Professional University, August 2022 - May 2025</p>
            </div>
            <div>
              <p className="text-accent font-semibold">Master of Computer Applications (MCA) - AI & ML</p>
              <p className="text-foreground/60 text-sm">Lovely Professional University, August 2025</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <h4 className="font-semibold text-lg mb-2">Interests</h4>
          <ul className="space-y-2 text-foreground/80">
            <li className="flex gap-2">
              <span className="text-accent">→</span>
              <span>Full-stack web application development</span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent">→</span>
              <span>Artificial Intelligence & Machine Learning</span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent">→</span>
              <span>Open source contributions</span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent">→</span>
              <span>Continuous learning and innovation</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
