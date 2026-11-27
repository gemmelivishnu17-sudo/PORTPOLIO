import { useEffect, useRef, useState } from 'react'
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi'
import { interfaceText, name, navigation } from '../data/profile.js'

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const menuButtonRef = useRef(null)

  useEffect(() => {
    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)
    const observer = new IntersectionObserver((entries) => {
      const visibleSections = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
      if (visibleSections[0]) setActiveSection(visibleSections[0].target.id)
    }, { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.1, 0.4, 0.7] })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  function handleKeyDown(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header" onKeyDown={handleKeyDown}>
      <div className="nav-shell">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">V</span>
          <span>{name}</span>
        </a>

        <button
          ref={menuButtonRef}
          className="icon-button menu-toggle"
          type="button"
          aria-label={menuOpen ? interfaceText.closeMenu : interfaceText.openMenu}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>

        <nav
          className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label={interfaceText.primaryNavigation}
        >
          {navigation.map(({ id, label, href }) => (
            <a
              key={id}
              href={href}
              className={`nav-link${activeSection === id ? ' is-active' : ''}`}
              aria-current={activeSection === id ? 'location' : undefined}
              onClick={() => {
                setActiveSection(id)
                closeMenu()
              }}
            >
              {label}
            </a>
          ))}
        </nav>

        <button
          className="icon-button theme-toggle"
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? interfaceText.lightTheme : interfaceText.darkTheme} theme`}
          title={`Switch to ${theme === 'dark' ? interfaceText.lightTheme : interfaceText.darkTheme} theme`}
        >
          {theme === 'dark' ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}
