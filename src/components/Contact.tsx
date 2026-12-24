import { useState } from 'react'
import { profile } from '../data/profile'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = () =>
    navigator.clipboard?.writeText(profile.discord).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    }, () => {})

  const row = 'group flex w-full items-baseline justify-between gap-4 border-0 border-b border-ink/30 bg-transparent py-4 text-left font-sans text-inherit no-underline cursor-pointer'
  const name = 'text-2xl font-bold tracking-tight sm:text-4xl'
  const value = 'label truncate normal-case group-hover:underline'

  return (
    <footer id="contact" className="bg-lime text-ink">
      <div className="mx-auto max-w-6xl px-5 pt-20 pb-10">
        <h2 className="m-0 mb-10 text-[clamp(2.75rem,9vw,7rem)] leading-[0.92] font-extrabold tracking-[-0.05em] uppercase">Say hello.</h2>
        <a className={row} href={`mailto:${profile.email}`}>
          <span className={name}>Email</span>
          <span className={value}>{profile.email}</span>
        </a>
        <a className={row} href={profile.linkedin} target="_blank" rel="noreferrer">
          <span className={name}>LinkedIn</span>
          <span className={value}>Rahul Anilkumar ↗</span>
        </a>
        <a className={row} href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer">
          <span className={name}>GitHub</span>
          <span className={value}>@{profile.github} ↗</span>
        </a>
        <button type="button" className={row} onClick={copy}>
          <span className={name}>Discord</span>
          <span className={value} aria-live="polite">{copied ? 'Copied' : `${profile.discord} · copy`}</span>
        </button>
        <p className="label mt-12 mb-0">© {new Date().getFullYear()} {profile.fullName}</p>
      </div>
    </footer>
  )
}
