const skills = [
  { name: 'React', level: 90 },
  { name: 'JavaScript', level: 85 },
  { name: 'TypeScript', level: 80 },
  { name: 'Node.js', level: 75 },
  { name: 'CSS/Sass', level: 85 },
  { name: 'Python', level: 70 },
]

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-grid">
          <div className="about-text">
            <p>
              Hello! I'm a passionate developer who loves turning ideas into reality
              through clean, efficient code. I enjoy building things for the web,
              from simple landing pages to full-stack applications.
            </p>
            <p>
              I'm constantly learning and exploring new technologies to stay at the
              forefront of web development. When I'm not coding, you'll find me
              exploring new tech, contributing to open source, or sharing knowledge
              with the community.
            </p>
            <div className="about-stats">
              <div className="stat">
                <span className="stat-number">3+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat">
                <span className="stat-number">20+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat">
                <span className="stat-number">10+</span>
                <span className="stat-label">Happy Clients</span>
              </div>
            </div>
          </div>
          <div className="about-skills">
            <h3>Skills & Technologies</h3>
            <div className="skills-list">
              {skills.map(skill => (
                <div className="skill" key={skill.name}>
                  <div className="skill-header">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div className="skill-fill" style={{ width: `${skill.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
