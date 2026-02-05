export default function Projects() {
  const projects = [
    {
      title: "Smart Mirror – AI-Driven Health Estimation System",
      description:
        "An intelligent mirror system designed to estimate health-related indicators using computer vision and audio signal analysis. Built as a full-stack system optimized for real-time deep learning inference.",
      tech: ["Next.js", "Python", "MediaPipe", "DeepFace"],
      github: "https://github.com/moussaballatogolaai-prog/ai-smart-mirror.git",
    },
    {
      title: "Online Exam Monitoring – Intelligent Proctoring System",
      description:
        "End-to-end online exam monitoring platform with multi-factor authentication using password and facial recognition. Designed with a scalable architecture, ready for future LLM and RAG integration.",
      tech: ["FastAPI", "Next.js", "RetinaFace", "ArcFace"],
      github:
        "https://github.com/moussaballatogolaai-prog/online-exam-monitoring.git",
    },
    {
      title: "IVR – AI-Powered Interactive Voice Response System",
      description:
        "Conversational IVR system with real-time speech-to-text, intent detection, and dialogue management. Includes a mobile frontend connected to a Python backend.",
      tech: ["Python", "Whisper", "CamemBERT", "Rasa", "React Native"],
      github: "https://github.com/moussaballatogolaai-prog/ai-voice-ivr.git",
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-background"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="mb-12 md:mb-16 text-center">Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-surface rounded-xl p-6 md:p-8 border border-border hover:shadow-xl hover:border-accent transition-all duration-300 hover:-translate-y-1 group"
            >
              <h3 className="mb-4 text-primary group-hover:text-accent transition-colors leading-tight">
                {project.title}
              </h3>

              <p className="mb-6 leading-relaxed text-sm md:text-base">
                {project.description}
              </p>

              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1.5 bg-accent/10 text-accent text-xs md:text-sm rounded-lg font-medium border border-accent/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={project.github}
                className="inline-flex items-center text-accent hover:text-accent/80 font-semibold transition-colors text-sm md:text-base"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                View on GitHub
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
