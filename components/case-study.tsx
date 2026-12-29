import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Check, ExternalLink, MapPin } from "lucide-react"
import type { Project } from "@/lib/projects"
import { getRelatedProjects } from "@/lib/projects"
import { WorkCard } from "@/components/work-card"

function SectionLabel({ index, children, dark = false }: { index: string; children: ReactNode; dark?: boolean }) {
  return (
    <p className={`flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${dark ? "text-blue-400" : "text-blue-600"}`}>
      <span className={dark ? "text-gray-600" : "text-gray-300"}>{index}</span>
      <span className={dark ? "h-px w-6 bg-gray-700" : "h-px w-6 bg-gray-200"} aria-hidden="true" />
      {children}
    </p>
  )
}

export function CaseStudy({ project }: { project: Project }) {
  const related = getRelatedProjects(project.slug, 3)
  const domain = project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")

  return (
    <article className="bg-white">
      {/* Header */}
      <header className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 md:pt-16">
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All work
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white ${project.accent}`}>
            {project.category}
          </span>
          <span className="text-xs font-medium text-gray-400">{project.year}</span>
        </div>

        <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.05] text-black text-balance">
          {project.title}
        </h1>
        <p className="mt-5 max-w-2xl text-base sm:text-lg text-gray-600 leading-relaxed text-pretty">
          {project.intro}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-500 transition-colors"
          >
            Visit live site
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-5 py-2.5 text-sm font-bold text-gray-900 hover:border-gray-900 transition-colors"
          >
            Start a similar project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Signature: desktop screenshot in a browser frame */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 md:mt-16">
        <div className="rounded-3xl bg-gray-950 p-2 sm:p-3 shadow-2xl shadow-gray-900/25">
          <div className="flex items-center gap-3 px-2 pb-2 pt-1 sm:px-3">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-gray-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-gray-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-gray-700" />
            </div>
            <div className="flex-1 truncate rounded-lg bg-white/10 px-3 py-1.5 text-[11px] font-medium text-gray-300">
              {domain}
            </div>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-gray-100">
            <Image
              src={project.image}
              alt={`${project.title} desktop landing page`}
              fill
              priority
              sizes="(min-width: 1152px) 1100px, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>

      {/* Meta strip */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 md:mt-16">
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6 border-y border-gray-100 py-7">
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Client</dt>
            <dd className="mt-1.5 text-sm font-semibold text-gray-900">{project.client}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Sector</dt>
            <dd className="mt-1.5 text-sm font-semibold text-gray-900">{project.category}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Location</dt>
            <dd className="mt-1.5 flex items-start gap-1.5 text-sm font-semibold text-gray-900">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-400" aria-hidden="true" />
              {project.location}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Platform</dt>
            <dd className="mt-1.5 text-sm font-semibold text-gray-900">{project.platform}</dd>
          </div>
        </dl>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.services.map((service) => (
            <span
              key={service}
              className="rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600"
            >
              {service}
            </span>
          ))}
        </div>
      </div>

      {/* 01 Challenge */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 md:mt-24">
        <div className="grid md:grid-cols-[200px_1fr] gap-6 md:gap-12">
          <div>
            <SectionLabel index="01">The challenge</SectionLabel>
          </div>
          <p className="text-lg sm:text-xl md:text-2xl font-medium leading-relaxed text-gray-900 text-pretty">
            {project.challenge}
          </p>
        </div>
      </section>

      {/* 02 Approach */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 md:mt-24">
        <SectionLabel index="02">Our approach</SectionLabel>
        <div className="mt-8 grid md:grid-cols-3 gap-px bg-gray-100 border border-gray-100 rounded-3xl overflow-hidden">
          {project.approach.map((step, i) => (
            <div key={step.title} className="bg-white p-6 sm:p-7 flex flex-col gap-3">
              <span className="text-xs font-black text-blue-600">0{i + 1}</span>
              <h2 className="text-lg font-bold text-black leading-snug text-balance">{step.title}</h2>
              <p className="text-sm text-gray-500 leading-relaxed text-pretty">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 03 What we built */}
      <section className="mt-16 md:mt-24 bg-gray-950 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionLabel index="03" dark>What we built</SectionLabel>

          <div className={`mt-8 grid gap-10 ${project.detailImage ? "lg:grid-cols-2 lg:items-center" : ""}`}>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
              {project.built.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/15">
                    <Check className="h-3 w-3 text-blue-400" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            {project.detailImage && (
              <figure>
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-gray-900">
                  <Image
                    src={project.detailImage}
                    alt={project.detailCaption || `${project.title} website detail`}
                    fill
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                {project.detailCaption && (
                  <figcaption className="mt-3 text-xs text-gray-500">{project.detailCaption}</figcaption>
                )}
              </figure>
            )}
          </div>
        </div>
      </section>

      {/* 04 Outcome */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 md:mt-24">
        <SectionLabel index="04">The outcome</SectionLabel>
        <p className="mt-6 max-w-3xl text-lg sm:text-xl font-medium leading-relaxed text-gray-900 text-pretty">
          {project.outcome}
        </p>

        <div className="mt-8 grid sm:grid-cols-3 gap-4">
          {project.results.map((result) => (
            <div key={result} className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
              <span className="block h-1 w-8 rounded-full bg-blue-600" aria-hidden="true" />
              <p className="mt-4 text-sm font-semibold leading-relaxed text-gray-900 text-pretty">{result}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 md:mt-24">
        <div className="rounded-3xl bg-blue-600 p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white text-balance">Have a project like this in mind?</h2>
            <p className="mt-2 text-sm text-blue-100 max-w-md leading-relaxed">
              Tell us what you are building. We will come back with a clear scope, timeline and quote.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-blue-700 hover:bg-blue-50 transition-colors whitespace-nowrap"
            >
              Get a quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              Talk to us
            </Link>
          </div>
        </div>
      </section>

      {/* More work */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 md:mt-24 pb-20 md:pb-28">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">More work</span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-black text-black tracking-tight">Keep exploring</h2>
          </div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors whitespace-nowrap"
          >
            All projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {related.map((item) => (
            <WorkCard key={item.slug} project={item} />
          ))}
        </div>
      </section>
    </article>
  )
}
