import { useReducedMotion } from 'framer-motion'
import * as m from 'framer-motion/m'
import { FiArrowDownRight, FiArrowUpRight } from 'react-icons/fi'
import { fellowshipLine, headline, heroActions, heroGreeting, interfaceText, name, photoLocal, resume } from '../data/profile.js'
import SocialLinks from '../components/SocialLinks.jsx'

function isPlaceholder(value) {
  return typeof value !== 'string' || /^\[.*\]$/.test(value.trim())
}

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <m.section
      className="hero-section page-container"
      id="home"
      aria-labelledby="hero-title"
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.4, ease: 'easeOut' }}
    >
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> {fellowshipLine}</p>
        <h1 id="hero-title">{heroGreeting} <span>{name}</span></h1>
        <p className="hero-role">{headline}<span className="role-period">.</span></p>

        <div className="hero-actions">
          {heroActions.map(({ label, href, style }) => (
            <a className={`button button-${style}`} href={href} key={label}>
              {label}
              {style === 'primary'
                ? <FiArrowDownRight aria-hidden="true" />
                : <FiArrowUpRight aria-hidden="true" />}
            </a>
          ))}
        </div>

        <SocialLinks />
      </div>

      <div className="hero-visual">
        <div className="portrait-frame">
          <img src={photoLocal} alt={name} width="400" height="400" fetchPriority="high" decoding="async" />
        </div>
        {!isPlaceholder(resume) && (
          <a className="resume-float" href={resume} target="_blank" rel="noopener noreferrer">
            {interfaceText.resume} <FiArrowUpRight aria-hidden="true" />
          </a>
        )}
      </div>
    </m.section>
  )
}
