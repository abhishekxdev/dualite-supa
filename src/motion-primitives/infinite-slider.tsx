import { useEffect, useRef } from 'react';

interface InfiniteSliderProps {
  children: React.ReactNode;
  speed?: number;
  speedOnHover?: number;
  gap?: number;
}

export function InfiniteSlider({
  children,
  speed = 40,
  speedOnHover = 20,
  gap = 24,
}: InfiniteSliderProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slider = sliderRef.current;
    const inner = innerRef.current;
    if (!slider || !inner) return;

    const scrollWidth = inner.scrollWidth;
    const animationDuration = scrollWidth / speed;

    inner.style.setProperty('--animation-duration', `${animationDuration}s`);
    inner.style.setProperty('--animation-duration-hover', `${scrollWidth / speedOnHover}s`);
    inner.style.setProperty('--gap', `${gap}px`);
  }, [speed, speedOnHover, gap]);

  return (
    <div ref={sliderRef} className="relative overflow-hidden">
      <div
        ref={innerRef}
        className="flex w-max animate-infinite-slider group-hover:[animation-duration:var(--animation-duration-hover)]"
        style={{ gap: `${gap}px` }}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
