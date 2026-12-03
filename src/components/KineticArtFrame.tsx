import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { EASE_OUT_EXPO } from "./MotionPrimitives";

interface KineticOrbitEmblemProps {
  accent?: string;
  size?: number;
  reverse?: boolean;
  darkInk?: boolean;
}

export const KineticOrbitEmblem: React.FC<KineticOrbitEmblemProps> = ({
  accent = "#D92626",
  size = 52,
  reverse = false,
  darkInk = false,
}) => {
  const strokeColor = darkInk ? "#0A0A0C" : "#F4F0E8";

  return (
    <div
      aria-hidden="true"
      style={{ width: size, height: size }}
      className="relative shrink-0 flex items-center justify-center"
    >
      {/* Outer dashed rotating orbit */}
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        className="absolute inset-0 w-full h-full"
        animate={{ rotate: reverse ? -360 : 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="32"
          cy="32"
          r="27"
          stroke={strokeColor}
          strokeOpacity={0.35}
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        <rect
          x="28"
          y="1"
          width="8"
          height="8"
          fill={accent}
          stroke={strokeColor}
          strokeWidth="1.5"
        />
      </motion.svg>

      {/* Inner counter-rotating orbit */}
      <motion.div
        animate={{ rotate: reverse ? 360 : -360 }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
        style={{ borderColor: accent }}
        className="w-[54%] h-[54%] rounded-full border-2 flex items-center justify-center relative"
      >
        <span
          style={{ backgroundColor: accent }}
          className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 border border-ink"
        />
      </motion.div>

      {/* Pulsing hard-threshold core */}
      <motion.span
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ backgroundColor: strokeColor }}
        className="absolute w-2.5 h-2.5"
      />
    </div>
  );
};

export const PrincipleGlyph: React.FC<{
  shape: "circle" | "square" | "triangle" | "bars";
  accent: string;
}> = ({ shape, accent }) => {
  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 42 42"
      fill="none"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-300 group-hover:scale-110"
    >
      {shape === "circle" && (
        <>
          <circle cx="21" cy="21" r="17" stroke="#0A0A0C" strokeWidth="2" />
          <circle cx="24" cy="18" r="8" fill={accent} stroke="#0A0A0C" strokeWidth="1.5" />
        </>
      )}
      {shape === "bars" && (
        <>
          <rect x="6" y="10" width="8" height="24" fill="#0A0A0C" />
          <rect x="17" y="6" width="8" height="28" fill={accent} stroke="#0A0A0C" strokeWidth="1.5" />
          <rect x="28" y="14" width="8" height="20" stroke="#0A0A0C" strokeWidth="2" />
        </>
      )}
      {shape === "triangle" && (
        <>
          <polygon points="21,5 37,35 5,35" stroke="#0A0A0C" strokeWidth="2" />
          <polygon points="21,16 29,35 13,35" fill={accent} stroke="#0A0A0C" strokeWidth="1.5" />
        </>
      )}
      {shape === "square" && (
        <>
          <rect x="6" y="6" width="24" height="24" stroke="#0A0A0C" strokeWidth="2" />
          <rect x="16" y="16" width="18" height="18" fill={accent} stroke="#0A0A0C" strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
};

export type ToneMode = "posterize" | "threshold" | "original";

export const PosterizeSvgFilters: React.FC = () => (
  <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
    <defs>
      {/* 4-Tone Screenprint Posterize: Ink Black -> Cobalt -> Crimson -> Poster Paper */}
      <filter id="posterize-4tone" colorInterpolationFilters="sRGB">
        <feColorMatrix
          type="matrix"
          values="0.2126 0.7152 0.0722 0 0
                  0.2126 0.7152 0.0722 0 0
                  0.2126 0.7152 0.0722 0 0
                  0      0      0      1 0"
        />
        <feComponentTransfer>
          <feFuncR type="discrete" tableValues="0.04 0.12 0.85 0.96" />
          <feFuncG type="discrete" tableValues="0.04 0.25 0.15 0.94" />
          <feFuncB type="discrete" tableValues="0.05 0.69 0.15 0.91" />
        </feComponentTransfer>
      </filter>

      {/* Pure 2-Tone Hard Threshold: Ink Black vs Poster Paper */}
      <filter id="threshold-2tone" colorInterpolationFilters="sRGB">
        <feColorMatrix
          type="matrix"
          values="0.2126 0.7152 0.0722 0 0
                  0.2126 0.7152 0.0722 0 0
                  0.2126 0.7152 0.0722 0 0
                  0      0      0      1 0"
        />
        <feComponentTransfer>
          <feFuncR type="discrete" tableValues="0.04 0.04 0.96 0.96" />
          <feFuncG type="discrete" tableValues="0.04 0.04 0.94 0.94" />
          <feFuncB type="discrete" tableValues="0.05 0.05 0.91 0.91" />
        </feComponentTransfer>
      </filter>
    </defs>
  </svg>
);

export const KineticHeroArt: React.FC<{
  src: string;
  fallbackSrc?: string;
  alt: string;
}> = ({ src, fallbackSrc, alt }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [imgSrc, setImgSrc] = useState(src);
  const [toneMode, setToneMode] = useState<ToneMode>("posterize");

  const { scrollY } = useScroll();
  const scrollParallax = useTransform(scrollY, [0, 700], [0, 38]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 180,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 180,
    damping: 26,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const filterStyle =
    toneMode === "posterize"
      ? { filter: "url(#posterize-4tone) contrast(1.12)" }
      : toneMode === "threshold"
      ? { filter: "url(#threshold-2tone) contrast(1.18)" }
      : { filter: "contrast(1.15) saturate(1.1)" };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ y: scrollParallax, perspective: 1000 }}
      initial={{ opacity: 0, scale: 0.95, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.16, ease: EASE_OUT_EXPO }}
      className="group relative h-full min-h-[400px] lg:min-h-[520px] flex flex-col gap-3"
    >
      <motion.div
        style={{ rotateX, rotateY }}
        className="relative flex-1 w-full overflow-hidden border-2 border-paper bg-paper poster-shadow-red"
      >
        <motion.img
          src={imgSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          style={filterStyle}
          onError={() => {
            if (fallbackSrc && imgSrc !== fallbackSrc) {
              setImgSrc(fallbackSrc);
            }
          }}
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: EASE_OUT_EXPO }}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Subtle halftone screenprint overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 halftone-light opacity-55 pointer-events-none mix-blend-multiply"
        />
      </motion.div>

      {/* Interactive Filter Mode Selector (Posterize / Threshold / Original) */}
      <div
        role="group"
        aria-label="Portrait print filter mode"
        className="flex items-center justify-between gap-2 border-2 border-paper bg-ink px-3 py-2"
      >
        <span className="font-mono text-[11px] uppercase tracking-widest text-paper/75">
          Filter
        </span>
        <div className="flex items-center gap-1">
          {(["posterize", "threshold", "original"] as ToneMode[]).map(
            (mode) => {
              const active = toneMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setToneMode(mode)}
                  className={`px-3 py-1 text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                    active
                      ? "bg-crimson text-white font-semibold"
                      : "text-paper/75 hover:text-paper hover:bg-white/10"
                  }`}
                >
                  {mode}
                </button>
              );
            }
          )}
        </div>
      </div>
    </motion.div>
  );
};

