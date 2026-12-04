import { HashRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { useEffect } from 'react'
import { acts } from './data'
import { Prologue } from './pages/Prologue'
import { ActPage } from './pages/ActPage'
import { Epilogue } from './pages/Epilogue'
import { Backdrop } from './components/Memphis'

const HUES = ['pink', 'cyan', 'yellow'] as const

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const x = useSpring(scrollYProgress, { stiffness: 220, damping: 34, restDelta: 0.001 })
  return (
    <motion.div
      className="mp-progress"
      style={{ scaleX: x, background: 'var(--color-neon-pink)' }}
    />
  )
}

function ActNav() {
  const loc = useLocation()
  return (
    <nav className="mp-nav">
      <div className="mp-nav__inner">
        <motion.span whileHover={{ scale: 1.06 }}>
          <a href="#/" className={`mp-nav__brand mp-display ${loc.pathname === '/' ? 'is-on' : ''}`}>
            记忆库
          </a>
        </motion.span>
        <div className="mp-nav__acts">
          {acts.map((a, i) => (
            <motion.span key={a.slug} whileHover={{ scale: 1.07, y: -2 }} whileTap={{ scale: 0.96 }}>
              <a
                href={`#/act/${a.slug}`}
                className={`mp-nav__a ${loc.pathname === `/act/${a.slug}` ? 'is-on' : ''}`}
                style={
                  loc.pathname === `/act/${a.slug}`
                    ? { background: `var(--color-neon-${HUES[i % 3]})`, color: 'var(--color-night)', borderColor: `var(--color-neon-${HUES[i % 3]})` }
                    : undefined
                }
              >
                {a.id}
              </a>
            </motion.span>
          ))}
          <motion.span whileHover={{ scale: 1.07, y: -2 }} whileTap={{ scale: 0.96 }}>
            <a href="#/epilogue" className={`mp-nav__a ${loc.pathname === '/epilogue' ? 'is-on' : ''}`}>
              终章
            </a>
          </motion.span>
        </div>
      </div>
    </nav>
  )
}

function Shell() {
  const loc = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [loc.pathname])

  return (
    <div className="mp-root">
      <ScrollProgress />
      <ActNav />
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={loc.pathname}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <Routes location={loc}>
              <Route path="/" element={<Prologue />} />
              {acts.map((a, i) => (
                <Route key={a.slug} path={`/act/${a.slug}`} element={<ActPage act={a} accent={HUES[i % 3]} />} />
              ))}
              <Route path="/epilogue" element={<Epilogue />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <footer className="mp-foot">
        <div className="mp-wrap mp-foot__in">
          <span className="mp-mono">2026-07-22 → 2026-12-04</span>
          <span className="mp-foot__q">存下来的东西，值得被重新遇见</span>
        </div>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <HashRouter>
      <Backdrop variant={0} />
      <Shell />
    </HashRouter>
  )
}
