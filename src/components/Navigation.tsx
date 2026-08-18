import { motion } from 'framer-motion';
import { slides, sectionNames, sectionColors } from '../slidesData';

interface NavigationProps {
  currentSlide: number;
  onNavigate: (index: number) => void;
}

export default function Navigation({ currentSlide, onNavigate }: NavigationProps) {
  const currentSection = slides[currentSlide]?.sectionIndex ?? 0;

  return (
    <>
      {/* Top bar with section name */}
      <motion.div
        className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-6 py-4 sm:px-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <div className="flex items-center gap-3">
          <svg className="h-5 w-5 text-white/50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
          </svg>
          <span className="text-xs font-medium tracking-[0.2em] uppercase text-white/60">
            García Márquez
          </span>
        </div>
        <motion.div
          key={currentSection}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xs font-medium tracking-[0.2em] uppercase"
          style={{ color: sectionColors[currentSection] }}
        >
          {sectionNames[currentSection]}
        </motion.div>
      </motion.div>

      {/* Progress bar */}
      <div className="fixed left-0 right-0 top-0 z-40 h-[2px] bg-white/10">
        <div
          className="progress-bar h-full"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        />
      </div>

      {/* Right side dots */}
      <motion.div
        className="fixed right-4 top-1/2 z-50 flex -translate-y-1/2 flex-col gap-3 sm:right-6"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
      >
        {slides.map((slide, i) => {
          const isCurrentSection = slide.sectionIndex === currentSection;
          const isActive = i === currentSlide;

          return (
            <button
              key={slide.id}
              onClick={() => onNavigate(i)}
              className="group relative flex items-center justify-end"
              title={slide.title}
            >
              {/* Tooltip */}
              <span className="pointer-events-none absolute right-6 whitespace-nowrap rounded bg-black/80 px-2 py-1 text-[10px] text-white/70 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                {slide.title}
              </span>
              <div
                className={`nav-dot rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-3 w-3'
                    : isCurrentSection
                    ? 'h-2 w-2 bg-white/40'
                    : 'h-1.5 w-1.5 bg-white/20'
                }`}
                style={isActive ? { backgroundColor: sectionColors[slide.sectionIndex] } : undefined}
              />
            </button>
          );
        })}
      </motion.div>

      {/* Keyboard hint */}
      <motion.div
        className="fixed bottom-4 right-4 z-50 flex items-center gap-2 text-white/20 sm:bottom-8 sm:right-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <div className="flex gap-1">
          <kbd className="flex h-5 w-5 items-center justify-center rounded border border-white/20 text-[10px]">
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
          </kbd>
          <kbd className="flex h-5 w-5 items-center justify-center rounded border border-white/20 text-[10px]">
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </kbd>
        </div>
      </motion.div>
    </>
  );
}
