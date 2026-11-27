import { FiCode, FiLayers, FiTool, FiZap } from 'react-icons/fi'
import { skillGroups, skillsContent } from '../data/profile.js'

const groupIcons = {
  code: FiCode,
  layers: FiLayers,
  tools: FiTool,
  other: FiZap,
}

export default function Skills() {
  return (
    <section className="content-section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="content-container">
        <div className="section-intro skills-intro">
          <p className="section-eyebrow">{skillsContent.eyebrow}</p>
          <h2 className="section-title" id="skills-title">{skillsContent.title}</h2>
          <p className="section-description">{skillsContent.description}</p>
        </div>

        <div className="skills-grid">
          {skillGroups.map(({ title, icon, items }) => {
            const Icon = groupIcons[icon]
            return (
              <article className="skill-card" key={title}>
                <div className="skill-card-heading">
                  <span className="skill-icon"><Icon aria-hidden="true" /></span>
                  <h3>{title}</h3>
                </div>
                <ul className="skill-list">
                  {items.map(({ name, detail, badge }) => (
                    <li className="skill-item" key={name}>
                      <span className="skill-name">{name}</span>
                      {detail && <span className="skill-detail">{detail}</span>}
                      {badge && <span className="verified-badge">{badge}</span>}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
