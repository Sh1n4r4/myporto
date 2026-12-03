import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring } from "motion/react";

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] bg-crimson origin-left z-[80] pointer-events-none"
      style={{ scaleX }}
    />
  );
};

interface KineticHeadlineLineProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const KineticHeadlineLine: React.FC<KineticHeadlineLineProps> = ({
  children,
  delay = 0,
  className = "",
}) => {
  return (
    <span className={`block overflow-hidden py-0.5 ${className}`}>
      <motion.span
        className="block origin-bottom-left"
        initial={{ y: "108%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.8, delay, ease: EASE_OUT_EXPO }}
      >
        {children}
      </motion.span>
    </span>
  );
};

interface RevealBlockProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export const RevealBlock: React.FC<RevealBlockProps> = ({
  children,
  delay = 0,
  y = 26,
  className = "",
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const KineticMarquee: React.FC = () => {
  const items = [
    "Posterize & Threshold",
    "Kinetic Interfaces",
    "Sovereign Systems",
    "Ring-0 Architecture",
    "The-HolyC-Foundation",
    "Screenprint Code",
  ];

  const renderSet = (keyPrefix: string) =>
    items.map((text, idx) => (
      <span
        key={`${keyPrefix}-${idx}`}
        className="inline-flex items-center gap-6 px-6 whitespace-nowrap"
      >
        <span
          className={
            idx % 2 === 0
              ? "font-display text-lg md:text-2xl font-extrabold uppercase tracking-tight text-ink"
              : "font-mono text-xs font-medium uppercase tracking-[0.22em] text-ink/80"
          }
        >
          {text}
        </span>
        <motion.span
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="w-2.5 h-2.5 bg-crimson border border-ink inline-block"
        />
      </span>
    ));

  return (
    <div
      aria-label="Design and engineering disciplines"
      className="w-full overflow-hidden border-y-2 border-paper bg-paper py-4 select-none"
    >
      <div className="animate-marquee items-center">
        <div className="flex items-center">{renderSet("set1")}</div>
        <div className="flex items-center" aria-hidden="true">
          {renderSet("set2")}
        </div>
      </div>
    </div>
  );
};

export const GalleryCursor: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);

  const dotX = useSpring(rawX, { damping: 44, stiffness: 860, mass: 0.2 });
  const dotY = useSpring(rawY, { damping: 44, stiffness: 860, mass: 0.2 });

  const ringX = useSpring(rawX, { damping: 24, stiffness: 220, mass: 0.65 });
  const ringY = useSpring(rawY, { damping: 24, stiffness: 220, mass: 0.65 });

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      setVisible(true);
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };

    const onMouseMove = (e: MouseEvent) => {
      setVisible(true);
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      setHovering(Boolean(target.closest("a, button, [role='button']")));
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [rawX, rawY]);

  if (!visible) return null;

  return (
    <>
      {/* Trailing Hard-Threshold Outer Square/Circle Frame */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[9998] mix-blend-difference"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
      >
        <motion.div
          animate={{
            scale: pressed ? 0.8 : hovering ? 1.8 : 1,
            rotate: hovering ? 45 : 0,
          }}
          transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
          className="w-9 h-9 border-2 border-white"
        />
      </motion.div>

      {/* Instant Center Crosshair Dot */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
      >
        <motion.div
          animate={{
            scale: pressed ? 0.7 : hovering ? 2.2 : 1,
          }}
          transition={{ duration: 0.12, ease: EASE_OUT_EXPO }}
          className="w-2.5 h-2.5 bg-white"
        />
      </motion.div>
    </>
  );
};
