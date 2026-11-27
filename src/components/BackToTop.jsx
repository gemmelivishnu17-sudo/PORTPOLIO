import { useEffect, useState } from 'react'
import { FiArrowUp } from 'react-icons/fi'
import { interfaceText } from '../data/profile.js'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 480)
    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  if (!visible) return null

  return (
    <a className="back-to-top" href="#home" aria-label={interfaceText.backToTop} title={interfaceText.backToTop}>
      <FiArrowUp aria-hidden="true" />
    </a>
  )
}
