export default function Skills() {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["Python", "JavaScript", "Java"],
    },
    {
      title: "Frontend",
      skills: ["React", "Next.js", "React Native"],
    },
    {
      title: "Backend & Systems",
      skills: [
        "FastAPI",
        "Laravel",
        "REST APIs",
        "Authentication",
        "Asynchronous Processing",
      ],
    },
    {
      title: "AI / ML",
      skills: [
        "Computer Vision",
        "Speech Processing",
        "Deep Learning",
        "Model Integration",
        "Whisper",
        "Rasa",
        "MediaPipe",
        "DeepFace",
        "CamemBERT",
      ],
    },
    {
      title: "Infrastructure & Tools",
      skills: ["Git", "Linux", "Docker (basic)", "Cloud architecting (AWS)"],
    },
  ];

  return (
    <section
      id="skills"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="mb-12 md:mb-16 text-center">Technical Skills</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-surface rounded-xl p-6 md:p-8 border border-border hover:shadow-lg hover:border-accent transition-all duration-300"
            >
              <h3 className="mb-4 text-secondary">{category.title}</h3>

              <p className="leading-relaxed text-sm md:text-base">
                {category.skills.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
