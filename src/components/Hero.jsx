export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <div className="grid-overlay" />
      </div>
      <div className="hero-content">
        <p className="hero-greeting">Hi, my name is</p>
        <h1 className="hero-name">Your Name</h1>
        <h2 className="hero-title">Full Stack Developer</h2>
        <p className="hero-desc">
          I build exceptional digital experiences that live on the web.
          Specializing in creating modern, responsive, and user-friendly applications.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-outline">Get In Touch</a>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel" />
        </div>
      </div>
    </section>
  )
}
