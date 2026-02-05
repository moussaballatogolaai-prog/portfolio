import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-linear-to-br from-surface via-background to-surface"
    >
      <div className="max-w-7xl mx-auto py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo Profile - Left Side */}
          <div className="flex justify-center lg:justify-end order-1 lg:order-1">
            <div className="relative w-full max-w-md">
              <div className="absolute inset-0 bg-linear-to-br from-accent to-secondary rounded-2xl blur-3xl opacity-20"></div>
              <div className="relative aspect-3/4 w-full rounded-2xl overflow-hidden border-4 border-background shadow-2xl">
                <Image
                  src="/profile.jpg"
                  alt="Profile"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Content - Right Side */}
          <div className="order-2 lg:order-2 text-center lg:text-left">
            <div className="mb-8">
              <h1 className="mb-4">Moussa Balla TOGOLA</h1>
              <div className="w-20 h-1 bg-linear-to-r from-accent to-secondary mx-auto lg:mx-0 rounded-full"></div>
            </div>

            <div className="space-y-6 text-base sm:text-lg md:text-xl leading-relaxed">
              <p>
                I&apos;m an engineering student in{" "}
                <span className="font-semibold text-primary">
                  Data & Artificial Intelligence
                </span>
                , with a strong background in electrical engineering and
                industrial computing.
              </p>

              <p>
                I build{" "}
                <span className="font-semibold text-primary">
                  applied AI systems
                </span>
                , full-stack applications, and automation-oriented solutions at
                the intersection of software, data, and intelligent systems.
              </p>

              <p>
                My work focuses on{" "}
                <span className="font-semibold text-primary">
                  transforming theoretical AI concepts
                </span>{" "}
                into real-world, production-ready systems.
              </p>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                className="inline-block px-8 py-4 bg-accent text-white rounded-lg font-semibold hover:bg-accent/90 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-block px-8 py-4 border-2 border-border text-primary rounded-lg font-semibold hover:border-accent hover:text-accent transition-all duration-200"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
