import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { projects } from "@/lib/projects"
import { WorkCard } from "@/components/work-card"

export function PortfolioShowcase() {
  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-12">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">Portfolio</span>
          <h1 className="mt-3 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-black leading-tight tracking-tight text-balance">
            Projects That<br />Drive Results
          </h1>
          <p className="mt-4 text-gray-500 max-w-lg text-sm sm:text-base leading-relaxed text-pretty">
            {projects.length} live products across event tech, education, healthcare, finance, publishing and more.
            Every card opens a full case study of the challenge, the build and the outcome.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-14">
          {projects.map((project) => (
            <WorkCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="border border-gray-200 rounded-3xl p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-black">Ready to build something?</h2>
            <p className="text-gray-500 mt-1 text-sm">Let&apos;s turn your idea into a product people love.</p>
          </div>
          <Link href="/contact">
            <span className="inline-flex items-center gap-2 px-6 py-3 bg-black hover:bg-gray-900 text-white text-sm font-bold rounded-2xl transition-colors whitespace-nowrap">
              Start a Project
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
