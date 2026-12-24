import { motion } from 'motion/react'
import type { ReactNode } from 'react'

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Marquee({ items, speed = 40, className = '' }: { items: string[]; speed?: number; className?: string }) {
  const row = (hidden: boolean) => (
    <ul className="m-0 flex shrink-0 list-none flex-wrap p-0" aria-hidden={hidden || undefined} style={{ flexWrap: 'inherit' }}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-8 pr-8 whitespace-nowrap">
          {item}
          <span aria-hidden>✦</span>
        </li>
      ))}
    </ul>
  )
  return (
    <div className={`marquee-wrap overflow-hidden ${className}`}>
      <div className="marquee" style={{ ['--speed' as string]: `${speed}s` }}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}

export function PageTitle({ label, solid, accent }: { label: string; solid: string; accent: string }) {
  return (
    <header className="grid-bg border-b border-line">
      <div className="mx-auto max-w-6xl px-5 pt-20 pb-14 sm:pt-28">
        <p className="label mb-6 inline-block rounded-full border border-lime px-3 py-1 text-lime">{label}</p>
        <motion.h1
          className="m-0 text-[clamp(3rem,11vw,9rem)] leading-[0.92] font-extrabold tracking-[-0.05em] uppercase"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        >
          {solid}
          <span className="block text-lime">{accent}</span>
        </motion.h1>
      </div>
    </header>
  )
}

export function SectionHead({ index, title }: { index: string; title: string }) {
  return (
    <div className="mb-10 flex items-baseline gap-4 border-b border-line pb-4">
      <span className="label text-lime">{index}</span>
      <h2 className="m-0 text-3xl font-bold tracking-tight sm:text-5xl">{title}</h2>
    </div>
  )
}
