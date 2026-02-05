export default function Certifications() {
  const certifications = [
    {
      title: "NVIDIA — Fundamentals of Deep Learning",
      description: "Neural networks, CNNs, model training and optimization",
      link: "https://learn.nvidia.com/certificates?id=UCyVjhmcQvy_HZDtEQgSjg",
    },
    {
      title: "AWS Academy Graduate - AWS Academy Cloud Architecting",
      description: "Compute, storage, networking, IAM, scalable system design",
      link: "https://www.credly.com/badges/eb3acb10-861b-4dae-a17b-5e4a7f32a3a9/public_url",
    },
    // {
    //   title: "AWS Skill Builder — Selected cloud engineering learning paths",
    //   description: "",
    //   link: "https://www.credly.com/badges/eb3acb10-861b-4dae-a17b-5e4a7f32a3a9/public_url",
    // },
  ];

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface">
      <div className="max-w-4xl mx-auto">
        <h2 className="mb-12 md:mb-16 text-center">
          Certifications & Technical Training
        </h2>

        <div className="space-y-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-background rounded-xl p-6 md:p-8 border border-border hover:shadow-lg hover:border-accent transition-all duration-300"
            >
              <h3 className="mb-2">{cert.title}</h3>
              {cert.description && (
                <p className="text-sm md:text-base">{cert.description}</p>
              )}
              <a
                href={cert.link}
                className="inline-flex items-center text-accent hover:text-accent/80 font-semibold transition-colors text-sm md:text-base"
              >
                View Certif
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
