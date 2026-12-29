import { useCallback, useState } from 'react'
import Modal from './Modal.jsx'
import { skillIcons } from './SkillIcons.js'
import { about, skills, projects, education, certificates } from '../data.js'

export function Section({ id, title, note, children }) {
  return (
    <section id={id} className="reveal py-12">
      <header className="mb-8 text-center">
        <h2 className="text-2xl font-extrabold md:text-3xl">{title}</h2>
        <p className="mx-auto mt-2 max-w-xl text-balance text-slate-700 dark:text-slate-400">{note}</p>
      </header>
      {children}
    </section>
  )
}

export const About = () => (
  <Section id="about" title="About me" note="My background, my career goal and what interests me">
    <div className="grid gap-5 md:grid-cols-3">
      {Object.entries(about).map(([head, text]) => (
        <div key={head} className="card"><h3 className="mb-2 text-lg font-semibold">{head}</h3><p>{text}</p></div>
      ))}
    </div>
  </Section>
)

export const Skills = () => (
  <Section id="skills" title="Skills and expertise" note="
A collection of my technical skills and expertise honed through various projects and experiences">
    <div className="grid gap-5 md:grid-cols-2">
      {Object.entries(skills).map(([group, list]) => (
        <div key={group} className="card">
          <h3 className="mb-4 text-lg font-semibold">{group}</h3>
          <ul className="flex flex-wrap gap-2">
            {list.map((name) => {
              const [Icon, color] = skillIcons[name] ?? []
              return (
                <li key={name} style={{ '--brand': color }} className="skill">
                  {Icon && <Icon aria-hidden="true" className="size-4 shrink-0 text-(--brand)" />}
                  {name}
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

export const Education = () => (
  <Section id="education" title="Education" note="A showcase of the projects I have Projectsed on, highlighting my skills and experience in various technologies">
    <div className="flex flex-col items-center">
      {education.map((e, i) => (
        <div key={e.degree} className="flex w-full flex-col items-center">
          {i > 0 && <div className="h-10 w-1 bg-white" />}
          <article className="w-full max-w-md rounded-2xl border-t-4 border-lime-600 bg-olive-900 p-6 text-olive-400">
            <div className="flex items-center gap-4">
              <img src={e.logo} alt={`${e.school} logo`} loading="lazy" className="size-16 shrink-0 rounded-lg bg-white object-contain p-1" />
              <div>
                <h3 className="text-lg font-semibold text-white">{e.degree}</h3>
                <p className="text-sm text-slate-200">{e.school}</p>
                <p className="text-sm">{e.dates}</p>
              </div>
            </div>
            {e.grade && <p className="mt-4 font-bold">Grade: {e.grade}</p>}
            <p className="mt-3 text-sm leading-relaxed">{e.about}</p>
          </article>
        </div>
      ))}
    </div>
  </Section>
)

// makes **words** bold and coloured
const highlight = (text = '') =>
  text.split('**').map((part, i) =>
    i % 2 ? <strong key={i} className="text-lime-500">{part}</strong> : part
  )

const tags = (list = []) => (
  <div className="flex flex-wrap gap-2">
    {list.map((t) => <span key={t} className="rounded-full bg-lime-900/40 px-3 py-1 text-xs font-semibold text-lime-400">{t}</span>)}
  </div>
)

export function Projects() {
  const [open, setOpen] = useState(null) // the clicked project
  const close = useCallback(() => setOpen(null), [])

  return (
    <Section id="projects" title="Projects" note="A showcase of the projects I have Projectsed on, highlighting my skills and experience in various technologies">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.title} onClick={() => setOpen(p)} className="card flex cursor-pointer flex-col gap-3">
            {p.image && <img src={p.image} alt={p.title} loading="lazy" className="h-32 w-full rounded-xl object-cover" />}
            <h3 className="text-base font-semibold">{p.title}</h3>
            <p className="line-clamp-3">{highlight(p.text)}</p>
            {tags(p.tech)}
            <button className="mt-auto cursor-pointer text-left font-semibold underline">View details</button>
          </article>
        ))}
      </div>

      {open && (
        <Modal label={open.title} onClose={close} className="max-h-[90vh] max-w-lg space-y-4 p-5">
            {open.image && <img src={open.image} alt={open.title} className="w-full rounded-xl" />}
            <h3 className="pr-10 text-2xl font-semibold text-white">{open.title}</h3>
            <p className="whitespace-pre-line">{highlight(open.text)}</p>
            {tags(open.tech)}
            <div className="flex gap-3">
              {open.code && <a href={open.code} target="_blank" rel="noreferrer" className="flex-1 rounded-lg bg-olive-700 py-2 text-center font-semibold text-white">View Code</a>}
              {open.demo && <a href={open.demo} target="_blank" rel="noreferrer" className="flex-1 rounded-lg bg-lime-700 py-2 text-center font-semibold text-white">View Live</a>}
            </div>
        </Modal>
      )}
    </Section>
  )
}

export function Certificates() {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])

  return (
    <Section id="certificates" title="Certifications and achievements" note="Events I have taken part in and what I learned from them.">
      <div className="grid gap-5">
        {certificates.map((c) => (
          <article key={c.title} onClick={() => setOpen(c)} className="card flex cursor-pointer flex-col gap-3">
            <img src={c.image} alt={`${c.title} certificate`} loading="lazy" className="h-32 w-full rounded-xl object-cover" />
            <h3 className="text-base font-semibold">{c.title}</h3>
            <p>{c.by}, {c.year}</p>
            <button className="mt-auto cursor-pointer text-left font-semibold underline">View details</button>
          </article>
        ))}
      </div>

      {open && (
        <Modal label={open.title} onClose={close} className="max-h-[85vh] max-w-md space-y-5 p-7">
            <img src={open.image} alt={`${open.title} certificate`} className="max-h-64 w-full rounded-xl object-contain" />
            <h3 className="pr-10 text-lg font-semibold text-white">{open.title}</h3>
            <p className="text-sm">{open.by}, {open.year}</p>
            <p className="text-sm leading-7 whitespace-pre-line">{highlight(open.text)}</p>
        </Modal>
      )}
    </Section>
  )
}
