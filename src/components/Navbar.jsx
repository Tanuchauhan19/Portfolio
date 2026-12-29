import { useEffect, useState } from 'react'

const links = ['home', 'about', 'skills', 'projects', 'education',  'certificates', 'contact']

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    const spy = new IntersectionObserver(
      (items) => items.forEach((i) => i.isIntersecting && setActive(i.target.id)),
      { rootMargin: '-40% 0px -55% 0px' }
    )
    links.forEach((id) => spy.observe(document.getElementById(id)))
    return () => spy.disconnect()
  }, [])

    return (
    // <header className="fixed top-0 bottom-0 left-0 z-10 w-28 border-r border-slate-200 bg-slate-50 md:sticky md:bottom-auto md:w-full md:border-r-0 md:border-b dark:border-olive-800 dark:bg-olive-950">
    //   <nav className="flex flex-col items-start gap-4 px-3 py-4 md:mx-auto md:max-w-4xl md:flex-row md:items-center md:justify-between md:px-5 md:py-3">
    //     <a href="#home" className="font-display text-xl font-extrabold">Portfolio</a>
    //     <button onClick={() => setDark(!dark)} aria-label="Toggle dark mode" className="md:order-3">{dark ? '☀️' : '🌙'}</button>
    //     <ul className="flex flex-col gap-3 text-sm md:flex-row md:gap-4">
    //       {links.map((id) => (
    //         <li key={id}>
    //           <a href={`#${id}`}
    //             className={`capitalize hover:text-green-400 ${active === id ? 'font-semibold text-lime-600 dark:text-emerald-600' : ''}`}>{id}</a>
    //         </li>
    //       ))}
    //     </ul>
    //   </nav>
    // </header>


    <header className="sticky top-0 z-10 w-full border-b border-slate-200 bg-slate-50 dark:border-olive-800 dark:bg-olive-950">
  <nav className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 md:flex-nowrap">
    <a href="#home" className="font-display text-xl font-extrabold">Portfolio</a>
    <button onClick={() => setDark(!dark)} aria-label="Toggle dark mode" className="md:order-3">{dark ? '☀️' : '🌙'}</button>
    <ul className="order-last flex w-full gap-4 overflow-x-auto scrollbar-none text-sm md:order-0 md:w-auto">
      {links.map((id) => (
        <li key={id}>
          <a href={`#${id}`}
            className={`capitalize hover:text-green-400 ${active === id ? 'font-semibold text-lime-600 dark:text-emerald-600' : ''}`}>{id}</a>
        </li>
      ))}
    </ul>
  </nav>
</header>
  )
}