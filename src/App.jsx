export default function App() {
  const skills = {
    Programming: ["Python", "JavaScript", "SQL", "C++"],
    "AI / ML": ["Machine Learning", "NLP", "RAG", "Scikit-Learn"],
    "Data Engineering": ["ETL", "Data Pipelines", "Docker", "FastAPI"],
    Databases: ["MongoDB", "MySQL", "ChromaDB", "Vector DBs"],
    Frameworks: ["React", "Tailwind CSS", "Streamlit", "Plotly"],
  };

  const projects = [
    {
      title: "Multi-Document Research Assistant",
      stack: ["Python", "FastAPI", "Streamlit", "ChromaDB", "Transformers"],
      description:
        "AI-powered research assistant using Retrieval-Augmented Generation to query multiple research papers.",
    },
    {
      title: "YouTube Trending Data Pipeline",
      stack: ["Python", "MongoDB", "YouTube API", "Plotly"],
      description:
        "End-to-end ETL pipeline for extracting and analyzing trending YouTube data.",
    },
    {
      title: "Sentiment Analysis System",
      stack: ["Python", "NLP", "Scikit-Learn", "TF-IDF"],
      description:
        "NLP pipeline for customer review sentiment classification using Linear SVM.",
    },
  ];

  return (
    <div className="bg-slate-950 text-slate-300 min-h-screen overflow-x-hidden scroll-smooth">
      {/* Background Effects */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(56,189,248,0.15),transparent_25%),radial-gradient(circle_at_bottom_left,_rgba(139,92,246,0.15),transparent_25%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-5 left-1/2 z-50 w-[92%] max-w-6xl -translate-x-1/2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl shadow-lg">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="text-xl font-bold tracking-wide text-white">
            Mangesh Bhure
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {[
              "Home",
              "About",
              "Skills",
              "Projects",
              "Experience",
              "Contact",
            ].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="transition duration-300 hover:text-sky-400"
              >
                {item}
              </a>
            ))}
          </div>

          <button className="md:hidden text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5m-16.5 5.25h16.5m-16.5 5.25h16.5"
              />
            </svg>
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="relative flex min-h-screen items-center px-6 pt-28"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-16 lg:grid-cols-2 items-center">
          {/* Left */}
          <div className="space-y-8">
            <div className="inline-flex items-center rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-2 text-sm text-sky-300 backdrop-blur-md">
              AI • Machine Learning • Data Engineering
            </div>

            <div className="space-y-5">
              <h1 className="text-5xl md:text-7xl font-black leading-tight text-white tracking-tight">
                Mangesh
                <span className="block bg-gradient-to-r from-sky-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
                  Bhure
                </span>
              </h1>

              <h2 className="text-xl md:text-2xl font-medium text-slate-300 leading-relaxed">
                AI Engineer | Data Scientist | Data Engineer
              </h2>

              <p className="max-w-2xl text-lg leading-relaxed text-slate-400">
                Building intelligent systems using Machine Learning,
                NLP, RAG, and scalable Data Pipelines.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button className="rounded-xl bg-sky-400 px-7 py-4 font-semibold text-slate-950 transition duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(56,189,248,0.35)]">
                View Projects
              </button>

              <a
                href="/resume.pdf"
                download
                className="rounded-xl border border-white/10 bg-white/5 px-7 py-4 font-semibold backdrop-blur-md transition duration-300 hover:border-sky-400/40 hover:bg-sky-400/10 inline-block"
              >
                Download Resume
              </a>
            </div>
          </div>

          {/* Right */}
          <div className="relative flex items-center justify-center">
            <div className="relative h-[450px] w-[450px] rounded-full border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-400/10 via-cyan-400/5 to-violet-500/10 blur-3xl" />

              {/* Animated Nodes */}
              {[...Array(15)].map((_, index) => (
                <div
                  key={index}
                  className="absolute h-3 w-3 rounded-full bg-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.9)] animate-pulse"
                  style={{
                    top: `${Math.random() * 90}%`,
                    left: `${Math.random() * 90}%`,
                    animationDuration: `${2 + Math.random() * 3}s`,
                  }}
                />
              ))}

              {/* Center Core */}
              <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-400/30 bg-sky-400/10 backdrop-blur-xl shadow-[0_0_80px_rgba(56,189,248,0.25)]" />
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="mb-3 text-sky-400">About Me</p>
            <h2 className="text-4xl font-bold text-white">
              Passionate About Building Intelligent Systems
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl lg:col-span-2">
              <p className="text-lg leading-relaxed text-slate-400">
                I am a Computer Engineering student focused on AI,
                Data Science, and Data Engineering. I enjoy building
                intelligent applications using Machine Learning,
                NLP, Retrieval-Augmented Generation, scalable APIs,
                and modern data architectures.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
                {[
                  "Machine Learning",
                  "NLP",
                  "RAG Systems",
                  "Data Pipelines",
                  "FastAPI",
                  "Vector Databases",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 text-center text-sm font-medium transition hover:border-sky-400/30 hover:bg-sky-400/10"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
              <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-white/10 bg-slate-900/50">
                <div className="text-center">
                  <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-gradient-to-r from-sky-400 to-violet-400 p-[2px]">
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-950 text-3xl font-bold text-white">
                      MB
                    </div>
                  </div>
                  <p className="text-slate-400">Profile Image Placeholder</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="mb-3 text-sky-400">Skills</p>
            <h2 className="text-4xl font-bold text-white">
              Technical Expertise
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {Object.entries(skills).map(([category, items]) => (
              <div
                key={category}
                className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition duration-500 hover:border-sky-400/30 hover:shadow-[0_0_40px_rgba(56,189,248,0.12)]"
              >
                <h3 className="mb-6 text-xl font-semibold text-white">
                  {category}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-slate-900/60 px-4 py-2 text-sm transition group-hover:border-sky-400/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="mb-3 text-sky-400">Projects</p>
            <h2 className="text-4xl font-bold text-white">
              Featured Work
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.title}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-sky-400/30 hover:shadow-[0_0_50px_rgba(56,189,248,0.15)]"
              >
                <div className="h-52 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 flex items-center justify-center border-b border-white/10">
                  <div className="text-slate-500 text-sm tracking-[0.3em] uppercase">
                    Project Preview
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="mb-4 text-2xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mb-6 leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  <div className="mb-6 flex flex-wrap gap-3">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-sky-400/10 bg-sky-400/10 px-3 py-1 text-xs text-sky-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <button className="rounded-xl bg-slate-800 px-5 py-3 text-sm font-medium transition hover:bg-slate-700">
                      GitHub
                    </button>

                    <button className="rounded-xl border border-white/10 px-5 py-3 text-sm font-medium transition hover:border-sky-400/30 hover:bg-sky-400/10">
                      Live Demo
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="px-6 py-28">
        <div className="mx-auto max-w-5xl">
          <div className="mb-14">
            <p className="mb-3 text-sky-400">Experience</p>
            <h2 className="text-4xl font-bold text-white">
              Internship Experience
            </h2>
          </div>

          <div className="relative border-l border-white/10 pl-10">
            <div className="absolute -left-3 top-4 h-6 w-6 rounded-full border-4 border-slate-950 bg-sky-400 shadow-[0_0_25px_rgba(56,189,248,0.8)]" />

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    Sofcon India Pvt. Ltd.
                  </h3>
                  <p className="mt-2 text-slate-400">
                    Data Science Intern
                  </p>
                </div>

                <div className="rounded-full border border-white/10 bg-slate-900/50 px-5 py-2 text-sm text-slate-300">
                  Dec 2024 – Feb 2025
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                {[
                  "Data Cleaning",
                  "Data Analysis",
                  "MySQL",
                  "Visualization",
                  "Reporting",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-slate-900/60 px-4 py-2 text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="px-6 py-28">
        <div className="mx-auto max-w-5xl">
          <div className="mb-14">
            <p className="mb-3 text-sky-400">Education</p>
            <h2 className="text-4xl font-bold text-white">
              Academic Background
            </h2>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl">
            <h3 className="text-2xl font-bold text-white">
              B.E. in Computer Engineering
            </h3>

            <p className="mt-4 text-lg text-slate-400">
              Modern Education Society’s College of Engineering, Pune
            </p>

            <div className="mt-6 inline-flex rounded-full border border-sky-400/20 bg-sky-400/10 px-5 py-2 text-sm text-sky-300">
              Expected Graduation: June 2026
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-3 text-sky-400">Contact</p>
            <h2 className="text-4xl font-bold text-white">
              Let’s Build Something Intelligent
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
              <div className="space-y-6">
                <div>
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="mt-2 text-lg text-white">
                    mangesh001bhure@gmail.com
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">GitHub</p>
                  <p className="mt-2 text-lg text-white">
                    github.com/Mangesh0309
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">LinkedIn</p>
                  <p className="mt-2 text-lg text-white">
                    www.linkedin.com/in/mangesh-bhure-174134259
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
              <form className="space-y-5">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-5 py-4 outline-none transition focus:border-sky-400/40"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-5 py-4 outline-none transition focus:border-sky-400/40"
                />

                <textarea
                  rows="5"
                  placeholder="Your Message"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-5 py-4 outline-none transition focus:border-sky-400/40"
                />

                <button className="w-full rounded-2xl bg-sky-400 px-6 py-4 font-semibold text-slate-950 transition duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(56,189,248,0.25)]">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
          <p className="text-sm text-slate-500">
            Designed & Developed by Mangesh Bhure
          </p>

          <div className="flex items-center gap-5 text-sm text-slate-400">
            <a href="#" className="transition hover:text-sky-400">
              GitHub
            </a>
            <a href="#" className="transition hover:text-sky-400">
              LinkedIn
            </a>
            <a href="#" className="transition hover:text-sky-400">
              Twitter
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

