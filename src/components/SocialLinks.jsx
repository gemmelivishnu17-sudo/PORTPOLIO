import { FiExternalLink } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa'
import { interfaceText, socialProfiles } from '../data/profile.js'

const icons = { github: FaGithub, external: FiExternalLink }

function isPlaceholder(value) {
  return typeof value !== 'string' || /^\[.*\]$/.test(value.trim())
}

export default function SocialLinks() {
  return (
    <ul className="social-links" aria-label={interfaceText.socialProfiles}>
      {socialProfiles.filter(({ href }) => !isPlaceholder(href)).map(({ label, href, icon }) => {
        const Icon = icons[icon]
        return (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </a>
        </li>
        )
      })}
    </ul>
  )
}
