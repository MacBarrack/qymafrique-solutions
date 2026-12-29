"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowRight, Zap } from "lucide-react"

const phrases = ["Websites.", "Platforms.", "Systems.", "Experiences.", "Solutions."]

const clients = [
  { name: "Nitibu Healthcare",  dot: "bg-blue-600" },
  { name: "Twin Compass Tours", dot: "bg-emerald-500" },
  { name: "Otieno Advocates",   dot: "bg-violet-500" },
]

const projects = [
  { name: "DigiKadi",                     category: "Event Tech",           url: "https://digikadi.vercel.app/",                 color: "bg-amber-600" },
  { name: "WAD SMS",                      category: "EdTech · Tanzania",    url: "https://wad-sms-v2.vercel.app/",               color: "bg-orange-600" },
  { name: "SNL Auditors",                 category: "Audit & Advisory",     url: "https://snl-auditors.vercel.app/",              color: "bg-blue-600" },
  { name: "AQILI",                        category: "Digital Publishing",   url: "https://aqili-woad.vercel.app/",               color: "bg-rose-600" },
  { name: "Evuptiki",                     category: "Events & Ticketing",   url: "https://evuptiki.vercel.app/",                 color: "bg-indigo-600" },
  { name: "Nitibu Healthcare",            category: "Healthcare Supply",    url: "https://www.nitibuhealthcare.com/",            color: "bg-cyan-600" },
  { name: "Destiny Gadgets",              category: "E-Commerce",           url: "https://destiny-orcin.vercel.app/",            color: "bg-green-700" },
  { name: "Twin Compass Tours",           category: "Travel & Tourism",     url: "https://twinapp.vercel.app/",                  color: "bg-emerald-600" },
  { name: "Le Jardin D'Eden Daycare",     category: "Education & Childcare",url: "https://le-jardin-brown.vercel.app/",          color: "bg-pink-600" },
  { name: "Africa Sojourners of Hope",    category: "Non-Profit",           url: "https://africasojournersofhope.org/",          color: "bg-red-600" },
  { name: "Otieno Justus & Co Advocates", category: "Legal Services",       url: "https://justus-otieno.vercel.app/",            color: "bg-violet-600" },
  { name: "EMS-GS",                       category: "Enterprise System",    url: "https://ems-gs.vercel.app/",                   color: "bg-slate-700" },
]

