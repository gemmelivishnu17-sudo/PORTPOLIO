import { lazy, Suspense, useRef, useState } from 'react'
import { FiArrowUpRight, FiFeather } from 'react-icons/fi'
import { projectsContent } from '../data/profile.js'

const ProjectDetailsModal = lazy(() => import('./ProjectDetailsModal.jsx'))

function isPlaceholder(value) {
  return typeof value !== 'string' || /^\[.*\]$/.test(value.trim())
}

function ProjectPreview({ project }) {
  if (project.screenshots?.length) {
    return (
      <div className="project-preview project-preview-images" role="group" aria-label={projectsContent.previewLabel}>
        {project.screenshots.map(({ src, alt, width = 800, height = 600 }) => (
          <img src={src} alt={alt || project.title} key={src} width={width} height={height} loading="lazy" decoding="async" />
        ))}
      </div>
    )
  }

  return (
    <div className="project-preview project-preview-fallback" role="img" aria-label={`${projectsContent.previewLabel}: ${project.title}`}>
      <span className="preview-orbit preview-orbit-one" aria-hidden="true" />
      <span className="preview-orbit preview-orbit-two" aria-hidden="true" />
      <span className="preview-leaf" aria-hidden="true"><FiFeather /></span>
      <span className="preview-title">{project.title}</span>
      <span className="preview-caption">{projectsContent.previewLabel}</span>
    </div>
  )
}

export default function ProjectCard({ project }) {
  const [detailsOpen, setDetailsOpen] = useState(false)
  const detailsButtonRef = useRef(null)

  return (
    <>
      <article className="project-card" aria-labelledby={`project-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>
        <ProjectPreview project={project} />
        <div className="project-card-content">
          <div className="project-meta">
            <span className="project-type">{project.type}</span>
            <span>{project.period}</span>
          </div>
          <h3 className="project-title" id={`project-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>
            {project.title}
          </h3>
          <p className="project-summary">{project.summary}</p>

          <ul className="project-stack" aria-label={projectsContent.stackLabel}>
            {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>

          <div className="project-actions">
            {!isPlaceholder(project.source) && (
              <a className="button button-primary" href={project.source} target="_blank" rel="noopener noreferrer">
                {projectsContent.sourceCode}<FiArrowUpRight aria-hidden="true" />
              </a>
            )}
            {!isPlaceholder(project.liveDemo) && (
              <a className="button button-secondary" href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                {projectsContent.liveDemo}<FiArrowUpRight aria-hidden="true" />
              </a>
            )}
            <button
              ref={detailsButtonRef}
              className="button button-secondary"
              type="button"
              aria-haspopup="dialog"
              aria-label={`${projectsContent.openDetails}: ${project.title}`}
              onClick={() => setDetailsOpen(true)}
            >
              {projectsContent.details}
            </button>
          </div>
        </div>
      </article>
      <Suspense fallback={null}>
        {detailsOpen && (
          <ProjectDetailsModal
            project={project}
            openerRef={detailsButtonRef}
            onClose={() => setDetailsOpen(false)}
          />
        )}
      </Suspense>
    </>
  )
}
