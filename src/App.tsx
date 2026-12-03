import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Menu,
  X,
} from "lucide-react";
import {
  HERO_ARTWORK,
  PRACTICES,
  PRINCIPLES,
  PROJECTS,
  PracticeItem,
  ProjectItem,
} from "./data/portfolio";
import {
  EASE_OUT_EXPO,
  GalleryCursor,
  KineticHeadlineLine,
  KineticMarquee,
  RevealBlock,
  ScrollProgressBar,
} from "./components/MotionPrimitives";
import {
  KineticHeroArt,
  KineticHeroMetrics,
  KineticOrbitalSculpture,
  PosterizeSvgFilters,
  PrincipleGlyph,
} from "./components/KineticArtFrame";
import { WorkLightboxModal } from "./components/WorkLightboxModal";
import { StackZoomModal } from "./components/StackZoomModal";
import { LuminousMoonBackdrop } from "./components/LuminousMoonBackdrop";

const CATEGORIES = [
  "All",
  "Systems",
  "Networking",
  "Compilers",
  "Security",
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [selectedPractice, setSelectedPractice] =
    useState<PracticeItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else if (!selectedProject && !selectedPractice) {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen, selectedProject, selectedPractice]);

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("mitonohikari74@zohomail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = "mailto:mitonohikari74@zohomail.com";
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="relative min-h-screen bg-ink text-paper font-sans halftone-dark"
      >
        <PosterizeSvgFilters />
        <LuminousMoonBackdrop />
        <ScrollProgressBar />
        <GalleryCursor />

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="fixed inset-0 z-[80] bg-paper text-ink halftone-light flex flex-col justify-between p-6 md:hidden"
            >
              <div className="flex items-center justify-between pb-4 border-b-2 border-ink">
                <span className="font-display text-2xl font-extrabold tracking-tight">
                  Sh1n4r4
                </span>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-11 h-11 border-2 border-ink bg-paper flex items-center justify-center hover:bg-crimson hover:text-white transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="flex flex-col gap-5 my-auto">
                {[
                  { label: "About", href: "#about" },
                  { label: "Practice", href: "#practice" },
                  { label: "Works", href: "#works" },
                  { label: "Contact", href: "#contact" },
                ].map((item, idx) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + idx * 0.06, ease: EASE_OUT_EXPO }}
                    onClick={() => setIsMenuOpen(false)}
                    className="font-display text-4xl font-extrabold uppercase tracking-tight hover:text-crimson transition-colors flex items-baseline gap-4"
                  >
                    <span className="font-mono text-xs text-ink/60 tabular-figures">
                      0{idx + 1}
                    </span>
                    <span>{item.label}</span>
                  </motion.a>
                ))}
              </nav>

              <div className="pt-6 border-t-2 border-ink flex flex-col gap-3">
                <a
                  href="#contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full py-3.5 px-6 bg-ink text-paper border-2 border-ink text-center font-semibold text-sm poster-shadow-red"
                >
                  Let&apos;s Talk
                </a>
                <a
                  href="https://github.com/Sh1n4r4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono uppercase tracking-widest text-ink/70 text-center py-2"
                >
                  GitHub · @Sh1n4r4
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Morphing 3-Zone Top Bar */}
        <header className="fixed top-0 left-0 w-full z-50 flex justify-center pointer-events-none px-4 md:px-6">
          <div
            className={`pointer-events-auto w-full flex items-center justify-between gap-8 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              scrolled
                ? "mt-3 md:mt-4 max-w-4xl bg-paper text-ink py-2.5 md:py-3 px-5 md:px-6 rounded-full border-2 border-ink shadow-[5px_5px_0px_#D92626]"
                : "mt-0 max-w-7xl bg-transparent text-paper py-5 md:py-7 px-2 md:px-0 rounded-none border-2 border-transparent"
            }`}
          >
            {/* Zone 1: Single-element brand wordmark */}
            <a
              href="#top"
              className="font-display text-2xl font-extrabold tracking-tight whitespace-nowrap shrink-0 hover:text-crimson transition-colors"
            >
              Sh1n4r4
            </a>

            {/* Zone 2: 4 single-line nav links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-8"
            >
              {[
                { label: "About", href: "#about" },
                { label: "Practice", href: "#practice" },
                { label: "Works", href: "#works" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`group relative py-1 text-sm font-semibold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                    scrolled
                      ? "text-ink/80 hover:text-ink"
                      : "text-paper/80 hover:text-paper"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 bottom-0 w-full h-[2px] bg-crimson scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200 ease-out"
                  />
                </a>
              ))}
            </nav>

            {/* Zone 3: 1 primary CTA */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="#contact"
                className={`hidden md:inline-flex items-center px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors duration-200 whitespace-nowrap shrink-0 border-2 ${
                  scrolled
                    ? "rounded-full bg-ink text-paper border-ink hover:bg-crimson hover:border-crimson"
                    : "rounded-none bg-paper text-ink border-paper hover:bg-crimson hover:text-white hover:border-crimson"
                }`}
              >
                Let&apos;s Talk
              </a>

              <button
                type="button"
                aria-label="Open navigation menu"
                onClick={() => setIsMenuOpen(true)}
                className={`md:hidden w-11 h-11 border-2 flex items-center justify-center transition-colors cursor-pointer ${
                  scrolled
                    ? "rounded-full border-ink text-ink hover:bg-ink hover:text-paper"
                    : "border-paper text-paper hover:bg-paper hover:text-ink"
                }`}
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </header>

        <main className="relative z-10">
          {/* Hero Section */}
          <section className="max-w-7xl mx-auto px-6 pt-28 pb-16 lg:pt-36 lg:pb-24">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              {/* Left Column */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-10 py-2">
                <div className="space-y-8">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                    className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono uppercase tracking-widest text-paper/75"
                  >
                    <span className="text-crimson font-semibold">
                      The-HolyC-Foundation
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>UI &amp; Systems Engineer</span>
                    <span aria-hidden="true">·</span>
                    <span>Edition 2026</span>
                  </motion.div>

                  <h1 className="font-display text-[clamp(2.85rem,6vw,5.25rem)] leading-[0.95] tracking-[-0.04em] font-extrabold uppercase text-paper [text-wrap:balance]">
                    <KineticHeadlineLine delay={0.05}>
                      Building digital
                    </KineticHeadlineLine>
                    <KineticHeadlineLine delay={0.14}>
                      <span className="inline-block bg-paper text-ink px-2 mr-2">
                        experiences
                      </span>
                      that
                    </KineticHeadlineLine>
                    <KineticHeadlineLine delay={0.23}>
                      hit like <span className="text-crimson">print.</span>
                    </KineticHeadlineLine>
                  </h1>

                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.34, ease: EASE_OUT_EXPO }}
                    className="text-base sm:text-lg text-paper/80 leading-relaxed max-w-xl"
                  >
                    I craft high-contrast kinetic interfaces and sovereign
                    low-level systems—uniting posterized visual clarity, bold
                    typography, and bare-metal speed.
                  </motion.p>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.42, ease: EASE_OUT_EXPO }}
                  className="flex flex-wrap items-center gap-4"
                >
                  <a
                    href="#works"
                    className="group inline-flex items-center gap-3 px-7 py-3.5 bg-crimson text-white border-2 border-paper text-sm font-bold uppercase tracking-wider hover:bg-paper hover:text-ink transition-colors duration-200 poster-shadow-paper whitespace-nowrap shrink-0"
                  >
                    <span>View Selected Works</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </a>
                  <a
                    href="#about"
                    className="inline-flex items-center px-6 py-3.5 border-2 border-paper text-sm font-bold uppercase tracking-wider text-paper hover:bg-paper hover:text-ink transition-colors duration-200 whitespace-nowrap shrink-0"
                  >
                    My Process
                  </a>
                </motion.div>
              </div>

              {/* Right Column: Interactive Posterize/Threshold Portrait */}
              <div className="lg:col-span-5">
                <KineticHeroArt
                  src={HERO_ARTWORK.src}
                  fallbackSrc={HERO_ARTWORK.fallbackSrc}
                  alt={HERO_ARTWORK.alt}
                />
              </div>
            </div>

            {/* Animated 2-Column Metric Strip */}
            <KineticHeroMetrics />
          </section>

          {/* Animated Screenprint Marquee */}
          <KineticMarquee />

          {/* About & Principles — High-Contrast Paper Canvas */}
          <section
            id="about"
            className="bg-paper text-ink halftone-light py-24 lg:py-32 border-b-2 border-ink"
          >
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <RevealBlock className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
                <div className="font-mono text-xs font-bold uppercase tracking-widest text-crimson">
                  01 · Philosophy
                </div>
                <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-[-0.03em] leading-[1.0] [text-wrap:balance]">
                  Stark visual contrast meets bare-metal code.
                </h2>
                <p className="text-base leading-relaxed text-ink/80 max-w-prose">
                  With over five years bridging systems engineering and modern
                  interface craft, I strip away visual noise to leave pure
                  signal—sharp typography, quantized color bands, and zero-bloat
                  sovereign software.
                </p>

                <KineticOrbitalSculpture />
              </RevealBlock>

              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
                {PRINCIPLES.map((item, idx) => (
                  <RevealBlock key={item.index} delay={0.07 * idx}>
                    <motion.div
                      whileHover={{ x: -3, y: -3 }}
                      transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                      className="group relative overflow-hidden h-full border-2 border-ink bg-paper p-8 flex flex-col justify-between gap-10 poster-shadow-ink transition-transform"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span className="font-mono text-xs font-bold text-crimson tracking-widest tabular-figures">
                            {item.index}
                          </span>
                          <div className="text-xs font-mono uppercase tracking-wider text-ink/70 mt-1">
                            {item.tag}
                          </div>
                        </div>
                        <PrincipleGlyph
                          shape={item.shape}
                          accent={item.accent}
                        />
                      </div>

                      <div className="space-y-2.5">
                        <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-ink/80">
                          {item.description}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: item.accent }}
                        className="absolute bottom-0 left-0 w-full h-[3px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out"
                      />
                    </motion.div>
                  </RevealBlock>
                ))}
              </div>
            </div>
          </section>

          {/* Practice & Disciplines — Interactive Zoom Stack Cards */}
          <section
            id="practice"
            className="text-paper py-24 lg:py-32 border-b-2 border-paper/20"
          >
            <div className="max-w-7xl mx-auto px-6 space-y-14">
              <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-3 max-w-2xl">
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-crimson">
                    02 · Practice
                  </div>
                  <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-[-0.03em] leading-[1.0] [text-wrap:balance]">
                    Capabilities across the{" "}
                    <button
                      type="button"
                      onClick={() => setSelectedPractice(PRACTICES[0])}
                      className="inline-block bg-crimson text-white px-2.5 hover:bg-paper hover:text-ink transition-colors cursor-pointer"
                    >
                      stack.
                    </button>
                  </h2>
                </div>
                <p className="text-sm text-paper/75 max-w-sm leading-relaxed">
                  Click any stack card below to zoom into why I excel in each
                  discipline and how we build together.
                </p>
              </RevealBlock>

              <div className="grid md:grid-cols-3 gap-6">
                {PRACTICES.map((practice, idx) => (
                  <RevealBlock key={practice.index} delay={0.08 * idx}>
                    <motion.button
                      type="button"
                      onClick={() => setSelectedPractice(practice)}
                      whileHover={{ x: -3, y: -3, scale: 1.015 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                      className="text-left w-full group relative overflow-hidden h-full border-2 border-paper bg-ink p-8 flex flex-col justify-between gap-10 poster-shadow-red transition-transform cursor-pointer"
                    >
                      <div className="space-y-5 w-full">
                        <div className="flex items-center justify-between gap-4">
                          <span className="font-mono text-xs font-bold tracking-widest text-paper/70 tabular-figures">
                            {practice.index}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-paper/75 group-hover:text-crimson transition-colors">
                            <span>Inspect</span>
                            <ArrowUpRight
                              size={14}
                              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </span>
                        </div>

                        <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-paper group-hover:text-crimson transition-colors">
                          {practice.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-paper/75">
                          {practice.description}
                        </p>
                      </div>

                      <div className="w-full pt-5 border-t border-paper/20 text-xs font-mono text-paper/80">
                        {practice.disciplines.map((d, dIdx) => (
                          <React.Fragment key={d}>
                            <span>{d}</span>
                            {dIdx < practice.disciplines.length - 1 && (
                              <span
                                aria-hidden="true"
                                className="mx-2 text-crimson"
                              >
                                ·
                              </span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>

                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: practice.accent }}
                        className="absolute bottom-0 left-0 w-full h-[3px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out"
                      />
                    </motion.button>
                  </RevealBlock>
                ))}
              </div>
            </div>
          </section>

          {/* Selected Works — Pure Typographic & Orbital Cards (No Images) */}
          <section
            id="works"
            className="bg-paper text-ink halftone-light py-24 lg:py-32 border-b-2 border-ink"
          >
            <div className="max-w-7xl mx-auto px-6">
              <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b-2 border-ink">
                <div className="space-y-3">
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-crimson">
                    03 · Selected Works
                  </div>
                  <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-[-0.03em] [text-wrap:balance]">
                    Featured Projects.
                  </h2>
                </div>

                {/* Interactive Filter Controls */}
                <div
                  role="tablist"
                  aria-label="Filter projects by category"
                  className="flex flex-wrap items-center gap-1 p-1 border-2 border-ink bg-paper self-start lg:self-auto"
                >
                  {CATEGORIES.map((category) => {
                    const active = activeFilter === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveFilter(category)}
                        className={`relative px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? "text-paper font-bold"
                            : "text-ink/75 hover:text-ink"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="activeWorkFilter"
                            transition={{
                              type: "spring",
                              stiffness: 400,
                              damping: 32,
                            }}
                            className="absolute inset-0 bg-ink"
                          />
                        )}
                        <span className="relative z-10">{category}</span>
                      </button>
                    );
                  })}
                </div>
              </RevealBlock>

              <motion.div layout className="mt-12 grid md:grid-cols-2 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project, idx) => (
                    <motion.article
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      whileHover={{ x: -3, y: -3 }}
                      transition={{
                        duration: 0.4,
                        delay: idx * 0.05,
                        ease: EASE_OUT_EXPO,
                      }}
                      className="group relative overflow-hidden border-2 border-ink bg-paper p-8 flex flex-col justify-between gap-8 poster-shadow-ink transition-transform"
                    >
                      <div className="space-y-5">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-ink/75 tabular-figures">
                            <span style={{ color: project.accentColor }}>
                              {project.index}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{project.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.year}</span>
                          </div>

                          <span
                            aria-hidden="true"
                            className="w-3.5 h-3.5 border border-ink shrink-0"
                            style={{ backgroundColor: project.accentColor }}
                          />
                        </div>

                        <div className="space-y-3">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="text-left font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-ink group-hover:text-crimson transition-colors cursor-pointer"
                          >
                            {project.title}
                          </button>
                          <p className="text-sm text-ink/80 leading-relaxed">
                            {project.summary}
                          </p>
                        </div>
                      </div>

                      <div className="pt-5 border-t-2 border-ink flex items-center justify-between gap-4">
                        <span className="text-xs font-mono font-medium text-ink/75 truncate">
                          {project.stack}
                        </span>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="px-4 py-2 border-2 border-ink bg-paper text-xs font-bold uppercase tracking-wider text-ink hover:bg-ink hover:text-paper transition-colors whitespace-nowrap cursor-pointer"
                          >
                            Details
                          </button>
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.title} repository`}
                            className="w-10 h-10 shrink-0 border-2 border-ink bg-paper flex items-center justify-center text-ink hover:bg-crimson hover:text-white hover:border-crimson transition-colors"
                          >
                            <ArrowUpRight size={17} />
                          </a>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: project.accentColor }}
                        className="absolute bottom-0 left-0 w-full h-[3px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out"
                      />
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </section>

          {/* Contact Finale */}
          <section id="contact" className="max-w-7xl mx-auto px-6 py-24 lg:py-32">
            <RevealBlock className="relative overflow-hidden border-2 border-paper bg-crimson text-white p-8 sm:p-14 lg:p-20 shadow-[8px_8px_0px_#F4F0E8]">
              {/* Hard-Edge Posterize Geometric Rings */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute right-14 top-1/2 -translate-y-1/2 w-64 h-64 pointer-events-none"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 24,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 rounded-full border-2 border-white/40 border-dashed"
                />
                <motion.div
                  animate={{ y: [-10, 10, -10] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute top-6 right-8 w-24 h-24 rounded-full bg-ink border-2 border-paper"
                />
                <motion.div
                  animate={{ x: [-8, 8, -8] }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-8 left-6 w-24 h-24 bg-paper border-2 border-ink"
                />
              </div>

              <div className="relative z-10 max-w-2xl space-y-8">
                <div className="font-mono text-xs font-bold uppercase tracking-widest text-paper">
                  04 · Contact
                </div>

                <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-white [text-wrap:balance]">
                  Have an ambitious project in mind?
                </h2>

                <p className="text-base text-white/90 leading-relaxed max-w-lg">
                  Available for interactive front-end direction, custom web
                  experiences, and sovereign systems engineering.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="mailto:mitonohikari74@zohomail.com"
                    className="inline-flex items-center gap-3 px-7 py-4 bg-ink text-paper border-2 border-ink text-sm font-bold uppercase tracking-wider hover:bg-paper hover:text-ink transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail size={17} />
                    <span>Start a Conversation</span>
                  </a>

                  <a
                    href="https://wa.me/6282135236137"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-4 bg-paper text-ink border-2 border-ink text-sm font-bold uppercase tracking-wider hover:bg-ink hover:text-paper transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight size={16} />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 px-5 py-4 border-2 border-white text-white text-xs font-mono font-bold uppercase tracking-wider hover:bg-white hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={15} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={15} />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </RevealBlock>
          </section>
        </main>

        {/* Footer */}
        <footer className="relative z-10 border-t-2 border-paper/20 bg-ink text-paper">
          <div className="max-w-7xl mx-auto px-6 py-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
            <div className="space-y-3">
              <div className="font-display text-2xl font-extrabold tracking-tight text-paper">
                Sh1n4r4
              </div>
              <p className="text-sm text-paper/70 leading-relaxed max-w-xs">
                Founder of The-HolyC-Foundation. Designing kinetic web
                experiences and sovereign systems.
              </p>
            </div>

            <div className="space-y-4">
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-crimson">
                Navigation
              </div>
              <ul className="space-y-2.5 text-sm text-paper/85">
                <li>
                  <a href="#about" className="hover:text-crimson transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#practice" className="hover:text-crimson transition-colors">
                    Practice
                  </a>
                </li>
                <li>
                  <a href="#works" className="hover:text-crimson transition-colors">
                    Works
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-crimson transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-crimson">
                Connect
              </div>
              <ul className="space-y-2.5 text-sm text-paper/85">
                <li>
                  <a
                    href="https://github.com/Sh1n4r4"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-crimson transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>GitHub · @Sh1n4r4</span>
                    <ArrowUpRight size={14} />
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:mitonohikari74@zohomail.com"
                    className="hover:text-crimson transition-colors"
                  >
                    mitonohikari74@zohomail.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/6282135236137"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-crimson transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight size={14} />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-paper/15">
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-paper/65">
              <span>© 2026 Sh1n4r4 · The-HolyC-Foundation</span>
              <span>Cimahi, Indonesia</span>
            </div>
          </div>
        </footer>

        <WorkLightboxModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <StackZoomModal
          practice={selectedPractice}
          onSelectPractice={(item) => setSelectedPractice(item)}
          onClose={() => setSelectedPractice(null)}
        />
      </div>
    </MotionConfig>
  );
};

export default App;
