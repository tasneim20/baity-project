import { motion } from "motion/react";

export default function MapSkeleton() {
  return (
    <div className="relative w-full h-[600px] bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg border border-transparent dark:border-slate-700 flex items-center justify-center">
      {/* Background Pulse */}
      <motion.div
        className="absolute inset-0 bg-slate-200 dark:bg-slate-700/50"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      
      {/* Decorative Grid Lines to simulate map */}
      <div className="absolute inset-0 opacity-10 dark:opacity-20 pointer-events-none" style={{ backgroundImage: "linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(90deg, #cbd5e1 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

      {/* Floating Fake Markers */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-8 h-8 bg-accent/30 rounded-full flex items-center justify-center backdrop-blur-md"
          style={{
            top: `${20 + Math.random() * 60}%`,
            left: `${20 + Math.random() * 60}%`,
          }}
          animate={{ y: [0, -10, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 2 + Math.random(), repeat: Infinity, delay: Math.random() }}
        >
          <div className="w-3 h-3 bg-accent rounded-full shadow-[0_0_10px_rgba(245,166,35,0.8)]" />
        </motion.div>
      ))}

      {/* Loading Overlay */}
      <div className="relative z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg px-8 py-4 rounded-full shadow-xl flex items-center gap-3 border border-white/50 dark:border-slate-700/50">
        <div className="w-5 h-5 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        <span className="font-bold text-slate-700 dark:text-slate-200">Loading Map...</span>
      </div>
    </div>
  );
}
