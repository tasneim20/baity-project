import { motion } from "motion/react";
import { useEffect, useState, useMemo } from "react";

const random = (min: number, max: number) => Math.random() * (max - min) + min;

export default function HeroBackground() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const particles = useMemo(() => {
    return Array.from({ length: 45 }).map(() => {
      const typeRoll = Math.random();
      let type = "dot";
      if (typeRoll > 0.75) type = "plus";
      else if (typeRoll > 0.5) type = "circle";

      return {
        id: Math.random().toString(36).substring(7),
        type,
        size: type === "dot" ? random(3, 6) : random(12, 22),
        startX: random(5, 95),
        startY: random(5, 95),
        duration: random(30, 70),
        delay: random(0, 20),
        xMove: random(-12, 12),
        yMove: random(-15, 15),
        rotation: random(0, 360),
        rotSpeed: random(-30, 30),
        opacity: random(0.2, 0.6),
        // Pastel palette: sky, indigo, amber, slate
        colorClass: [
          "text-sky-400 dark:text-sky-500",
          "text-amber-400 dark:text-amber-500",
          "text-indigo-400 dark:text-indigo-400",
          "text-slate-300 dark:text-slate-600",
        ][Math.floor(random(0, 4))],
      };
    });
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center">
      {/* 1. Minimalist Architectural Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(56,189,248,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.04)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(56,189,248,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.02)_1px,transparent_1px)] bg-[size:60px_60px] md:bg-[size:100px_100px] pointer-events-none" />

      {/* 2. Soft Pastel Ambient Glowing Orbs */}
      <motion.div
        animate={{ x: ["-3vw", "3vw", "-3vw"], y: ["-3vh", "3vh", "-3vh"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[5%] left-[5%] w-[50vw] h-[50vw] max-w-[700px] max-h-[700px] rounded-full bg-sky-200/40 dark:bg-sky-900/20 blur-[100px] md:blur-[140px]"
      />
      <motion.div
        animate={{ x: ["3vw", "-3vw", "3vw"], y: ["3vh", "-3vh", "3vh"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[5%] right-[5%] w-[45vw] h-[45vw] max-w-[600px] max-h-[600px] rounded-full bg-indigo-200/30 dark:bg-indigo-900/20 blur-[100px] md:blur-[130px]"
      />
      <motion.div
        animate={{ x: ["-2vw", "2vw", "-2vw"], y: ["2vh", "-2vh", "2vh"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[40%] left-[30%] w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] rounded-full bg-amber-100/40 dark:bg-amber-900/10 blur-[80px] md:blur-[100px]"
      />

      {/* 3. Floating Abstract Geometric Shapes (Dots, Circles, Pluses) */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{
            x: `${p.startX}vw`,
            y: `${p.startY}vh`,
            rotate: p.rotation,
            opacity: 0,
          }}
          animate={{
            x: [`${p.startX}vw`, `${p.startX + p.xMove}vw`, `${p.startX}vw`],
            y: [`${p.startY}vh`, `${p.startY + p.yMove}vh`, `${p.startY}vh`],
            rotate: [p.rotation, p.rotation + p.rotSpeed, p.rotation],
            opacity: [0, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay,
          }}
          className={`absolute ${p.colorClass}`}
          style={{ width: p.size, height: p.size }}
        >
          {p.type === "dot" && (
            <div className="w-full h-full rounded-full bg-current" />
          )}
          {p.type === "circle" && (
            <div className="w-full h-full rounded-full border-[1.5px] border-current" />
          )}
          {p.type === "plus" && (
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="absolute w-full h-[1.5px] bg-current rounded-full" />
              <div className="absolute w-[1.5px] h-full bg-current rounded-full" />
            </div>
          )}
        </motion.div>
      ))}

      {/* 4. Elegant Modern Stylized 'House' Symbol */}
      <motion.div
        animate={{
          y: [-12, 12, -12],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[5%] lg:right-[15%] top-[15%] lg:top-[20%] opacity-[0.9] dark:opacity-[0.5] hidden md:block"
      >
        <div className="relative w-[280px] h-[280px] lg:w-[400px] lg:h-[400px]">
          {/* Soft glow behind the symbol */}
          <div className="absolute inset-0 bg-white/60 dark:bg-white/5 blur-[50px] rounded-full" />

          {/* Highly Professional Geometric House Vector */}
          <svg
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full relative z-10 drop-shadow-2xl"
          >
            <defs>
              <linearGradient id="roofLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" /> {/* sky-400 */}
                <stop offset="100%" stopColor="#818cf8" /> {/* indigo-400 */}
              </linearGradient>
              <linearGradient id="roofRight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fbbf24" /> {/* amber-400 */}
                <stop offset="100%" stopColor="#f43f5e" /> {/* rose-400 */}
              </linearGradient>
            </defs>

            {/* Architectural overlapping roof planes */}
            <path
              d="M 100 25 L 20 95 L 55 95 L 115 40 Z"
              fill="url(#roofLeft)"
              opacity="0.85"
            />
            <path
              d="M 100 25 L 180 95 L 145 95 L 85 40 Z"
              fill="url(#roofRight)"
              opacity="0.75"
            />

            {/* Minimalist translucent walls */}
            <rect
              x="45"
              y="95"
              width="50"
              height="75"
              rx="3"
              className="fill-sky-100 dark:fill-sky-900/50"
              opacity="0.9"
            />
            <rect
              x="105"
              y="95"
              width="50"
              height="75"
              rx="3"
              className="fill-indigo-100 dark:fill-indigo-900/40"
              opacity="0.8"
            />

            {/* Sleek stylized door/archway */}
            <path
              d="M 80 170 V 130 C 80 115, 120 115, 120 130 V 170"
              stroke="url(#roofLeft)"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.7"
            />

            {/* Accent focal dot */}
            <circle
              cx="100"
              cy="70"
              r="10"
              className="fill-sky-200 dark:fill-sky-800"
              opacity="0.6"
            />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}