import { FiArrowUpRight, FiAward } from 'react-icons/fi'
import Reveal from '../components/Reveal.jsx'
import { achievement, timelineContent } from '../data/profile.js'

function isPlaceholder(value) {
  return typeof value !== 'string' || /^\[.*\]$/.test(value.trim())
}

export default function Achievements() {
  return (
    <section className="content-section achievements-section" id="achievements" aria-labelledby="achievements-title">
      <div className="content-container">
        <Reveal className="timeline-heading">
          <p className="section-eyebrow">{timelineContent.achievementsEyebrow}</p>
          <h2 className="section-title" id="achievements-title">{timelineContent.achievementsTitle}</h2>
        </Reveal>

        <Reveal>
          <article className="achievement-card" aria-labelledby="achievement-card-title">
            <div className="achievement-card-top">
              <div className="achievement-title-wrap">
                <span className="achievement-icon"><FiAward aria-hidden="true" /></span>
                <h3 id="achievement-card-title">{achievement.title}</h3>
              </div>
              <p className="achievement-result">{achievement.result}</p>
            </div>

            <dl className="achievement-meta">
              <div><dt>{timelineContent.organizerLabel}</dt><dd>{achievement.organizer}</dd></div>
              <div><dt>{timelineContent.dateLabel}</dt><dd>{achievement.period}</dd></div>
            </dl>

            <ol className="achievement-steps">
              {achievement.steps.map(({ day, title, detail }) => (
                <li key={day}>
                  <span className="achievement-step-day">{day}</span>
                  <span className="achievement-step-title">{title}</span>
                  {detail && <span className="achievement-step-detail">{detail}</span>}
                </li>
              ))}
            </ol>

            <div className="achievement-card-bottom">
              <p className="achievement-note">{achievement.note}</p>
              {!isPlaceholder(achievement.post) && (
                <a className="achievement-post-link" href={achievement.post} target="_blank" rel="noopener noreferrer">
                  {timelineContent.linkedInPost}<FiArrowUpRight aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
