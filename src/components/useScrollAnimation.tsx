'use client';

import { useEffect, useRef } from 'react';

export function useScrollAnimation() {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px',
      }
    );

    const element = elementRef.current;
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  return elementRef;
}

export function ScrollAnimationWrapper({ 
  children, 
  animation = 'fade-in',
  delay = 0 
}: { 
  children: React.ReactNode;
  animation?: 'fade-in' | 'slide-in-left' | 'slide-in-right';
  delay?: number;
}) {
  const ref = useScrollAnimation();

  return (
    <div 
      ref={ref} 
      className={animation}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}