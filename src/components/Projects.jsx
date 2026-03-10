const projects = [
  {
    title: 'E-Commerce Platform',
    desc: 'A full-stack online store with cart, checkout, and payment integration. Built with React and Node.js.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    image: '🛒',
    github: '#',
    live: '#',
  },
  {
    title: 'Task Management App',
    desc: 'A collaborative project management tool with real-time updates, drag-and-drop, and team features.',
    tags: ['React', 'Firebase', 'Tailwind'],
    image: '📋',
    github: '#',
    live: '#',
  },
  {
    title: 'Weather Dashboard',
    desc: 'Real-time weather application with 5-day forecasts, interactive maps, and location-based data.',
    tags: ['JavaScript', 'API', 'CSS'],
    image: '🌤️',
    github: '#',
    live: '#',
  },
  {
    title: 'Social Media API',
    desc: 'RESTful API with authentication, post management, real-time notifications, and file uploads.',
    tags: ['Node.js', 'Express', 'PostgreSQL'],
    image: '🔗',
    github: '#',
    live: '#',
  },
]

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, i) => (
            <div className="project-card" key={i}>
              <div className="project-image">{project.image}</div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="project-tags">
                  {project.tags.map(tag => (
                    <span className="tag" key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.github} className="project-link">
                    GitHub ↗
                  </a>
                  <a href={project.live} className="project-link">
                    Live Demo ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
