import { useEffect, useState } from 'react'

const STORAGE_KEY = 'vardhan-portfolio-theme'

function readSavedTheme() {
  try {
    const savedTheme = window.localStorage.getItem(STORAGE_KEY)
    return savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : null
  } catch {
    return null
  }
}

function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function useTheme() {
  const [savedTheme, setSavedTheme] = useState(readSavedTheme)
  const [theme, setTheme] = useState(() => savedTheme ?? getSystemTheme())

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0b1020' : '#f8fafc')
  }, [theme])

  useEffect(() => {
    if (savedTheme) return undefined

    const preference = window.matchMedia('(prefers-color-scheme: dark)')
    const syncWithSystem = (event) => setTheme(event.matches ? 'dark' : 'light')
    preference.addEventListener('change', syncWithSystem)
    return () => preference.removeEventListener('change', syncWithSystem)
  }, [savedTheme])

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    setSavedTheme(nextTheme)
    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme)
    } catch {
      // Theme changes remain available for this page when storage is disabled.
    }
  }

  return { theme, toggleTheme }
}
