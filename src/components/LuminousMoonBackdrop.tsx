import React from "react";
import { motion, useScroll, useTransform } from "motion/react";

export const LuminousMoonBackdrop: React.FC = () => {
  const { scrollY } = useScroll();
  const scrollParallaxY = useTransform(scrollY, [0, 2400], [0, -70]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      {/* Subtle scroll-reactive altitude layer */}
      <motion.div
        style={{ y: scrollParallaxY }}
        className="relative w-full h-full"
      >
        {/* Continuous Celestial Drift Across the Dark Sky */}
        <motion.div
          initial={{ x: "52vw", y: "13vh", opacity: 0.52 }}
          animate={{
            x: ["52vw", "86vw", "112vw", "-12vw", "16vw", "52vw"],
            y: ["13vh", "17vh", "22vh", "21vh", "12vh", "13vh"],
            opacity: [0.54, 0.5, 0, 0, 0.5, 0.54],
          }}
          transition={{
            duration: 58,
            repeat: Infinity,
            ease: "linear",
            times: [0, 0.3, 0.44, 0.45, 0.68, 1],
          }}
          className="absolute top-0 left-0 will-change-transform"
        >
          <div className="relative flex items-center justify-center w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] -translate-x-1/2 -translate-y-1/2">
            {/* Wide Ambient Moonlight Diffusion */}
            <motion.div
              animate={{
                scale: [0.95, 1.08, 0.95],
                opacity: [0.6, 0.9, 0.6],
              }}
              transition={{
                duration: 7.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(244,240,232,0.28) 0%, rgba(244,240,232,0.12) 28%, rgba(230,224,211,0.05) 52%, rgba(10,10,12,0) 75%)",
              }}
            />

            {/* Secondary Warm Inner Corona */}
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.5, 0.85, 0.5],
              }}
              transition={{
                duration: 4.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(244,240,232,0.36) 0%, rgba(244,240,232,0.14) 45%, rgba(244,240,232,0) 72%)",
              }}
            />

            {/* Fine Rotating Light Rays (Screenprint Moonlight Harmonics) */}
            <motion.svg
              viewBox="0 0 320 320"
              fill="none"
              animate={{ rotate: 360 }}
              transition={{ duration: 96, repeat: Infinity, ease: "linear" }}
              className="absolute w-72 h-72 sm:w-96 sm:h-96 opacity-30"
            >
              {Array.from({ length: 16 }).map((_, idx) => {
                const angle = idx * 22.5;
                const isMajor = idx % 2 === 0;
                return (
                  <line
                    key={idx}
                    x1="160"
                    y1={isMajor ? "14" : "34"}
                    x2="160"
                    y2="82"
                    stroke="#F4F0E8"
                    strokeWidth={isMajor ? "1.1" : "0.75"}
                    strokeDasharray={isMajor ? undefined : "3 4"}
                    transform={`rotate(${angle} 160 160)`}
                  />
                );
              })}
              <circle
                cx="160"
                cy="160"
                r="102"
                stroke="#F4F0E8"
                strokeOpacity="0.28"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
            </motion.svg>

            {/* Counter-Rotating Outer Threshold Ring */}
            <motion.svg
              viewBox="0 0 240 240"
              fill="none"
              animate={{ rotate: -360 }}
              transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
              className="absolute w-48 h-48 sm:w-60 sm:h-60 opacity-35"
            >
              <circle
                cx="120"
                cy="120"
                r="98"
                stroke="#F4F0E8"
                strokeWidth="1"
                strokeDasharray="2 8"
              />
            </motion.svg>

            {/* Posterized & Halftone Luminous Moon Disc */}
            <motion.div
              animate={{ rotate: [-2, 2, -2] }}
              transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full"
              style={{
                filter: "drop-shadow(0 0 28px rgba(244, 240, 232, 0.55))",
              }}
            >
              <svg
                viewBox="0 0 128 128"
                fill="none"
                className="w-full h-full"
              >
                <defs>
                  <clipPath id="moon-disc-clip">
                    <circle cx="64" cy="64" r="56" />
                  </clipPath>
                  <pattern
                    id="moon-halftone-shadow"
                    width="6"
                    height="6"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="2" cy="2" r="1.05" fill="#0A0A0C" fillOpacity="0.38" />
                  </pattern>
                  <radialGradient id="moon-surface-grad" cx="38%" cy="34%" r="68%">
                    <stop offset="0%" stopColor="#FAF7F2" />
                    <stop offset="62%" stopColor="#EAE4D8" />
                    <stop offset="100%" stopColor="#C8C1B2" />
                  </radialGradient>
                </defs>

                {/* Base luminous paper disc */}
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  fill="url(#moon-surface-grad)"
                />

                {/* Posterized lunar maria & craters */}
                <g clipPath="url(#moon-disc-clip)">
                  {/* Subtle crescent shadow band along right rim */}
                  <path
                    d="M78 6 C110 24, 114 102, 76 122 C104 114, 124 90, 124 64 C124 38, 106 14, 78 6 Z"
                    fill="#A8A192"
                    fillOpacity="0.58"
                  />
                  <path
                    d="M84 8 C114 28, 116 100, 82 120 C106 110, 122 88, 122 64 C122 40, 106 18, 84 8 Z"
                    fill="url(#moon-halftone-shadow)"
                  />

                  {/* Quantized screenprint craters */}
                  <circle cx="42" cy="40" r="11" fill="#D5CEC0" />
                  <circle cx="43.5" cy="41.5" r="8.5" fill="url(#moon-halftone-shadow)" />

                  <circle cx="72" cy="52" r="14" fill="#DDD6C7" />
                  <circle cx="73" cy="53" r="11" fill="url(#moon-halftone-shadow)" />

                  <circle cx="48" cy="80" r="9" fill="#D5CEC0" />
                  <circle cx="49" cy="81" r="6.5" fill="url(#moon-halftone-shadow)" />

                  <circle cx="84" cy="86" r="7" fill="#CBC4B4" />
                  <circle cx="30" cy="62" r="5" fill="#D5CEC0" />
                  <circle cx="62" cy="26" r="4.5" fill="#DDD6C7" />
                </g>

                {/* Crisp posterize hairline rim */}
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="#F4F0E8"
                  strokeOpacity="0.75"
                  strokeWidth="1.5"
                />
              </svg>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};