export function HeroNew() {
  const [phrase,  setPhrase]  = useState(0)
  const [project, setProject] = useState(0)
  const [visible, setVisible] = useState(false)
  const [fade,    setFade]    = useState(true)

  useEffect(() => {
    setVisible(true)
    const id = setInterval(() => setPhrase(p => (p + 1) % phrases.length), 3000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const id = setInterval(() => {
      setFade(false)
      setTimeout(() => { setProject(p => (p + 1) % projects.length); setFade(true) }, 300)
    }, 3200)
    return () => clearInterval(id)
  }, [])

  const current = projects[project]

  const jumpTo = (i: number) => {
    setFade(false)
    setTimeout(() => { setProject(i); setFade(true) }, 200)
  }

  return (
    /*
      Full-width section that starts at the very top of the viewport.
      On desktop: header is a fixed pill at top, so we pad pt-24 (96px) to clear it.
      On mobile:  header is fixed at bottom, so NO top padding needed — content starts at top.
                  We add pb-36 at bottom to clear the mobile nav bar.
    */
    <section className="w-full min-h-screen bg-gray-50 flex items-center pt-6 pb-36 md:pt-24 md:pb-16 px-4 overflow-hidden">
      <div className="w-full max-w-5xl mx-auto">
        <div
          className={`transition-all duration-700 ease-out ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* TWO CARDS */}
          <div className="flex flex-col lg:flex-row gap-3">

            {/* CARD 1 — Hero content */}
            <div className="flex-1 bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm min-h-[420px] sm:min-h-[480px]">
              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-black leading-[1.0] tracking-tight">
                  We Build
                  <br />
                  <span className="text-blue-600">Digital</span>
                  <br />
                  <span className="relative inline-block h-[1.1em] overflow-hidden align-bottom w-full">
                    {phrases.map((p, i) => (
                      <span
                        key={p}
                        className={`absolute inset-0 transition-all duration-500 ease-in-out ${
                          i === phrase
                            ? "opacity-100 translate-y-0"
                            : i < phrase
                            ? "opacity-0 -translate-y-full"
                            : "opacity-0 translate-y-full"
                        }`}
                      >
                        {p}
                      </span>
                    ))}
                  </span>
                </h1>
              </div>

              <div className="mt-6">
                <p className="text-sm sm:text-base text-gray-500 max-w-sm leading-relaxed mb-6">
                  Enterprise-grade web, mobile, and digital solutions built for businesses that mean business.
                </p>

                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <Link href="/quote">
                    <span className="inline-flex items-center gap-2 px-5 py-3 bg-black hover:bg-gray-900 text-white text-sm font-bold rounded-2xl transition-colors">
                      <Zap className="w-4 h-4" />
                      Start a Project
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                  <Link href="/portfolio">
                    <span className="inline-flex items-center gap-2 px-5 py-3 bg-white hover:bg-gray-50 text-black text-sm font-semibold border border-gray-200 rounded-2xl transition-colors">
                      See Our Work
                    </span>
                  </Link>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex -space-x-1.5">
                    {clients.map(({ name, dot }) => (
                      <div
                        key={name}
                        className={`w-7 h-7 rounded-full border-2 border-white ${dot} flex items-center justify-center`}
                      >
                        <span className="text-[8px] font-black text-white">{name[0]}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 font-medium">
                    Trusted by <span className="text-black font-bold">30+</span> businesses
                  </p>
                </div>
              </div>
            </div>

            {/* CARD 2 — Right panel */}
            <div className="lg:w-64 flex flex-col gap-3">

              {/* Project live card */}
              <div className="bg-gray-950 border border-white/5 rounded-3xl p-6 relative overflow-hidden shadow-sm flex-1 min-h-[240px]">
                <div className="absolute top-4 left-4 w-28 h-28 rounded-full bg-blue-600/20 blur-3xl pointer-events-none" />
                <div className="absolute bottom-4 right-4 w-20 h-20 rounded-full bg-blue-400/10 blur-2xl pointer-events-none" />

                <div
                  className="relative z-10"
                  style={{
                    transition: "opacity 0.3s, transform 0.3s",
                    opacity: fade ? 1 : 0,
                    transform: fade ? "translateY(0)" : "translateY(6px)",
                  }}
                >
                  <div className="flex items-center gap-2 mb-5">
                    <div
                      className={`w-8 h-8 rounded-xl ${current.color} flex items-center justify-center flex-shrink-0`}
                    >
                      <span className="text-[10px] font-black text-white">{current.name[0]}</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-white text-xs font-bold truncate">{current.name}</p>
                      <p className="text-gray-400 text-[10px]">{current.category}</p>
                    </div>
                    <span className="relative flex-shrink-0 flex h-2 w-2">
                      <span className="animate-ping absolute h-2 w-2 rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative rounded-full h-2 w-2 bg-emerald-400" />
                    </span>
                  </div>

                  <div className="space-y-1.5 mb-5">
                    {[75, 55, 88].map((w, i) => (
                      <div key={i} className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full transition-all duration-700"
                          style={{ width: fade ? `${w}%` : "0%", transitionDelay: `${i * 0.15}s` }}
                        />
                      </div>
                    ))}
                  </div>

                  <a
                    href={current.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[10px] text-gray-400 hover:text-white transition-colors"
                  >
                    <ArrowRight className="w-3 h-3" />
                    Visit project
                  </a>
                </div>

                {/* Progress dots */}
                <div className="relative z-10 flex items-center justify-between mt-6">
                  <div className="flex gap-1 flex-wrap">
                    {projects.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => jumpTo(i)}
                        className={`rounded-full transition-all duration-300 ${
                          i === project
                            ? "w-4 h-1.5 bg-white"
                            : "w-1.5 h-1.5 bg-white/20 hover:bg-white/40"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[9px] text-gray-500 font-mono">
                    {String(project + 1).padStart(2, "0")}/{String(projects.length).padStart(2, "0")}
                  </span>
                </div>
              </div>

              {/* Response time card */}
              <div className="bg-blue-600 rounded-3xl p-6 shadow-sm">
                <p className="text-blue-200 text-[10px] uppercase tracking-widest mb-1">We respond</p>
                <p className="text-white font-black text-3xl">Instantly.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
