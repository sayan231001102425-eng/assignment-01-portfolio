
function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-content">
        <p className="eyebrow">HELLO, I'M</p>

        <h1>
          Sayan <span>Guria.</span>
        </h1>

        <h2>Aspiring Full Stack Developer</h2>

        <p className="hero-description">
          I build modern, responsive and user-friendly web
          applications using React, Node.js and modern
          web technologies.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary-btn">
            Explore Projects ↗
          </a>

          <a href="#contact" className="btn secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="hero-location">
          📍 Kolkata, West Bengal, India
        </div>
      </div>

      <div className="hero-visual">
        <div className="profile-circle">
          SG
        </div>
        <div className="floating-card">
          <span>💻</span> Developer in Progress
        </div>
      </div>
    </section>
  );
}

export default Hero;
