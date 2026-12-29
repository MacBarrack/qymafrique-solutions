import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ExternalLink } from "lucide-react"
import type { Project } from "@/lib/projects"

export function WorkCard({
  project,
  theme = "light",
}: {
  project: Project
  theme?: "light" | "dark"
}) {
  const dark = theme === "dark"

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 ${
        dark
          ? "bg-gray-900 border-gray-800 hover:border-gray-600"
          : "bg-white border-gray-200 hover:border-gray-400 hover:shadow-lg"
      }`}
    >
      <Link
        href={`/work/${project.slug}`}
        className={`relative aspect-video overflow-hidden ${dark ? "bg-gray-800" : "bg-gray-100"}`}
        aria-label={`Read the ${project.title} case study`}
      >
        <Image
          src={project.image}
          alt={`${project.title} website landing page`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div
          className={`absolute inset-0 transition-colors ${
            dark ? "bg-black/20 group-hover:bg-black/5" : "bg-black/0 group-hover:bg-black/5"
          }`}
        />
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white ${project.accent}`}
            >
              {project.category}
            </span>
            <span className={`text-[10px] ${dark ? "text-gray-500" : "text-gray-400"}`}>
              {project.year}
            </span>
          </div>

          <h3
            className={`mt-3 text-base font-bold leading-snug transition-colors ${
              dark ? "text-white group-hover:text-blue-400" : "text-black group-hover:text-blue-600"
            }`}
          >
            <Link href={`/work/${project.slug}`}>{project.title}</Link>
          </h3>
          <p
            className={`mt-1.5 line-clamp-2 text-sm leading-relaxed ${
              dark ? "text-gray-400" : "text-gray-500"
            }`}
          >
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                dark
                  ? "border border-gray-700 bg-gray-800 text-gray-400"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        <div
          className={`mt-auto flex items-center justify-between gap-3 border-t pt-4 ${
            dark ? "border-gray-800" : "border-gray-100"
          }`}
        >
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
              dark
                ? "text-gray-400 hover:text-white"
                : "text-gray-600 hover:text-blue-600"
            }`}
          >
            Live site
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <Link
            href={`/work/${project.slug}`}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition-colors ${
              dark
                ? "bg-white text-gray-950 hover:bg-blue-400"
                : "bg-gray-950 text-white hover:bg-blue-600"
            }`}
          >
            Learn more
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}
