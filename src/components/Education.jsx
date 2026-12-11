
function Education() {
  const education = [
    {
      degree: "Bachelor of Computer Applications",
      institution: "Techno India University",
      year: "2024 – 2027",
      score: "Currently Pursuing"
    },
 
    {
      degree: "Higher Secondary",
      institution: "West Bengal Board",
      year: "2019",
      score: "77.2%"
    },
    {
      degree: "Secondary Education",
      institution: "West Bengal Board",
      year: "2017",
      score: "68%"
    }
  ];

  return (
    <section className="section" id="education">
      <p className="eyebrow">MY BACKGROUND</p>
      <h2 className="section-title">
        My <span>Education</span>
      </h2>

      <div className="education-grid">
        {education.map((item, index) => (
          <div className="education-card" key={index}>
            <span className="education-year">
              {item.year}
            </span>
            <h3>{item.degree}</h3>
            <p>{item.institution}</p>
            <strong>{item.score}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
