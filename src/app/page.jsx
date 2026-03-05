import profilePhoto from "./rahul.png.jpg";

const projects = [
  {
    title: "Jarvis Speech Assistant",
    stack: "Python",
    link: "https://github.com/rahulk79342-hub/Jarvis%20speech%20assistance.git",
    points: [
      "Built a voice-controlled assistant using speech recognition libraries.",
      "Automated tasks like opening applications and responding to commands."
    ]
  },
  {
    title: "Smart Attendance System",
    stack: "Prototype • SIH Internal Hackathon",
    link:
      "https://github.com/rahulk79342-hub/Smart%20Attendence%20repo%20github.git",
    points: [
      "Led a team to design a prototype for rural school attendance.",
      "Coordinated brainstorming, requirements, and solution planning."
    ]
  },
  {
    title: "Student Management System",
    stack: "C",
    link:
      "https://github.com/rahulk79342-hub/Student%20Management%20system.git",
    points: [
      "Built a structured program to manage student records.",
      "Implemented data entry, retrieval, and basic validation."
    ]
  }
];

const skills = [
  "C",
  "Python (Basic)",
  "HTML",
  "CSS",
  "JavaScript",
  "MySQL (Basic)",
  "Debugging",
  "Algorithms (Basic)",
  "Git",
  "GitHub",
  "VS Code"
];

const highlights = [
  {
    label: "Location",
    value: "Bengaluru, India"
  },
  {
    label: "Email",
    value: "rahulk79342@gmail.com"
  },
  {
    label: "Phone",
    value: "+91-8278898685"
  },
  {
    label: "Availability",
    value: "Entry-level software or web development"
  }
];

const education = [
  {
    title: "Master of Computer Applications (MCA)",
    org: "Career Point University, Hamirpur",
    time: "2024 – 2026"
  },
  {
    title: "Bachelor of Computer Applications (BCA)",
    org: "Career Point University, Hamirpur",
    time: "2021 – 2024"
  }
];

const training = [
  {
    title: "45-Day Industrial Training – C Programming",
    org: "Udemy",
    notes: "Strong fundamentals in C syntax, problem-solving, and debugging."
  },
  {
    title: "45-Day Industrial Training – Web Designing (Basics)",
    org: "Solitaire Infosys, Mohali",
    notes: "Hands-on HTML, CSS, and introductory JavaScript concepts."
  }
];

const leadership = [
  "Team Leader, Smart India Hackathon internal prototype",
  "Coordinated collaboration, planning, and idea validation"
];

const softSkills = [
  "Communication",
  "Problem Solving",
  "Team Collaboration",
  "Time Management",
  "Adaptability",
  "Active Listening"
];

const profileImageUrl = profilePhoto.src;

export default function Home() {
  return (
    <main className="page">
      <header className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <nav className="nav">
          <div className="nav-links">
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
        <div className="hero-content">
          <div className="hero-copy">
            <div className="profile-preview">
              <img
                className="profile-photo"
                src={profileImageUrl}
                alt="Temporary profile placeholder"
              />
            </div>
            <p className="eyebrow">MCA Student • Software & Web Development</p>
            <h1>
              Rahul Kumar
              <span className="accent"> builds reliable software</span>
              with clarity, curiosity, and steady execution.
            </h1>
            <p className="lead">
              Enthusiastic and detail-oriented engineer with a foundation in C,
              debugging, and problem solving. Focused on shipping real-world
              projects using Python and modern web technologies while learning
              from strong engineering teams.
            </p>
            <div className="hero-actions">
              <a className="btn primary" href="#contact">
                Let us work together
              </a>
              <a
                className="btn ghost"
                href="https://www.linkedin.com/in/rahul-kumar-33a481302"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="btn ghost"
                href="https://github.com/rahulk79342-hub"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="hero-card">
            <div className="card-header">
              <span className="pill">Profile Snapshot</span>
              <span className="pill ghost">Open to Roles</span>
            </div>
            <div className="card-body">
              {highlights.map((item) => (
                <div className="meta-row" key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
            <div className="card-footer">
              <p>
                Actively building projects in C, Python, HTML, CSS, and
                JavaScript.
              </p>
            </div>
          </div>
        </div>
      </header>

      <section id="projects" className="section">
        <div className="section-head">
          <p className="eyebrow">Projects</p>
          <h2>Selected builds with real-world impact</h2>
        </div>
        <div className="grid three">
          {projects.map((project) => (
            <article className="project" key={project.title}>
              <div className="project-top">
                <h3>{project.title}</h3>
                <span>{project.stack}</span>
              </div>
              <ul className="clean-list">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <a
                className="link"
                href={project.link}
                target="_blank"
                rel="noreferrer"
              >
                View project on GitHub
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="section alt">
        <div className="section-head">
          <p className="eyebrow">Skills</p>
          <h2>Technical capabilities and core strengths</h2>
        </div>
        <div className="grid two">
          <div className="panel">
            <h3>Technical Skills</h3>
            <div className="tag-grid">
              {skills.map((skill) => (
                <span className="tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="panel">
            <h3>Soft Skills</h3>
            <ul className="clean-list">
              {softSkills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
            <h3 className="spacer-top">Leadership</h3>
            <ul className="clean-list">
              {leadership.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="education" className="section">
        <div className="section-head">
          <p className="eyebrow">Education & Training</p>
          <h2>Academic foundation with targeted learning</h2>
        </div>
        <div className="grid two">
          <div className="panel">
            <h3>Education</h3>
            <ul className="clean-list">
              {education.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.org}</span>
                  <span className="muted">{item.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="panel">
            <h3>Training</h3>
            <ul className="clean-list">
              {training.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.org}</span>
                  <span className="muted">{item.notes}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact">
        <div className="section-head">
          <p className="eyebrow">Contact</p>
          <h2>Let us build something thoughtful together</h2>
        </div>
        <div className="contact-card">
          <div>
            <p className="lead">
              Interested in entry-level software or frontend roles. Available
              for internships, junior positions, and collaborative projects.
            </p>
            <div className="contact-actions">
              <a className="btn primary" href="mailto:rahulk79342@gmail.com">
                Email Rahul
              </a>
              <a className="btn ghost" href="tel:+918278898685">
                Call +91-8278898685
              </a>
            </div>
          </div>
          <div className="contact-links">
            <a
              className="link"
              href="https://www.linkedin.com/in/rahul-kumar-33a481302"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="link"
              href="https://github.com/rahulk79342-hub"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <span className="muted">Bengaluru, India</span>
          </div>
        </div>
      </section>

      <footer className="footer">
        <span>Rahul Kumar • Portfolio</span>
        <span>Built with Next.js</span>
      </footer>
    </main>
  );
}
