import { createContext, useContext, useState } from 'react'
import { t } from '../data/translations'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('bg')
  const toggle = () => setLang(l => l === 'bg' ? 'en' : 'bg')
  return (
    <LanguageContext.Provider value={{ lang, toggle, tr: t[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLang = () => useContext(LanguageContext)
