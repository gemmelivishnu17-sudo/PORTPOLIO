import { interfaceText, name, navigation } from '../data/profile.js'
import SocialLinks from './SocialLinks.jsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <a className="footer-name" href="#home">{name}</a>
        <nav aria-label={interfaceText.footerNavigation} className="footer-navigation">
          {navigation.map(({ id, href, label }) => (
            <a href={href} key={id}>{label}</a>
          ))}
        </nav>
        <SocialLinks />
        <p className="copyright">© {new Date().getFullYear()} {name}</p>
      </div>
    </footer>
  )
}