export const KineticOrbitalSculpture: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-44 border-2 border-paper bg-ink halftone-dark overflow-hidden flex items-center justify-center poster-shadow-red"
    >
      <KineticOrbitEmblem accent="#D92626" size={116} />
    </div>
  );
};

export const KineticHeroMetrics: React.FC = () => {
  const [count, setCount] = useState(0);

  React.useEffect(() => {
    let frame = 0;
    const totalFrames = 36;
    const timer = setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 5));
      if (frame >= totalFrames) clearInterval(timer);
    }, 28);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mt-14 lg:mt-20 grid sm:grid-cols-2 gap-6">
      {/* 05+ Years Engineering */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.45, ease: EASE_OUT_EXPO }}
        whileHover={{ x: -3, y: -3 }}
        className="group relative overflow-hidden border-2 border-paper bg-ink halftone-dark p-7 sm:p-8 flex items-center justify-between gap-6 poster-shadow-red transition-transform"
      >
        <div>
          <div className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-paper tabular-figures">
            0{count}+
          </div>
          <div className="mt-2 text-xs font-mono uppercase tracking-widest text-paper/80">
            Years Engineering
          </div>
        </div>

        <KineticOrbitEmblem accent="#D92626" size={62} />

        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-full h-[3px] bg-crimson scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out"
        />
      </motion.div>

      {/* Ring-0 Kernel Architecture */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.54, ease: EASE_OUT_EXPO }}
        whileHover={{ x: -3, y: -3 }}
        className="group relative overflow-hidden border-2 border-ink bg-paper text-ink halftone-light p-7 sm:p-8 flex items-center justify-between gap-6 shadow-[6px_6px_0px_#1E40AF] transition-transform"
      >
        <div>
          <motion.div
            animate={{ opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-ink"
          >
            Ring-0
          </motion.div>
          <div className="mt-2 text-xs font-mono uppercase tracking-widest text-ink/80">
            Kernel Architecture
          </div>
        </div>

        <KineticOrbitEmblem accent="#1E40AF" size={62} reverse darkInk />

        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-full h-[3px] bg-cobalt scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out"
        />
      </motion.div>
    </div>
  );
};
