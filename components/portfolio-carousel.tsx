"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { projects } from "@/lib/projects"
import { WorkCard } from "@/components/work-card"

export function PortfolioCarousel() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setCurrent(p => (p + 1) % projects.length), 4000)
    return () => clearInterval(id)
  }, [paused])

  const go = (i: number) => {
    setCurrent(i)
    setPaused(true)
    setTimeout(() => setPaused(false), 5000)
  }

  const visibleCount = 3
  const visible = Array.from({ length: visibleCount }, (_, k) =>
    projects[(current + k) % projects.length]
  )

  return (
    <section className="w-full bg-gray-950 py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Featured Projects</span>
            <h2 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight tracking-tight">
              Our Best<br />Work
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-white transition-colors"
          >
            View all {projects.length} projects <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {visible.map((p) => (
            <WorkCard key={p.slug} project={p} theme="dark" />
          ))}
        </div>

        <div className="flex items-center gap-2 justify-center flex-wrap">
          {projects.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show project ${i + 1}: ${p.title}`}
              aria-current={i === current ? "true" : undefined}
              className={`rounded-full transition-all duration-300 ${
                i === current ? "w-8 h-2 bg-blue-500" : "w-2 h-2 bg-gray-700 hover:bg-gray-500"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
