import { useEffect, useState } from 'react'

const systemDark = window.matchMedia('(prefers-color-scheme: dark)')

function savedTheme() {
  try {
    return localStorage.getItem('portfolio.theme')
  } catch {
    return null
  }
}

// Follows the device until the visitor chooses.
export default function ThemeButton() {
  const [theme, setTheme] = useState(() => savedTheme() ?? (systemDark.matches ? 'dark' : 'light'))
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem('portfolio.theme', next)
    } catch {
      // The choice still applies to this visit.
    }
  }

  return <button className="theme" type="button" onClick={toggle}>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</button>
}
