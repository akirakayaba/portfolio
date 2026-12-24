import { motion, useScroll } from 'motion/react'
import { profile } from '../data/profile'

export const pages = [
  { path: '/', label: 'About' },
  { path: '/timeline', label: 'Timeline' },
  { path: '/projects', label: 'Projects' },
]

export function Nav({ route }: { route: string }) {
  const { scrollYProgress } = useScroll()
  return (
    <nav className="sticky top-0 z-20 border-b border-line bg-ink/85 backdrop-blur" aria-label="Main">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4">
        <a href="#/" className="font-bold tracking-tight uppercase no-underline">
          <span className="hidden sm:inline">{profile.firstName} {profile.lastName}</span>
          <span className="sm:hidden">RA</span>
          <span className="text-lime">.</span>
        </a>
        <ul className="m-0 flex list-none gap-1 p-0">
          {pages.map((p) => (
            <li key={p.path} className="relative">
              <a
                href={`#${p.path}`}
                aria-current={route === p.path ? 'page' : undefined}
                className={`label relative z-10 block px-3 py-2 no-underline ${route === p.path ? 'text-ink' : 'text-mute hover:text-paper'}`}
              >
                {p.label}
              </a>
              {route === p.path && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-lime" />}
            </li>
          ))}
        </ul>
      </div>
      <motion.div className="h-px origin-left bg-lime" style={{ scaleX: scrollYProgress }} />
    </nav>
  )
}
