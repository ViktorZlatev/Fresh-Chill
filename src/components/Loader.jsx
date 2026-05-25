import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

const ease = [0.76, 0, 0.24, 1]

const word1 = ['F','r','e','s','h']
const sep   = [' ','&',' ']
const word2 = ['C','h','i','l','l']
const all   = [...word1, ...sep, ...word2]

const BG = [
  'radial-gradient(ellipse at 22% 38%, rgba(34,197,94,0.11) 0%, transparent 52%)',
  'radial-gradient(ellipse at 78% 62%, rgba(56,189,248,0.10) 0%, transparent 52%)',
  '#F0EDE7',
].join(', ')

export default function Loader({ onDone }) {
  const [out, setOut] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => {
      setOut(true)
      setTimeout(onDone, 700)
    }, 2400)
    return () => clearTimeout(t)
  }, [onDone])

  const loaderStyle = {
    position: 'fixed',
    inset: 0,
    zIndex: 9999,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: BG,
  }

  const trackStyle = {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '1px',
    background: 'rgba(30,28,24,0.08)',
  }

  return (
    <AnimatePresence>
      {!out && (
        <motion.div
          key="loader"
          exit={{ y: '-100%', transition: { duration: 0.65, ease } }}
          style={loaderStyle}
        >
          {/* Logo chars */}
          <div style={{ overflow: 'hidden', display: 'flex', alignItems: 'baseline' }}>
            {all.map((ch, i) => {
              const isFresh = i < 5
              const isAmp   = i === 6
              const color   = isFresh ? '#16a34a' : isAmp ? '#ea6d0e' : '#0ea5c9'
              return (
                <div key={i} style={{ overflow: 'hidden' }}>
                  <motion.span
                    initial={{ y: '115%' }}
                    animate={{ y: '0%' }}
                    transition={{ delay: 0.08 + i * 0.045, duration: 0.7, ease }}
                    style={{
                      display: 'block',
                      fontSize: 'clamp(2.4rem, 5vw, 4rem)',
                      fontWeight: 300,
                      color,
                      fontFamily: 'Cormorant Garamond, Georgia, serif',
                    }}
                  >
                    {ch}
                  </motion.span>
                </div>
              )
            })}
          </div>

          {/* Progress bar */}
          <div style={trackStyle}>
            <motion.div
              style={{ height: '100%', transformOrigin: 'left', background: '#16a34a' }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 2.2, ease: 'linear' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
