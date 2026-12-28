import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'

import { about, skills,  projects, education,  certificates } from '../data.js'

export function Section({ id, title, children }) {
  return (
    <section id={id} className="reveal py-12">
      <h2 className="mb-6 text-2xl font-extrabold md:text-3xl">{title}</h2>
      {children}
    </section>
  )
}

export const About = () => (
  <Section id="about" title="About me">
    <div className="grid gap-5 md:grid-cols-3">
      {Object.entries(about).map(([head, text]) => (
        <div key={head} className="card"><h3 className="mb-2 text-lg font-semibold">{head}</h3><p>{text}</p></div>
      ))}
    </div>
  </Section>
)

export const Skills = () => (
  <Section id="skills" title="Skills and expertise">
    <div className="grid gap-5 md:grid-cols-2">
      {Object.entries(skills).map(([group, list]) => (
        <div key={group} className="card">
          <h3 className="mb-4 text-lg font-semibold">{group}</h3>
          <ul className="flex flex-wrap gap-2">
            {list.map((s) => <li key={s} className="rounded-full bg-lime-50 px-4 py-1.5 transition hover:scale-110 dark:bg-olive-800">{s}</li>)}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

export const Education = () => (
  <Section id="education" title="Education">
    <div className="flex flex-col items-center">
      {education.map((e, i) => (
        <div key={e.degree} className="flex w-full flex-col items-center">
          {i > 0 && <div className="h-10 w-1 bg-white" />}
          <article className="w-full max-w-md rounded-2xl bg-olive-900 p-6 text-olive-400 border-t-4 border-lime-600 ">
            <div className="flex items-center gap-4">
              <img src={e.logo} alt={`${e.school} logo`} className="size-16 shrink-0 rounded-lg bg-white object-contain p-1" />
              <div>
                <h3 className="text-lg font-semibold text-white">{e.degree}</h3>
                <p className="text-sm text-slate-200">{e.school}</p>
                <p className="text-sm">{e.dates}</p>
              </div>
            </div>
            <p className="mt-4 font-bold">Grade: {e.grade}</p>
            <p className="mt-3 text-sm leading-relaxed">{e.about}</p>
          </article>
        </div>
      ))}
    </div>
  </Section>
)


const highlight = (text = '') =>
  text.split('**').map((part, i) =>
    i % 2 ? <strong key={i} className="text-indigo-600 dark:text-lime-500">{part}</strong> : part
  )

export const Projects = () => (
  <Section id="projects" title="Projects">
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <article key={p.title} className="card flex flex-col gap-3">
          {p.image
            ? <img src={p.image} alt={`${p.title} preview`} loading="lazy" className="h-40 w-full rounded-xl object-cover" />
            : <div aria-hidden="true" className="grid h-28 place-items-center rounded-xl bg-linear-to-br from-indigo-600 to-teal-500 text-3xl font-extrabold text-white">{p.title[0]}</div>}
          <h3 className="text-xl font-semibold">{p.title}</h3>
          <p className="whitespace-pre-line">{highlight(p.text)}</p>
          <p className="text-sm text-lime-600 dark:text-lime-800">{p.tech.join(', ')}</p>
          <div className="mt-auto flex gap-4 font-semibold underline">
            {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Live Demo</a>}
            {p.code && <a href={p.code} target="_blank" rel="noreferrer">GitHub Repository</a>}
          </div>
        </article>
      ))}
    </div>
  </Section>
)

// export const Experience = () => (
//   <Section id="experience" title="Practical experience">
//     {experience.map((x) => (
//       <div key={x.role} className="card mb-4">
//         <h3 className="text-lg font-semibold">{x.role}</h3>
//         <p>{x.company}, {x.duration}</p>
//         <p className="mt-2">{x.work}</p>
//       </div>
//     ))}
//   </Section>
// )

export const Certificates = () => (
  <Section id="certificates" title="Certifications and achievements">
    <div className="grid gap-5">
      {certificates.map((c) => (
        <article key={c.title} className="card flex flex-col gap-3">
          <img src={c.image} alt={`${c.title} certificate`} loading="lazy" className="h-40 w-full rounded-xl object-cover" />
          <h3 className="text-base font-semibold">{c.title}</h3>
          <p>{c.by}, {c.year}</p>
          {c.link && <a href={c.link} target="_blank" rel="noreferrer" className="mt-auto font-semibold underline">View certificate</a>}
        </article>
      ))}
    </div>
  </Section>
)
