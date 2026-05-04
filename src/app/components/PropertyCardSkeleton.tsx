import { motion } from "motion/react";

export default function PropertyCardSkeleton() {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-lg border border-transparent dark:border-slate-800">
      {/* Image Skeleton */}
      <motion.div
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="aspect-video bg-slate-200 dark:bg-slate-800 relative"
      >
        {/* Fake Badges */}
        <div className="absolute top-3.5 end-3.5 bg-slate-300 dark:bg-slate-700 h-6 w-14 rounded-full" />
        <div className="absolute top-3.5 start-3.5 bg-slate-300 dark:bg-slate-700 h-9 w-9 rounded-full" />
        <div className="absolute bottom-3.5 start-3.5 bg-slate-300 dark:bg-slate-700 h-6 w-20 rounded-lg" />
      </motion.div>

      {/* Content Skeleton */}
      <div className="p-5 space-y-4">
        {/* Price & Location */}
        <div className="flex justify-between items-start">
          <div className="space-y-2">
            <motion.div
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.1 }}
              className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-24"
            />
            <motion.div
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
              className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-32"
            />
          </div>
          <motion.div
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.1 }}
            className="h-8 bg-slate-200 dark:bg-slate-800 rounded w-20"
          />
        </div>

        {/* Title */}
        <motion.div
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
          className="h-5 bg-slate-200 dark:bg-slate-800 rounded w-full"
        />

        {/* Specs Icons */}
        <div className="flex gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 + i * 0.1 }}
              className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-12"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
