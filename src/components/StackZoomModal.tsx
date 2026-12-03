import React, { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Mail, X } from "lucide-react";
import { PRACTICES, PracticeItem } from "../data/portfolio";
import { EASE_OUT_EXPO } from "./MotionPrimitives";

interface StackZoomModalProps {
  practice: PracticeItem | null;
  onSelectPractice: (item: PracticeItem) => void;
  onClose: () => void;
}

export const StackZoomModal: React.FC<StackZoomModalProps> = ({
  practice,
  onSelectPractice,
  onClose,
}) => {
  useEffect(() => {
    if (!practice) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [practice, onClose]);

  return (
    <AnimatePresence>
      {practice && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="stack-zoom-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] bg-ink/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 lg:p-10"
        >
          <motion.div
            key={practice.index}
            initial={{ opacity: 0, scale: 0.72, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.82, y: 18 }}
            transition={{
              type: "spring",
              stiffness: 290,
              damping: 26,
              mass: 0.85,
            }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-paper text-ink border-2 border-ink halftone-light shadow-[10px_10px_0px_#D92626]"
          >
            {/* Top Stack Switcher Bar */}
            <div className="sticky top-0 z-20 bg-ink text-paper px-5 sm:px-8 py-3.5 border-b-2 border-ink flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {PRACTICES.map((item) => {
                  const active = item.index === practice.index;
                  return (
                    <button
                      key={item.index}
                      type="button"
                      onClick={() => onSelectPractice(item)}
                      className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? "bg-crimson text-white border-crimson font-bold"
                          : "border-paper/25 text-paper/75 hover:text-paper hover:border-paper"
                      }`}
                    >
                      {item.index} · {item.title.split(" ")[0]}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close stack dossier"
                className="w-10 h-10 border-2 border-paper bg-ink text-paper flex items-center justify-center hover:bg-crimson hover:border-crimson transition-colors cursor-pointer shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 sm:p-10 space-y-10">
              {/* Header */}
              <div className="pb-6 border-b-2 border-ink space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className="px-2.5 py-1 text-xs font-mono font-bold uppercase tracking-widest text-white"
                    style={{ backgroundColor: practice.accent }}
                  >
                    Stack {practice.index}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-widest text-ink/70">
                    {practice.subtitle}
                  </span>
                </div>

                <h3
                  id="stack-zoom-title"
                  className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[1.0] text-ink"
                >
                  {practice.title}
                </h3>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono font-semibold text-ink/75 pt-1">
                  {practice.disciplines.map((d, dIdx) => (
                    <React.Fragment key={d}>
                      <span>{d}</span>
                      {dIdx < practice.disciplines.length - 1 && (
                        <span aria-hidden="true" className="text-crimson">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Section 1: Long-Form Technical Mastery */}
              <motion.section
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08, ease: EASE_OUT_EXPO }}
                className="space-y-4"
              >
                <div className="font-mono text-xs font-bold uppercase tracking-widest text-crimson">
                  Deep Expertise
                </div>
                <h4 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
                  {practice.masteryTitle}
                </h4>
                <div className="space-y-4 text-base leading-[1.75] text-ink/85">
                  {practice.masteryParagraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </motion.section>

              {/* Deliverables Grid */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.14, ease: EASE_OUT_EXPO }}
                className="grid sm:grid-cols-3 gap-4"
              >
                {practice.deliverables.map((del) => (
                  <div
                    key={del.title}
                    className="border-2 border-ink bg-paper p-5 space-y-2 shadow-[4px_4px_0px_#0A0A0C]"
                  >
                    <h5 className="font-display text-lg font-extrabold tracking-tight text-ink">
                      {del.title}
                    </h5>
                    <p className="text-xs leading-relaxed text-ink/80">
                      {del.detail}
                    </p>
                  </div>
                ))}
              </motion.div>

              {/* Section 2: Long-Form Why Choose Sh1n4r4 */}
              <motion.section
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2, ease: EASE_OUT_EXPO }}
                className="border-2 border-ink bg-ink text-paper p-6 sm:p-8 space-y-4 shadow-[6px_6px_0px_#D92626]"
              >
                <div className="font-mono text-xs font-bold uppercase tracking-widest text-crimson">
                  Partnership Value
                </div>
                <h4 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-paper">
                  {practice.whyChooseTitle}
                </h4>
                <div className="space-y-4 text-sm sm:text-base leading-[1.75] text-paper/85">
                  {practice.whyChooseParagraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </motion.section>

              {/* Footer Actions */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t-2 border-ink">
                <div className="flex flex-wrap items-center gap-3 pt-4">
                  <a
                    href="mailto:mitonohikari74@zohomail.com"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-crimson text-white border-2 border-ink text-xs font-bold uppercase tracking-wider hover:bg-ink hover:text-paper transition-colors whitespace-nowrap"
                  >
                    <Mail size={15} />
                    <span>Collaborate via Email</span>
                  </a>
                  <a
                    href="https://wa.me/6282135236137"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 border-2 border-ink bg-paper text-ink text-xs font-bold uppercase tracking-wider hover:bg-ink hover:text-paper transition-colors whitespace-nowrap"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="mt-4 px-5 py-3 border-2 border-ink bg-paper text-xs font-bold uppercase tracking-wider text-ink hover:bg-ink hover:text-paper transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
