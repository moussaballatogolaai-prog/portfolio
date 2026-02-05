export default function Focus() {
  const focusAreas = [
    "Applied Artificial Intelligence & Machine Learning",
    "Intelligent Automation & Decision Systems",
    "AI-driven Human–Computer Interaction (vision, speech)",
    "Scalable Backend Systems for ML Applications",
    "Research-oriented system design",
  ];

  return (
    <section
      id="focus"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="mb-12 md:mb-16 text-center">Focus & Interests</h2>

        <div className="space-y-10">
          <div className="bg-background rounded-2xl p-6 md:p-10 border border-border">
            <h3 className="mb-8 text-secondary">Current Focus</h3>

            <ul className="space-y-4">
              {focusAreas.map((area, index) => (
                <li key={index} className="flex items-start group">
                  <span className="inline-block min-w-2 w-2 h-2 bg-accent rounded-full mt-2.5 mr-4 group-hover:scale-150 transition-transform duration-200"></span>
                  <span className="text-base md:text-lg leading-relaxed">
                    {area}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-linear-to-br from-accent/5 to-secondary/5 rounded-2xl p-6 md:p-10 border border-accent/20">
            <p className="text-base md:text-lg leading-relaxed">
              I am intentionally exploring multiple AI sub-fields before
              committing to a narrow specialization. My objective is to develop
              strong theoretical foundations combined with system-level
              engineering skills, suitable for research-driven and large-scale
              AI environments.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
