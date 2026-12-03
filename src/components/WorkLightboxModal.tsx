import React, { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { ProjectItem } from "../data/portfolio";
import { EASE_OUT_EXPO } from "./MotionPrimitives";

interface WorkLightboxModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const WorkLightboxModal: React.FC<WorkLightboxModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-ink/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 lg:p-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="bg-paper text-ink border-2 border-ink poster-shadow-red w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 sm:p-10 halftone-light"
          >
            <div className="flex items-start justify-between gap-6 pb-6 border-b-2 border-ink">
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="w-4 h-12 shrink-0 border-2 border-ink"
                  style={{ backgroundColor: project.accentColor }}
                />
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-crimson mb-1 tabular-figures">
                    {project.index} · {project.category} · {project.year}
                  </p>
                  <h3
                    id="modal-project-title"
                    className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ink"
                  >
                    {project.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="w-11 h-11 shrink-0 border-2 border-ink bg-paper flex items-center justify-center text-ink hover:bg-ink hover:text-paper transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="py-6 space-y-4">
              <p className="text-base font-medium leading-relaxed text-ink">
                {project.summary}
              </p>
              <p className="text-sm leading-relaxed text-ink/80">
                {project.architectureNote}
              </p>
              <p className="font-mono text-xs font-medium text-ink/70 pt-1">
                {project.stack}
              </p>
            </div>

            <dl className="grid grid-cols-3 gap-4 py-5 border-y-2 border-ink">
              {project.specs.map((spec) => (
                <div key={spec.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink/70">
                    {spec.label}
                  </dt>
                  <dd className="mt-1 font-display text-lg font-extrabold text-ink tabular-figures">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="mt-6 space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="text-sm text-ink/90 flex items-start gap-3"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 w-2 h-2 shrink-0 border border-ink"
                    style={{ backgroundColor: project.accentColor }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-8 flex flex-wrap items-center justify-between gap-4">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-ink text-paper border-2 border-ink text-sm font-semibold hover:bg-crimson hover:border-crimson transition-colors whitespace-nowrap shrink-0"
              >
                Open Repository
                <ArrowUpRight size={16} />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 border-2 border-ink bg-paper text-sm font-semibold text-ink hover:bg-ink hover:text-paper transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
