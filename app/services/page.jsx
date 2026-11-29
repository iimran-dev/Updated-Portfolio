'use client';

import Link from "next/link";
import { motion } from "motion/react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { HowIWork } from "@/components/HowIWork";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

const SERVICES = [
  {
    id: "web-engineering",
    title: "Web & Frontend Engineering",
    description:
      "Production-ready web applications built with modern frontend architecture, responsive design, and maintainable code.",
    checklistHeader: "This is for you if:",
    points: [
      "You need a production-ready Next.js or React application",
      "You need a responsive, pixel-accurate frontend implementation",
      "Your existing codebase needs better structure or performance",
    ],
    bgColor: "bg-[#B9A5FE]",
    buttonBg: "bg-[#111111] hover:bg-[#222222] text-[#FFFFFF]",
    buttonText: "Book a meeting",
  },
  {
    id: "ux-revamp",
    title: "Website Revamp & Optimization",
    description:
      "Transforming existing websites into faster, clearer, and more polished digital experiences through UX and performance upgrades.",
    checklistHeader: "This is for you if:",
    points: [
      "Your website feels outdated, inconsistent, or slow to load",
      "You want to modernize UX without breaking current foundations",
      "You need Core Web Vitals, speed, and usability enhancements",
    ],
    bgColor: "bg-[#FDE875]",
    buttonBg: "bg-[#DF9F05] hover:bg-[#D09300] text-[#111111]",
    buttonText: "Book a meeting",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-[#F7F7F5] text-[#111111] min-h-screen selection:bg-[#111111] selection:text-[#FFFFFF]">
      <Nav />

      <main id="main-content" className="pt-24 sm:pt-28 lg:pt-32">
        <div className="max-w-[1140px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 xl:px-24">
          {/* Top Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-between pb-5 sm:pb-6 border-b border-[#DDDDD8] mb-8 sm:mb-10"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-[#555555] hover:text-[#111111] uppercase transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back to Overview</span>
            </Link>
          </motion.div>

          {/* Page Header */}
          <motion.header
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mb-10 sm:mb-14"
          >
            <h1 className="editorial-h1 text-[#111111] mb-3">
              Services &amp; Methodology
            </h1>
            <p className="text-sm sm:text-base text-[#555555] font-normal leading-relaxed">
              A structured approach to engineering thoughtful digital products, responsive interfaces, and production design architectures.
            </p>
          </motion.header>
        </div>

        {/* ========================================================================= */}
        {/* SECTION 1: HOW I WORK — SCROLLTRIGGER TITLE & DESCRIPTION SPLIT           */}
        {/* ========================================================================= */}
        <HowIWork />

        {/* ========================================================================= */}
        {/* SECTION 2: SERVICES — 2 SEPARATE CARDS                                    */}
        {/* ========================================================================= */}
        <section className="relative w-full border-t border-[#DDDDD8] bg-[#F7F7F5] py-12 sm:py-16">
          <div className="max-w-[1140px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 xl:px-24">
            {/* Header Bar */}
            <div className="pb-6 border-b border-[#DDDDD8] mb-8 sm:mb-12">
              <h2 className="editorial-h2 text-[#111111]">Services</h2>
            </div>

            {/* 2 Separate Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
              {SERVICES.map((service) => (
                <div
                  key={service.id}
                  className={`rounded-[28px] sm:rounded-[32px] p-7 sm:p-9 lg:p-10 flex flex-col justify-between border border-black/5 shadow-xs hover:shadow-md transition-shadow ${service.bgColor}`}
                >
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight mb-3">
                      {service.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#111111]/85 leading-relaxed mb-6 sm:mb-8">
                      {service.description}
                    </p>
                    <div className="w-full h-px bg-black/10 mb-6 sm:mb-8" />
                    <p className="text-xs sm:text-sm font-bold text-[#111111] uppercase tracking-wider mb-4">
                      {service.checklistHeader}
                    </p>
                    <ul className="flex flex-col gap-3.5">
                      {service.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-xs sm:text-sm text-[#111111]/90 font-medium"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#111111] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                            <Check size={11} strokeWidth={3.5} />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-8 sm:pt-10">
                    <Link
                      href="/#contact"
                      className={`inline-flex items-center justify-center rounded-full px-7 py-3.5 text-xs sm:text-sm font-semibold transition-all active:scale-95 shadow-xs hover:shadow-md ${service.buttonBg}`}
                    >
                      <span>{service.buttonText}</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BOTTOM COLLABORATION CTA                                                  */}
        {/* ========================================================================= */}
        <div className="max-w-[1140px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 xl:px-24 pb-16 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="pt-10 border-t border-[#DDDDD8] flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div>
              <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-[#777777] block mb-1">
                Collaboration
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#111111] tracking-tight">
                Ready to start a project?
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] text-[#FFFFFF] hover:bg-[#222222] text-xs sm:text-sm font-medium transition-all duration-200 shadow-2xs active:scale-95"
              >
                <span>Get in Touch</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
