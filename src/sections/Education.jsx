import { FiAward, FiBookOpen } from 'react-icons/fi'
import Reveal from '../components/Reveal.jsx'
import { education, timelineContent } from '../data/profile.js'

export default function Education() {
  return (
    <section className="content-section education-section" id="education" aria-labelledby="education-title">
      <div className="content-container">
        <Reveal className="timeline-heading">
          <p className="section-eyebrow">{timelineContent.educationEyebrow}</p>
          <h2 className="section-title" id="education-title">{timelineContent.educationTitle}</h2>
          <span className="fellowship-badge"><FiAward aria-hidden="true" /> {timelineContent.fellowshipBadge}</span>
        </Reveal>

        <div className="education-timeline">
          <Reveal className="timeline-entry">
            <article className="timeline-card" aria-labelledby="education-degree">
              <div className="timeline-card-heading">
                <span className="timeline-icon"><FiBookOpen aria-hidden="true" /></span>
                <p className="timeline-period">{education.period}</p>
              </div>
              <h3 id="education-degree">{education.degree}</h3>
              <dl className="education-details">
                <div><dt>{timelineContent.collegeLabel}</dt><dd>{education.college}</dd></div>
                <div><dt>{timelineContent.universityLabel}</dt><dd>{education.university}</dd></div>
              </dl>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
