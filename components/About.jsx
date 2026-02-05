export default function About() {
  return (
    <section
      id="about"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="mb-12 md:mb-16 text-center">About</h2>

        <div className="bg-linear-to-br from-background to-accent/5 rounded-2xl p-8 md:p-12 border border-border">
          <div className="space-y-6 text-base md:text-lg leading-relaxed">
            <p>
              Scholarship student, currently studying engineering at ESMT Dakar.
            </p>

            <p>
              Self-taught in web and software development, with strong
              foundations in systems engineering and automation.
            </p>

            <p>
              My academic path combines electrical engineering, industrial
              systems, software architecture, and applied artificial
              intelligence.
            </p>

            <p className="font-medium text-primary">
              I am preparing for a research-oriented career in AI, with the
              objective of pursuing a PhD in an international, English-speaking
              academic environment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
