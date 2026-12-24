import { motion } from 'motion/react'
import { Banner } from '../components/Banner'
import { Marquee, Reveal, SectionHead } from '../components/ui'
import { about, intro, profile, stack } from '../data/profile'

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] as const },
})

export function About() {
  return (
    <>
      <header className="grid-bg relative overflow-hidden">
        <Banner />
        <div className="relative mx-auto flex min-h-[calc(100svh-130px)] max-w-6xl flex-col justify-center px-5 py-16">
          <p className="label mb-8 self-start rounded-full border border-lime px-3 py-1 text-lime">{profile.role}</p>
          <h1 className="m-0 text-[clamp(3.2rem,14vw,11rem)] leading-[0.9] font-extrabold tracking-[-0.055em] uppercase">
            <motion.span className="block" {...rise(0)}>{profile.firstName}</motion.span>
            <motion.span className="block" {...rise(0.12)}>
              {profile.lastName}
              <span className="text-lime">.</span>
            </motion.span>
          </h1>
          <motion.div className="mt-12 max-w-xl border-l-2 border-lime pl-5 sm:ml-auto" {...rise(0.3)}>
            <p className="m-0 text-lg leading-relaxed text-mute">{intro}</p>
            <p className="mt-6 mb-0 flex flex-wrap gap-3">
              <a href="#/projects" className="label rounded-full bg-lime px-5 py-3 text-ink no-underline">See my work</a>
              <a href={`mailto:${profile.email}`} className="label rounded-full border border-line px-5 py-3 no-underline hover:border-lime">Email me</a>
            </p>
          </motion.div>
        </div>
      </header>

      <Marquee className="label bg-lime py-4 text-ink" items={['Back ends', 'Games', 'Graphics', 'APIs', 'Databases', 'Real-time', 'Mobile']} speed={30} />

      <section className="mx-auto max-w-6xl px-5 py-24">
        <SectionHead index="01" title="About me" />
        <div className="grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="m-0 text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
              I like building the part <span className="text-lime">under the surface.</span>
            </p>
          </Reveal>
          <Reveal className="md:col-span-6 md:col-start-7" delay={0.1}>
            {about.map((p) => (
              <p key={p} className="mt-0 mb-5 text-lg leading-relaxed text-mute">{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead index="02" title="Technical stack" />
        </div>
        <Marquee className="border-y border-line py-6 text-3xl font-bold tracking-tight sm:text-5xl" items={stack.flatMap((s) => s.items)} speed={70} />
        <div className="mx-auto mt-10 grid max-w-6xl gap-px px-5 sm:grid-cols-2 lg:grid-cols-4">
          {stack.map((s, i) => (
            <Reveal key={s.group} delay={i * 0.08} className="bg-panel p-6">
              <h3 className="label mt-0 mb-4 text-lime">{s.group}</h3>
              <p className="m-0 leading-loose text-mute">{s.items.join(' · ')}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
