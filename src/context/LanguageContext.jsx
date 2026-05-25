import { createContext, useContext, useState, useEffect } from 'react'
import { t } from '../data/translations'

const Ctx = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('bg')
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false
    const saved = localStorage.getItem('fc-dark')
    if (saved !== null) return saved === 'true'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('fc-dark', String(dark))
  }, [dark])

  return (
    <Ctx.Provider value={{
      lang,
      dark,
      tr: t[lang],
      toggleLang: () => setLang(l => l === 'bg' ? 'en' : 'bg'),
      toggleDark: () => setDark(d => !d),
    }}>
      {children}
    </Ctx.Provider>
  )
}

export const useLang = () => useContext(Ctx)
