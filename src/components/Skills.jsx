
function Skills() {
  const skills = [
    "HTML", "CSS", "JavaScript", "React",
    "Node.js", "Express.js", "MongoDB",
    "MySQL", "Python", "Flask",
    "Git", "GitHub"
  ];

  return (
    <section className="section" id="skills">
      <p className="eyebrow">WHAT I WORK WITH</p>
      <h2 className="section-title">
        Technical <span>Skills</span>
      </h2>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill}>
            <span>✦</span> {skill}
          </div>
        ))}
      </div>

      <div className="languages">
        <h3>Languages</h3>
        <p>Bengali · Hindi · English</p>
      </div>
    </section>
  );
}

export default Skills;
