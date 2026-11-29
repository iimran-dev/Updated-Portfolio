'use client';

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const STEPS = [
  {
    title: "Understand",
    description:
      "Good products are not built on instinct alone. I research your market, competitors, and user friction points so every technical recommendation is backed by evidence, not guesswork. The result is clearer direction, more confident decisions, and less risk before development begins.",
  },
  {
    title: "Define",
    description:
      "Establishing technical architecture, design tokens, information hierarchy, and success metrics that align engineering velocity directly with product goals. Sharper priorities, clear specifications, and fewer unnecessary iterations.",
  },
  {
    title: "Design",
    description:
      "High-fidelity interactive prototyping, typographic systems, and micro-interactions designed with craft, clarity, and WCAG AA accessibility by default. Usable React prototypes eliminate guesswork between design and production.",
  },
  {
    title: "Build",
    description:
      "Writing clean, modular Next.js/React and TypeScript with strict performance targets, zero layout shifts, optimized hydration, and maintainable state models that scale effortlessly as your product grows.",
  },
  {
    title: "Refine",
    description:
      "Usability auditing, Core Web Vitals optimization, animation tuning, and production deployment with continuous telemetry, documentation, and seamless developer handoff for long-term maintainability.",
  },
];

export function HowIWork() {
  const containerRef = useRef(null);
  const pinnedRef = useRef(null);
  const cardsRef = useRef([]);

  useGSAP(
    () => {
      if (!containerRef.current || !pinnedRef.current) return;

      const cards = cardsRef.current.filter(Boolean);
      const totalSteps = cards.length;

      const mm = gsap.matchMedia();

      // Mobile viewport: swift, comfortable scroll with minimal thumb fatigue
      mm.add("(max-width: 767px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: () => `+=${totalSteps * 35}%`,
            pin: pinnedRef.current,
            scrub: 0.4,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        cards.forEach((card, i) => {
          if (i > 0) {
            tl.to(
              cards[i - 1],
              {
                opacity: 0,
                y: -14,
                filter: "blur(4px)",
                autoAlpha: 0,
                duration: 0.5,
                ease: "power2.inOut",
              },
              `step-${i}`
            );

            tl.fromTo(
              card,
              {
                opacity: 0,
                y: 14,
                filter: "blur(4px)",
                autoAlpha: 0,
              },
              {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                autoAlpha: 1,
                duration: 0.5,
                ease: "power2.inOut",
              },
              `step-${i}`
            );
          }

          // Shorter, comfortable reading hold window before next transition
          tl.to({}, { duration: 0.25 });
        });
      });

      // Desktop & Tablet viewport: smooth and fluid pacing without dragging
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: () => `+=${totalSteps * 50}%`,
            pin: pinnedRef.current,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        cards.forEach((card, i) => {
          if (i > 0) {
            tl.to(
              cards[i - 1],
              {
                opacity: 0,
                y: -18,
                filter: "blur(4px)",
                autoAlpha: 0,
                duration: 0.6,
                ease: "power2.inOut",
              },
              `step-${i}`
            );

            tl.fromTo(
              card,
              {
                opacity: 0,
                y: 18,
                filter: "blur(4px)",
                autoAlpha: 0,
              },
              {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                autoAlpha: 1,
                duration: 0.6,
                ease: "power2.inOut",
              },
              `step-${i}`
            );
          }

          // Balanced reading pause between steps
          tl.to({}, { duration: 0.3 });
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="how-i-work"
      ref={containerRef}
      className="relative w-full border-t border-[#DDDDD8] bg-[#F7F7F5]"
    >
      {/* Pinned Viewport Container */}
      <div
        ref={pinnedRef}
        className="relative h-[100dvh] w-full flex flex-col justify-center px-6 sm:px-10 md:px-14 lg:px-20 xl:px-24 max-w-[1140px] mx-auto overflow-hidden select-none"
      >
        {/* Subtle Top Anchor Header */}
        <div className="absolute top-8 sm:top-12 left-6 sm:left-10 md:left-14 lg:left-20 xl:left-24 right-6 sm:right-10 md:right-14 lg:right-20 xl:right-24 pb-4 sm:pb-6 border-b border-[#DDDDD8]">
          <h2 className="text-base sm:text-xl font-semibold tracking-tight text-[#111111]">
            How I Work
          </h2>
        </div>

        {/* Minimal Stacked Cards: Title on Left, Description on Right */}
        <div className="relative w-full min-h-[220px] sm:min-h-[240px] md:min-h-[260px]">
          {STEPS.map((step, idx) => (
            <div
              key={step.title}
              ref={(el) => (cardsRef.current[idx] = el)}
              className="absolute inset-0 w-full flex flex-col justify-center"
              style={{
                opacity: idx === 0 ? 1 : 0,
                visibility: idx === 0 ? "visible" : "hidden",
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 lg:gap-16 items-start md:items-center">
                {/* Left Side: Bold Title */}
                <div className="md:col-span-5 text-left">
                  <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#111111] leading-[1.08]">
                    {step.title}
                  </h3>
                </div>

                {/* Right Side: Description */}
                <div className="md:col-span-7 text-left">
                  <p className="text-base sm:text-lg md:text-xl text-[#555555] font-normal leading-relaxed max-w-xl">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowIWork;
