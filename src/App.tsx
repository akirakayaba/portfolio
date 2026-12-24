import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Contact } from './components/Contact'
import { Nav, pages } from './components/Nav'
import { About } from './pages/About'
import { Projects } from './pages/Projects'
import { Timeline } from './pages/Timeline'

// Hash routes (#/timeline) work on any static host with no server rules.
const current = () => {
  const path = window.location.hash.slice(1)
  return pages.some((p) => p.path === path) ? path : '/'
}

export function App() {
  const [route, setRoute] = useState(current)
  useEffect(() => {
    const onChange = () => setRoute(current())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const Page = route === '/timeline' ? Timeline : route === '/projects' ? Projects : About

  return (
    <MotionConfig reducedMotion="user">
      <Nav route={route} />
      <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
        <motion.main key={route} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          <Page />
        </motion.main>
      </AnimatePresence>
      <Contact />
    </MotionConfig>
  )
}
