import { motion } from 'framer-motion';
import type { SlideData } from '../slidesData';

interface SlideProps {
  slide: SlideData;
  isActive: boolean;
  direction: number;
  slideNumber: number;
  totalSlides: number;
}

export default function Slide({ slide, isActive, direction, slideNumber, totalSlides }: SlideProps) {
  const variants = {
    enter: (dir: number) => ({
      y: dir > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      y: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      y: dir > 0 ? '-100%' : '100%',
      opacity: 0,
      scale: 0.95,
    }),
  };

  const contentVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(4px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const },
    },
  };

  const renderHeroLayout = () => {
    // Special thank-you slide: centered glass square with single word
    if (slide.id === 'encerramento') {
      return (
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-8 text-center">
          <motion.div variants={contentVariants} initial="hidden" animate={isActive ? 'visible' : 'hidden'}>
            <motion.h1
              variants={itemVariants}
              className="rgb-animate text-6xl sm:text-8xl font-extrabold"
              style={{ letterSpacing: '0.06em' }}
            >
              {slide.title}
            </motion.h1>
          </motion.div>
        </div>
      );
    }

    return (
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-8 text-center">
        <motion.div variants={contentVariants} initial="hidden" animate={isActive ? 'visible' : 'hidden'} className="max-w-4xl">
          <motion.p
            variants={itemVariants}
            className="mb-3 text-sm font-medium tracking-[0.3em] uppercase"
            style={{ color: slide.accentColor }}
          >
            {slide.section}
          </motion.p>
          <motion.h1
            variants={itemVariants}
            className="text-shadow mb-6 text-5xl font-bold leading-tight text-white sm:text-7xl lg:text-8xl"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            {slide.title}
          </motion.h1>
          {slide.subtitle && (
            <motion.p
              variants={itemVariants}
              className="text-shadow-sm mb-8 text-2xl font-light tracking-wider text-white/70 sm:text-3xl"
            >
              {slide.subtitle}
            </motion.p>
          )}
          <motion.div
            variants={itemVariants}
            className="separator-ornament mx-auto mb-8 max-w-xs"
          >
            <span style={{ color: slide.accentColor }}>&#10044;</span>
          </motion.div>
          {slide.content.map((text, i) => (
            <motion.p
              key={i}
              variants={itemVariants}
              className={`text-shadow-sm mx-auto max-w-2xl leading-relaxed text-white/80 ${
                i === slide.content.length - 1 && slide.id === 'capa'
                  ? 'mt-4 text-base italic tracking-wide text-white/50'
                  : 'text-lg sm:text-xl'
              }`}
            >
              {text}
            </motion.p>
          ))}
          {slide.id !== 'capa' && (
            <motion.div variants={itemVariants} className="mt-12 flex items-center justify-center gap-2 text-white/40">
              <svg className="h-5 w-5 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
              <span className="text-xs tracking-widest uppercase">Role para explorar</span>
            </motion.div>
          )}
        </motion.div>
      </div>
    );
  };

  const renderLeftLayout = () => (
    <div className="relative z-10 flex h-full items-center px-6 sm:px-12 lg:px-20">
      <motion.div
        variants={contentVariants}
        initial="hidden"
        animate={isActive ? 'visible' : 'hidden'}
        className="max-w-2xl"
      >
        <motion.div variants={itemVariants} className="mb-4">
          <span
            className="text-xs font-medium tracking-[0.3em] uppercase"
            style={{ color: slide.accentColor }}
          >
            {slide.section}
          </span>
        </motion.div>
        <motion.h2
          variants={itemVariants}
          className="text-shadow mb-2 text-4xl font-bold leading-tight text-white sm:text-5xl"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          {slide.title}
        </motion.h2>
        {slide.subtitle && (
          <motion.p
            variants={itemVariants}
            className="mb-6 text-lg font-light tracking-wider"
            style={{ color: slide.accentColor }}
          >
            {slide.subtitle}
          </motion.p>
        )}
        <motion.div
          variants={itemVariants}
          className="mb-8 h-px w-20"
          style={{ background: `linear-gradient(90deg, ${slide.accentColor}, transparent)` }}
        />
        <div className="space-y-5">
          {slide.content.map((text, i) => (
            <motion.p
              key={i}
              variants={itemVariants}
              className="text-shadow-sm text-base leading-relaxed text-white/85 sm:text-lg"
            >
              {text}
            </motion.p>
          ))}
        </div>
      </motion.div>
    </div>
  );

  const renderRightLayout = () => (
    <div className="relative z-10 flex h-full items-center justify-end px-6 sm:px-12 lg:px-20">
      <motion.div
        variants={contentVariants}
        initial="hidden"
        animate={isActive ? 'visible' : 'hidden'}
        className="max-w-2xl text-right"
      >
        <motion.div variants={itemVariants} className="mb-4">
          <span
            className="text-xs font-medium tracking-[0.3em] uppercase"
            style={{ color: slide.accentColor }}
          >
            {slide.section}
          </span>
        </motion.div>
        <motion.h2
          variants={itemVariants}
          className="text-shadow mb-2 text-4xl font-bold leading-tight text-white sm:text-5xl"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          {slide.title}
        </motion.h2>
        {slide.subtitle && (
          <motion.p
            variants={itemVariants}
            className="mb-6 text-lg font-light tracking-wider"
            style={{ color: slide.accentColor }}
          >
            {slide.subtitle}
          </motion.p>
        )}
        <motion.div
          variants={itemVariants}
          className="mb-8 ml-auto h-px w-20"
          style={{ background: `linear-gradient(270deg, ${slide.accentColor}, transparent)` }}
        />
        <div className="space-y-5">
          {slide.content.map((text, i) => (
            <motion.p
              key={i}
              variants={itemVariants}
              className="text-shadow-sm text-base leading-relaxed text-white/85 sm:text-lg"
            >
              {text}
            </motion.p>
          ))}
        </div>
      </motion.div>
    </div>
  );

  const renderCenterLayout = () => (
    <div className="relative z-10 flex h-full items-center justify-center px-6 sm:px-12 lg:px-20">
      <motion.div
        variants={contentVariants}
        initial="hidden"
        animate={isActive ? 'visible' : 'hidden'}
        className="max-w-3xl text-center"
      >
        <motion.div variants={itemVariants} className="mb-4">
          <span
            className="text-xs font-medium tracking-[0.3em] uppercase"
            style={{ color: slide.accentColor }}
          >
            {slide.section}
          </span>
        </motion.div>
        <motion.h2
          variants={itemVariants}
          className="text-shadow mb-2 text-4xl font-bold leading-tight text-white sm:text-5xl"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          {slide.title}
        </motion.h2>
        {slide.subtitle && (
          <motion.p
            variants={itemVariants}
            className="mb-6 text-lg font-light tracking-wider"
            style={{ color: slide.accentColor }}
          >
            {slide.subtitle}
          </motion.p>
        )}
        <motion.div
          variants={itemVariants}
          className="separator-ornament mx-auto mb-8 max-w-xs"
        >
          <span style={{ color: slide.accentColor }}>&#10044;</span>
        </motion.div>
        <div className="space-y-5">
          {slide.content.map((text, i) => (
            <motion.p
              key={i}
              variants={itemVariants}
              className="text-shadow-sm text-base leading-relaxed text-white/85 sm:text-lg"
            >
              {text}
            </motion.p>
          ))}
        </div>
      </motion.div>
    </div>
  );

  const layoutRenderers: Record<string, () => React.JSX.Element> = {
    hero: renderHeroLayout,
    left: renderLeftLayout,
    right: renderRightLayout,
    center: renderCenterLayout,
    split: renderLeftLayout,
  };

  return (
    <motion.div
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{
        y: { type: 'spring', stiffness: 200, damping: 30 },
        opacity: { duration: 0.5 },
        scale: { duration: 0.5 },
      }}
      className="grain-overlay vignette absolute inset-0 overflow-hidden"
    >
      {/* Background Image with parallax */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.15 }}
        animate={{ scale: isActive ? 1 : 1.15 }}
        transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${slide.backgroundImage})` }}
        />
      </motion.div>

      {/* Gradient Overlay */}
      <div className={`absolute inset-0 bg-linear-to-br ${slide.overlayColor}`} />

      {/* Decorative corner accents */}
      <div className="pointer-events-none absolute inset-0 z-2">
        <div
          className="absolute left-6 top-6 h-16 w-16 border-l-2 border-t-2 opacity-20 sm:left-10 sm:top-10"
          style={{ borderColor: slide.accentColor }}
        />
        <div
          className="absolute bottom-6 right-6 h-16 w-16 border-b-2 border-r-2 opacity-20 sm:bottom-10 sm:right-10"
          style={{ borderColor: slide.accentColor }}
        />
      </div>

      {/* Slide number */}
      <div className="absolute bottom-8 left-8 z-10 flex items-baseline gap-1 text-white/30 sm:bottom-12 sm:left-12">
        <span className="text-2xl font-bold" style={{ color: slide.accentColor + '80' }}>
          {String(slideNumber).padStart(2, '0')}
        </span>
        <span className="text-sm">/ {String(totalSlides).padStart(2, '0')}</span>
      </div>

      {/* Content */}
      {layoutRenderers[slide.layout]()}
    </motion.div>
  );
}
