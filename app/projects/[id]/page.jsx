import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

function normalizeSrc(src) {
  if (!src) return "";
  return src.startsWith("/public/") ? src.replace("/public/", "/") : src;
}

export default async function ProjectDetailPage({ params }) {
  const resolvedParams = await params;
  const projectId = resolvedParams?.id;
  const currentIndex = projects.findIndex((p) => p.id === projectId);
  const project = projects[currentIndex];

  if (!project) {
    return notFound();
  }

  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#111111] selection:bg-[#111111] selection:text-[#FFFFFF] font-sans">
      <Nav />

      <main id="main-content" className="pt-28 sm:pt-36 lg:pt-40 pb-20 sm:pb-28">
        <div className="max-w-[1140px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 xl:px-24">

          {/* Top Breadcrumb Bar */}
          <div className="flex items-center justify-between pb-6 sm:pb-8 border-b border-[#DDDDD8] mb-10 sm:mb-14">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#555555] hover:text-[#111111] transition-colors group"
            >
              <ArrowLeft
                size={14}
                className="group-hover:-translate-x-1 transition-transform duration-200"
              />
              <span>Back to All Work</span>
            </Link>

            <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#666666]">
              {project.category}
            </span>
          </div>

          {/* ========================================================================= */}
          {/* 01 — HERO HEADER: Streamlined, Editorial & Focused                       */}
          {/* ========================================================================= */}
          <header className="mb-10 sm:mb-14">
            <div className="max-w-3xl space-y-4">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111111] leading-[1.08]">
                {project.title}
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-[#555555] font-normal leading-relaxed max-w-2xl">
                {project.shortDescription}
              </p>
            </div>

            {/* Unified Metadata Strip: Role, Timeline, Status & Direct Live CTA */}
            <div className="mt-8 pt-6 border-t border-[#DDDDD8] flex flex-wrap items-center justify-between gap-y-4 gap-x-8">
              <div className="flex flex-wrap items-center gap-6 sm:gap-10">
                <div>
                  <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#777777] block mb-0.5">
                    Role
                  </span>
                  <p className="text-xs sm:text-sm font-medium text-[#111111]">
                    {project.role}
                  </p>
                </div>

                <div>
                  <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#777777] block mb-0.5">
                    Timeline
                  </span>
                  <p className="text-xs sm:text-sm font-medium text-[#111111]">
                    {project.year}
                  </p>
                </div>

                <div>
                  <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#777777] block mb-0.5">
                    Status
                  </span>
                  <p className="text-xs sm:text-sm font-medium text-[#111111]">
                    {project.status}
                  </p>
                </div>
              </div>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111111] text-[#FFFFFF] hover:bg-[#222222] text-xs sm:text-sm font-medium transition-all duration-200 shadow-2xs hover:shadow-xs shrink-0"
                >
                  <span>Visit Live Project</span>
                  <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </header>

          {/* ========================================================================= */}
          {/* 02 — HERO VISUAL: Clean Showcase (Uncropped Natural Aspect Ratio)         */}
          {/* ========================================================================= */}
          {project.images && project.images.length > 0 && (
            <div className="space-y-8 sm:space-y-12 mb-14 sm:mb-20">
              {project.images.map((image, idx) => (
                <figure key={idx}>
                  <div className="w-full rounded-2xl overflow-hidden border border-[#DDDDD8] bg-[#FFFFFF] shadow-xs">
                    <Image
                      src={normalizeSrc(image.src)}
                      alt={image.alt}
                      width={1140}
                      height={760}
                      priority={idx === 0}
                      sizes="(max-width: 1200px) 100vw, 1140px"
                      className="w-full h-auto block"
                    />
                  </div>
                  {image.caption && (
                    <figcaption className="text-right text-[11px] sm:text-xs text-[#777777] font-normal pt-2.5 px-1">
                      {image.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}

          {/* ========================================================================= */}
          {/* 03 — EDITORIAL NARRATIVE & CONTEXT: Asymmetric 2-Column Layout            */}
          {/* ========================================================================= */}
          <section className="border-t border-[#DDDDD8] py-12 sm:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">

              {/* Main Narrative Column */}
              <div className="lg:col-span-7 space-y-4">
                <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#777777] block">
                  Project Context
                </span>
                <p className="text-base sm:text-lg text-[#222222] font-normal leading-relaxed">
                  {project.overview}
                </p>
              </div>

              {/* Supporting Challenge & Objective Card */}
              {(project.problemStatement || project.objective) && (
                <div className="lg:col-span-5 bg-[#FFFFFF] rounded-2xl border border-[#DDDDD8] p-6 sm:p-7 space-y-5 shadow-2xs">
                  {project.problemStatement && (
                    <div className="space-y-1.5">
                      <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#777777] block">
                        The Challenge
                      </span>
                      <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                        {project.problemStatement}
                      </p>
                    </div>
                  )}

                  {project.problemStatement && project.objective && (
                    <div className="border-t border-[#EAEAE5]" />
                  )}

                  {project.objective && (
                    <div className="space-y-1.5">
                      <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#777777] block">
                        The Objective
                      </span>
                      <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                        {project.objective}
                      </p>
                    </div>
                  )}
                </div>
              )}

            </div>
          </section>

          {/* ========================================================================= */}
          {/* 04 — IMPACT & TECH STACK: Balanced Minimalist Bento                       */}
          {/* ========================================================================= */}
          <section className="border-t border-[#DDDDD8] py-12 sm:py-16">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-stretch">

              {/* Metric & Outcome Card */}
              {project.outcome && (
                <div className="md:col-span-6 bg-[#FFFFFF] rounded-2xl border border-[#DDDDD8] p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-2xs">
                  <div>
                    <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#777777] block mb-3">
                      Outcome & Impact
                    </span>
                    {project.outcome.metric && (
                      <div className="mb-2">
                        <div className="text-4xl sm:text-5xl font-light text-[#111111] tracking-tight">
                          {project.outcome.metric}
                        </div>
                        {project.outcome.metricLabel && (
                          <span className="text-xs font-mono uppercase tracking-wider text-[#666666] block mt-1">
                            {project.outcome.metricLabel}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-[#555555] leading-relaxed border-t border-[#EAEAE5] pt-4">
                    {project.outcome.description}
                  </p>
                </div>
              )}

              {/* Technologies & Key Capabilities */}
              <div className={`${project.outcome ? "md:col-span-6" : "md:col-span-12"} bg-[#FFFFFF] rounded-2xl border border-[#DDDDD8] p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-2xs`}>
                <div>
                  <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#777777] block mb-4">
                    Technologies & Architecture
                  </span>

                  {/* Clean Pill Badges */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies?.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#F7F7F5] border border-[#DDDDD8] text-xs font-medium text-[#222222]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Highlights */}
                {project.deliverables && project.deliverables.length > 0 && (
                  <div className="border-t border-[#EAEAE5] pt-4 space-y-2">
                    <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#777777] block mb-2">
                      Key Highlights
                    </span>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#555555]">
                      {project.deliverables.slice(0, 3).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-[#111111] select-none font-bold">·</span>
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

            </div>
          </section>

          {/* ========================================================================= */}
          {/* 05 — CASE STUDY NAVIGATION (BETWEEN PROJECTS)                             */}
          {/* ========================================================================= */}
          <nav aria-label="Project Navigation" className="border-t border-[#DDDDD8] pt-10 sm:pt-14">
            <div className="grid grid-cols-2 sm:grid-cols-3 items-center gap-4">

              {/* Previous Project */}
              <div className="flex justify-start">
                {prevProject ? (
                  <Link
                    href={`/projects/${prevProject.id}`}
                    className="group inline-flex items-center gap-3 text-left"
                  >
                    <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#DDDDD8] bg-[#FFFFFF] group-hover:border-[#111111] group-hover:bg-[#111111] text-[#555555] group-hover:text-[#FFFFFF] transition-all duration-200 flex items-center justify-center shrink-0 shadow-2xs">
                      <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform duration-200" />
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#777777] leading-none mb-1">
                        Previous
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[#111111] group-hover:text-[#555555] transition-colors truncate max-w-[110px] sm:max-w-[160px] md:max-w-xs leading-snug">
                        {prevProject.title}
                      </span>
                    </div>
                  </Link>
                ) : (
                  <div aria-hidden="true" />
                )}
              </div>

              {/* Center: All Work */}
              <div className="hidden sm:flex justify-center">
                <Link
                  href="/work"
                  className="inline-flex items-center px-4 py-2 rounded-full border border-[#DDDDD8] bg-[#FFFFFF] hover:border-[#111111] text-xs font-mono uppercase tracking-widest text-[#555555] hover:text-[#111111] transition-all duration-200 shadow-2xs"
                >
                  All Work
                </Link>
              </div>

              {/* Next Project */}
              <div className="flex justify-end">
                {nextProject ? (
                  <Link
                    href={`/projects/${nextProject.id}`}
                    className="group inline-flex items-center gap-3 text-right"
                  >
                    <div className="flex flex-col items-end min-w-0">
                      <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#777777] leading-none mb-1">
                        Next
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[#111111] group-hover:text-[#555555] transition-colors truncate max-w-[110px] sm:max-w-[160px] md:max-w-xs leading-snug">
                        {nextProject.title}
                      </span>
                    </div>
                    <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#DDDDD8] bg-[#FFFFFF] group-hover:border-[#111111] group-hover:bg-[#111111] text-[#555555] group-hover:text-[#FFFFFF] transition-all duration-200 flex items-center justify-center shrink-0 shadow-2xs">
                      <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform duration-200" />
                    </span>
                  </Link>
                ) : (
                  <div aria-hidden="true" />
                )}
              </div>

            </div>
          </nav>

        </div>
      </main>

      <Footer />
    </div>
  );
}
