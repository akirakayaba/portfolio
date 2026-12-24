import { motion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import { PageTitle, Reveal, SectionHead } from '../components/ui'
import { education, experience, type Entry } from '../data/profile'

function Track({ entries }: { entries: Entry[] }) {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <ol ref={ref} className="relative m-0 list-none p-0">
      <span aria-hidden className="absolute top-0 bottom-0 left-[7px] w-px bg-line" />
      <motion.span aria-hidden className="absolute top-0 bottom-0 left-[7px] w-px origin-top bg-lime" style={{ scaleY }} />
      {entries.map((e) => (
        <li key={e.place + e.when} className="relative pb-16 pl-10 last:pb-0">
          <span aria-hidden className="absolute top-1.5 left-0 h-[15px] w-[15px] rounded-full border-2 border-lime bg-ink" />
          <Reveal className="grid gap-3 md:grid-cols-12">
            <p className="label m-0 pt-1 text-lime md:col-span-3">{e.when}</p>
            <div className="md:col-span-9">
              <h3 className="m-0 text-3xl font-bold tracking-tight sm:text-4xl">{e.place}</h3>
              <p className="mt-2 mb-0 text-lg">{e.title}</p>
              {e.note && <p className="label mt-4 mb-0 inline-block border border-line px-3 py-2">{e.note}</p>}
              {e.points.length > 0 && (
                <ul className="mt-4 mb-0 max-w-2xl pl-5 leading-relaxed text-mute marker:text-lime">
                  {e.points.map((p) => (
                    <li key={p} className="mb-2">{p}</li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}

export function Timeline() {
  const sections = [
    { title: 'Experience', entries: experience },
    { title: 'Education', entries: education },
  ].filter((s) => s.entries.length > 0)
  return (
    <>
      <PageTitle label="Timeline" solid="Where" accent="I’ve been." />
      {sections.map((s, i) => (
        <section key={s.title} className="mx-auto max-w-6xl px-5 py-20">
          <SectionHead index={`0${i + 1}`} title={s.title} />
          <Track entries={s.entries} />
        </section>
      ))}
    </>
  )
}
