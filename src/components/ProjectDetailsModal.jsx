import { useEffect, useRef, useState } from 'react'
import { FiX } from 'react-icons/fi'
import { projectsContent } from '../data/profile.js'

export default function ProjectDetailsModal({ project, openerRef, onClose }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const tabRefs = useRef({})
  const [activeRole, setActiveRole] = useState(project.roleTabs[0].id)
  const idPrefix = project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  const activeRoleInfo = project.roleTabs.find(({ id }) => id === activeRole)

  useEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    closeButtonRef.current?.focus()

    return () => {
      if (dialog?.open) dialog.close()
      openerRef.current?.focus()
    }
  }, [openerRef])

  function handleTabKeyDown(event, index) {
    let nextIndex = index
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % project.roleTabs.length
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + project.roleTabs.length) % project.roleTabs.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = project.roleTabs.length - 1
    else return

    event.preventDefault()
    const nextRole = project.roleTabs[nextIndex]
    setActiveRole(nextRole.id)
    tabRefs.current[nextRole.id]?.focus()
  }

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby={`${idPrefix}-dialog-title`}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onMouseDown={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
    >
      <div className="project-dialog-header">
        <div>
          <p className="section-eyebrow">{project.type}</p>
          <h2 id={`${idPrefix}-dialog-title`}>{project.title}</h2>
        </div>
        <button
          ref={closeButtonRef}
          className="icon-button dialog-close"
          type="button"
          aria-label={projectsContent.closeDetails}
          onClick={onClose}
        >
          <FiX aria-hidden="true" />
        </button>
      </div>

      <div className="project-dialog-content">
        <section className="dialog-feature-section" aria-labelledby={`${idPrefix}-features-title`}>
          <h3 id={`${idPrefix}-features-title`}>{projectsContent.featuresTitle}</h3>
          <ul className="feature-list">
            {project.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        </section>

        <section className="dialog-roles-section" aria-labelledby={`${idPrefix}-roles-title`}>
          <h3 id={`${idPrefix}-roles-title`}>{projectsContent.rolesTitle}</h3>
          <div className="role-tabs" role="tablist" aria-label={projectsContent.rolesTitle}>
            {project.roleTabs.map(({ id, label }, index) => (
              <button
                ref={(element) => { tabRefs.current[id] = element }}
                id={`${idPrefix}-tab-${id}`}
                key={id}
                className={`role-tab${activeRole === id ? ' is-active' : ''}`}
                type="button"
                role="tab"
                aria-selected={activeRole === id}
                aria-controls={`${idPrefix}-panel`}
                tabIndex={activeRole === id ? 0 : -1}
                onClick={() => setActiveRole(id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                {label}
              </button>
            ))}
          </div>
          <div
            className="role-panel"
            id={`${idPrefix}-panel`}
            role="tabpanel"
            aria-labelledby={`${idPrefix}-tab-${activeRole}`}
            tabIndex="0"
          >
            <h4>{activeRoleInfo.label}</h4>
            <p>{project.roles[activeRole]}</p>
          </div>
        </section>
      </div>
    </dialog>
  )
}
