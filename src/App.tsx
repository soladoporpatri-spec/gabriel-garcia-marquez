import { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import Slide from './components/Slide';
import Navigation from './components/Navigation';
import { slides } from './slidesData';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const isTransitioning = useRef(false);
  const touchStartY = useRef(0);
  const lastScrollTime = useRef(0);

  const navigateTo = useCallback(
    (index: number) => {
      if (isTransitioning.current) return;
      if (index < 0 || index >= slides.length) return;
      if (index === currentSlide) return;

      isTransitioning.current = true;
      setDirection(index > currentSlide ? 1 : -1);
      setCurrentSlide(index);

      setTimeout(() => {
        isTransitioning.current = false;
      }, 900);
    },
    [currentSlide]
  );

  const goNext = useCallback(() => {
    navigateTo(currentSlide + 1);
  }, [currentSlide, navigateTo]);

  const goPrev = useCallback(() => {
    navigateTo(currentSlide - 1);
  }, [currentSlide, navigateTo]);

  // Wheel handler with debounce
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const now = Date.now();
      if (now - lastScrollTime.current < 1000) return;
      lastScrollTime.current = now;

      if (e.deltaY > 0) {
        goNext();
      } else if (e.deltaY < 0) {
        goPrev();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [goNext, goPrev]);

  // Keyboard handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowDown':
        case 'ArrowRight':
        case ' ':
        case 'PageDown':
          e.preventDefault();
          goNext();
          break;
        case 'ArrowUp':
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          goPrev();
          break;
        case 'Home':
          e.preventDefault();
          navigateTo(0);
          break;
        case 'End':
          e.preventDefault();
          navigateTo(slides.length - 1);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, navigateTo]);

  // Touch handler
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const deltaY = touchStartY.current - e.changedTouches[0].clientY;
      const threshold = 50;

      if (Math.abs(deltaY) > threshold) {
        if (deltaY > 0) {
          goNext();
        } else {
          goPrev();
        }
      }
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [goNext, goPrev]);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black">
      {/* Slides */}
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <Slide
          key={slides[currentSlide].id}
          slide={slides[currentSlide]}
          isActive={true}
          direction={direction}
          slideNumber={currentSlide + 1}
          totalSlides={slides.length}
        />
      </AnimatePresence>

      {/* Navigation */}
      <Navigation currentSlide={currentSlide} onNavigate={navigateTo} />
    </div>
  );
}
