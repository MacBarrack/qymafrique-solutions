import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CaseStudy } from "@/components/case-study"
import { projects, getProject } from "@/lib/projects"

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)

  if (!project) {
    return { title: "Case study not found - Qymafrique Solutions" }
  }

  return {
    title: `${project.title} Case Study - Qymafrique Solutions`,
    description: project.description,
    openGraph: {
      title: `${project.title} Case Study - Qymafrique Solutions`,
      description: project.description,
      images: [{ url: project.image }],
    },
  }
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProject(slug)

  if (!project) notFound()

  return (
    <div className="min-h-screen bg-white">
      <Header />
      {/* pt clears the fixed desktop pill nav; pb clears the fixed mobile nav */}
      <main className="pt-16 md:pt-20 pb-28 md:pb-0">
        <CaseStudy project={project} />
      </main>
      <Footer />
    </div>
  )
}
