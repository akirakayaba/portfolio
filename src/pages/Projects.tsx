import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { PageTitle, Reveal, SectionHead } from '../components/ui'
import { profile } from '../data/profile'
import { featured, type Project } from '../data/projects'
import { useRepos, type Repo } from '../github'

const month = (iso: string) => new Date(iso).toLocaleDateString('en-CA', { month: 'short', year: 'numeric' })

// Alternating wide/narrow cards on a 12-column grid.
const spans = ['md:col-span-12', 'md:col-span-7', 'md:col-span-5', 'md:col-span-5', 'md:col-span-7', 'md:col-span-12']

function Card({ project, repo, index }: { project: Project; repo?: Repo; index: number }) {
  const [open, setOpen] = useState(false)
  const [shot, setShot] = useState(0)
  const wide = !!project.images
  const url = repo?.html_url ?? `https://github.com/${profile.github}/${project.repo}`
  return (
    <Reveal className={spans[index % spans.length]}>
      <article className={`flex h-full flex-col border border-line bg-panel transition-colors hover:border-lime ${wide ? 'lg:flex-row' : ''}`}>
        {project.images && (
          <div className="lg:w-7/12">
            <img src={project.images[shot].src} alt={project.images[shot].alt} className="block aspect-video w-full object-cover" />
            <div className="flex gap-2 p-3">
              {project.images.map((img, i) => (
                <button key={img.alt} type="button" onClick={() => setShot(i)} aria-label={`Show ${img.alt}`} aria-pressed={i === shot}
                  className={`h-2 w-10 cursor-pointer border-0 p-0 ${i === shot ? 'bg-lime' : 'bg-line'}`} />
              ))}
            </div>
          </div>
        )}
        <div className={`flex flex-1 flex-col p-6 sm:p-8 ${wide ? 'lg:w-5/12' : ''}`}>
          <p className="label m-0 flex justify-between gap-3 text-mute">
            <span>{project.kind}</span>
            <span className="text-lime">{String(index + 1).padStart(2, '0')}</span>
          </p>
          <h3 className="mt-5 mb-3 text-3xl font-extrabold tracking-tight break-words uppercase sm:text-4xl">{project.name}</h3>
          <p className="mt-0 mb-5 leading-relaxed text-mute">{project.summary}</p>
          <ul className="m-0 mb-6 flex list-none flex-wrap gap-2 p-0">
            {project.tech.map((t) => (
              <li key={t} className="label rounded-full border border-line px-3 py-1">{t}</li>
            ))}
          </ul>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <ul className="mt-0 mb-6 pl-5 leading-relaxed marker:text-lime">
                  {project.highlights.map((h) => (
                    <li key={h} className="mb-1">{h}</li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="label cursor-pointer border-0 bg-transparent p-0 text-paper hover:text-lime">
              {open ? '− Less' : '+ Details'}
            </button>
            {repo && <span className="label text-mute">Updated {month(repo.pushed_at)}{repo.stargazers_count > 0 && ` · ★ ${repo.stargazers_count}`}</span>}
            <a href={url} target="_blank" rel="noreferrer" className="label text-lime no-underline hover:underline">Code ↗</a>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function Repositories() {
  const { repos, failed } = useRepos()
  const [language, setLanguage] = useState('All')
  const own = (repos ?? []).filter((r) => !r.fork && r.name !== profile.github)
  const languages = ['All', ...new Set(own.map((r) => r.language).filter((l): l is string => !!l))]
  const shown = own.filter((r) => language === 'All' || r.language === language)

  if (failed)
    return (
      <p className="text-mute">
        GitHub did not answer just now. Browse everything at{' '}
        <a className="text-lime" href={`https://github.com/${profile.github}?tab=repositories`} target="_blank" rel="noreferrer">github.com/{profile.github}</a>.
      </p>
    )
  if (!repos) return <p className="label text-mute" role="status">Loading repositories…</p>

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by language">
        {languages.map((l) => (
          <button key={l} type="button" onClick={() => setLanguage(l)} aria-pressed={l === language}
            className={`label cursor-pointer rounded-full border px-4 py-2 ${l === language ? 'border-lime bg-lime text-ink' : 'border-line bg-transparent text-mute hover:text-paper'}`}>
            {l}
          </button>
        ))}
      </div>
      <ul className="m-0 list-none border-t border-line p-0">
        {shown.map((r) => (
          <li key={r.name} className="border-b border-line">
            <a href={r.html_url} target="_blank" rel="noreferrer" className="group grid gap-1 py-5 no-underline md:grid-cols-12 md:gap-4">
              <span className="text-xl font-bold tracking-tight break-words group-hover:text-lime md:col-span-4">{r.name}</span>
              <span className="text-mute md:col-span-5">{r.description}</span>
              <span className="label text-mute md:col-span-3 md:text-right">{[r.language, month(r.pushed_at)].filter(Boolean).join(' · ')}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}

export function Projects() {
  const { repos } = useRepos()
  return (
    <>
      <PageTitle label="Projects" solid="Everything" accent="I’ve built." />
      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionHead index="01" title="Selected work" />
        <div className="grid gap-6 md:grid-cols-12">
          {featured.map((p, i) => (
            <Card key={p.repo} project={p} index={i} repo={repos?.find((r) => r.name === p.repo)} />
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <SectionHead index="02" title="Live from GitHub" />
        <Repositories />
      </section>
    </>
  )
}
