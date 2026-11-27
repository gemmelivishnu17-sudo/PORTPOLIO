import { FiAward, FiBookOpen, FiCode } from 'react-icons/fi'
import { aboutContent } from '../data/profile.js'

const factIcons = {
  degree: FiBookOpen,
  fellowship: FiAward,
  achievement: FiAward,
  javascript: FiCode,
}

export default function About() {
  return (
    <section className="content-section about-section" id="about" aria-labelledby="about-title">
      <div className="content-container">
        <div className="about-layout">
          <div className="section-intro about-intro">
            <p className="section-eyebrow">{aboutContent.eyebrow}</p>
            <h2 className="section-title" id="about-title">{aboutContent.title}</h2>
            <p className="about-bio">{aboutContent.bio}</p>
          </div>

          <div className="facts-panel" role="group" aria-labelledby="facts-title">
            <h3 className="facts-heading" id="facts-title">{aboutContent.factsTitle}</h3>
            <div className="facts-grid">
              {aboutContent.facts.map(({ label, value, detail, icon }) => {
                const Icon = factIcons[icon]
                return (
                  <article className="fact-card" key={label}>
                    <span className="fact-icon"><Icon aria-hidden="true" /></span>
                    <p className="fact-label">{label}</p>
                    <p className="fact-value">{value}</p>
                    {detail && <p className="fact-detail">{detail}</p>}
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
