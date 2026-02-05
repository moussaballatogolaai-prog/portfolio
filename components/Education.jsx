export default function Education() {
  const education = [
    {
      degree: "Engineering Degree — Computer Engineering",
      status: "in progress",
      institution: "ESMT Dakar, Senegal",
      description:
        "Government scholarship recipient, with strong academic focus on systems engineering, applied AI, and software architecture.",
    },
    {
      degree:
        "Bachelor's Degree — Electrical Engineering & Industrial Computing",
      status: "",
      institution: "CERFILTEXT, Mali",
      description:
        "Foundations in electrical systems, industrial automation, and computer engineering.",
    },
  ];

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-4xl mx-auto">
        <h2 className="mb-12 md:mb-16 text-center">Education</h2>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-surface rounded-xl p-6 md:p-10 border border-border hover:shadow-lg hover:border-accent transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                <h3 className="leading-tight">{edu.degree}</h3>
                {edu.status && (
                  <span className="inline-block self-start px-4 py-1.5 bg-accent/10 text-accent text-sm rounded-full font-semibold border border-accent/20">
                    {edu.status}
                  </span>
                )}
              </div>

              <p className="text-base md:text-lg font-semibold text-secondary mb-4">
                {edu.institution}
              </p>

              <p className="leading-relaxed text-sm md:text-base">
                {edu.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
