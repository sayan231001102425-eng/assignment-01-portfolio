
function Projects() {
  const projects = [
    {
      number: "01",
      title: "Face Recognition System",
      description:
        "A face recognition application developed using Python, Flask and OpenCV.",
      tech: ["Python", "Flask", "OpenCV"],
      link:
        "https://github.com/sayanwork24-rgb/Face-Recognition-System"
    },
    {
      number: "02",
      title: "Wonderlust",
      description:
        "A travel and accommodation listing web application with listing management and map integration.",
      tech: ["Node.js", "Express.js", "MongoDB", "EJS"],
      link: null
    }
  ];

  return (
    <section className="section" id="projects">
      <p className="eyebrow">MY RECENT WORK</p>
      <h2 className="section-title">
        Featured <span>Projects</span>
      </h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.number}>
            <span className="project-number">
              {project.number}
            </span>

            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="tech-stack">
              {project.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View Source Code ↗
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
