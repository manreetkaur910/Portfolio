"use client"

export default function Hero() {
  return (
    <section id="home" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
      <h2 className="text-lg text-accent font-semibold mb-6">Welcome to my portfolio</h2>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-balance">
            MERN Stack Developer <span className="text-gradient">& AI/ML Enthusiast</span>
          </h1>
          <p className="text-xl text-foreground/70 mb-8 text-balance leading-relaxed">
            Passionate about creating innovative web solutions with expertise in React, Node.js, and modern web
            technologies. Currently exploring AI & ML to integrate intelligent solutions into web development.
          </p>

          <div className="flex gap-4 mb-8">
            <a
              href="#contact"
              className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors font-semibold"
            >
              Get In Touch
            </a>
            <a
              href="#projects"
              className="border border-accent text-accent px-8 py-3 rounded-lg hover:bg-accent/10 transition-colors font-semibold"
            >
              View My Work
            </a>
          </div>
          <div className="flex gap-6 items-center">
            <span className="text-sm text-foreground/60 font-medium">Connect with me:</span>
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-card hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-center text-xl"
                aria-label="GitHub"
              >
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-card hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-center text-xl"
                aria-label="LinkedIn"
              >
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.732-2.004 1.438-.103.25-.129.599-.129.948v5.419h-3.554s.05-8.736 0-9.642h3.554v1.364c.429-.686 1.685-1.663 4.101-1.663 2.991 0 5.237 1.948 5.237 6.134v4.807zM5.337 8.855c-1.144 0-1.915-.762-1.915-1.715 0-.955.77-1.715 1.957-1.715 1.188 0 1.915.76 1.933 1.715 0 .953-.745 1.715-1.975 1.715zm1.946 11.597H3.392V9.81h3.891v10.642zM22.224 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.224 0z" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-card hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-center text-xl"
                aria-label="Twitter"
              >
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.45 9 0 9 0" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="relative w-full h-96 flex items-center justify-center">
            {/* Animated background circles */}
            <div className="absolute w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
            <div
              className="absolute w-48 h-48 bg-primary/10 rounded-full blur-2xl animate-pulse"
              style={{ animationDelay: "1s" }}
            ></div>

            {/* Central tech stack display */}
            <div className="relative z-10 text-center">
              <div className="inline-flex items-center justify-center gap-8 mb-8">
                <div className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-300">
                  <div className="w-16 h-16 bg-card border border-accent/30 rounded-lg flex items-center justify-center text-2xl font-bold text-accent">
                    M
                  </div>
                  <span className="text-xs font-semibold">MongoDB</span>
                </div>
                <div className="text-accent/30 text-3xl">→</div>
                <div className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-300">
                  <div className="w-16 h-16 bg-card border border-accent/30 rounded-lg flex items-center justify-center text-2xl font-bold text-accent">
                    E
                  </div>
                  <span className="text-xs font-semibold">Express</span>
                </div>
                <div className="text-accent/30 text-3xl">→</div>
                <div className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-300">
                  <div className="w-16 h-16 bg-card border border-accent/30 rounded-lg flex items-center justify-center text-2xl font-bold text-accent">
                    R
                  </div>
                  <span className="text-xs font-semibold">React</span>
                </div>
                <div className="text-accent/30 text-3xl">→</div>
                <div className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-300">
                  <div className="w-16 h-16 bg-card border border-accent/30 rounded-lg flex items-center justify-center text-2xl font-bold text-accent">
                    N
                  </div>
                  <span className="text-xs font-semibold">Node.js</span>
                </div>
              </div>

              <div className="text-center">
                <p className="text-accent font-semibold mb-3">Full Stack Developer</p>
                <p className="text-sm text-foreground/60">Building modern web applications with MERN</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
