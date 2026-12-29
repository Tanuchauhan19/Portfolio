import { useEffect, useState } from 'react'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa6'
import { me } from '../data.js'

function Typing() {
  const [word, setWord] = useState(0)
  const [len, setLen] = useState(0)
  const [erase, setErase] = useState(false)
  const text = me.roles[word]

  useEffect(() => {
    const t = setTimeout(() => {
      if (!erase && len === text.length) setErase(true)
      else if (erase && len === 0) { setErase(false); setWord((word + 1) % me.roles.length) }
      else setLen(len + (erase ? -1 : 1))
    }, !erase && len === text.length ? 1500 : 80)
    return () => clearTimeout(t)
  }, [len, erase, word, text])

  return <p className="h-8 text-xl font-semibold text-lime-600 dark:text-teal-400">{text.slice(0, len)}|</p>
}

export default function Hero() {
  const social = [
    [FaLinkedin, me.linkedin, 'LinkedIn'],
    [FaGithub, me.github, 'GitHub'],
    [FaEnvelope, `mailto:${me.email}`, 'Email'],
  ]
  return (
    <section id="home" className="flex flex-col-reverse items-center gap-10 py-12 md:flex-row md:py-20">
      <div className="flex-1 space-y-5 text-center md:text-left">
        <h2 className="text-3xl font-extrabold md:text-4xl">Hi, I am</h2>
        <h1 className="text-4xl font-extrabold md:text-5xl">{me.name}</h1>
        <Typing />
        <p className="font-semibold">{me.title}</p>
        <p className="max-w-xl">{me.intro}</p>
        <div className="flex flex-wrap justify-center gap-3 md:justify-start">
          <a href="#projects" className="btn">View My Portfolio</a>
          <a href="#contact" className="btn-line">Contact Me</a>
          <a href={me.resume} download className="btn-line">Download Resume</a>
        </div>
        <div className="flex justify-center gap-5 text-2xl md:justify-start">
          {social.map(([Icon, url, label]) => (
            <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label} className="transition hover:scale-125"><Icon /></a>
          ))}
        </div>
      </div>
      {/* <div className="size-36 shrink-0 overflow-hidden rounded-full bg-linear-to-br from-lime-300 to-emerald-400 p-1.5 md:size-52">
        {me.photo
          ? <img src={me.photo} alt={me.name} className="size-full rounded-full object-cover" />
          : <div className="grid size-full place-items-center rounded-full bg-white text-slate-500 dark:bg-slate-900">Your photo</div>}
      </div> */}
      <div className="group relative size-36 shrink-0 rounded-full p-1 transition duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_12px_40px_-8px_rgba(132,204,22,0.55)] md:size-64">
  <span className="absolute inset-0 rounded-full bg-lime-600/30"></span>
  <span className="absolute inset-0 rounded-full bg-conic from-transparent from-55% via-lime-400 via-85% to-emerald-300 opacity-0 transition-opacity duration-500 [animation-duration:3s] group-hover:opacity-100 motion-safe:group-hover:animate-spin"></span>
  <div className="relative size-full overflow-hidden rounded-full border-4 border-lime-100 dark:border-olive-950">
    <img src={me.photo} alt={me.name} className="size-full object-cover transition duration-700 ease-out motion-safe:group-hover:scale-105" />
  </div>
</div>
    </section>
  )
}
