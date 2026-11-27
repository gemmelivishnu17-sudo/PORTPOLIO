import ProjectCard from '../components/ProjectCard.jsx'
import { projects, projectsContent } from '../data/profile.js'

export default function Projects() {
  return (
    <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="content-container">
        <div className="section-intro projects-intro">
          <p className="section-eyebrow">{projectsContent.eyebrow}</p>
          <h2 className="section-title" id="projects-title">{projectsContent.title}</h2>
        </div>
        <div className="projects-grid">
          {projects.map((entry) => <ProjectCard key={entry.title} project={entry} />)}
        </div>
      </div>
    </section>
  )
}
