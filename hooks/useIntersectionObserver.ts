import { useState, useEffect, useRef } from 'react';

// Reusable hook for observing elements
const useIntersectionObserver = (options: IntersectionObserverInit) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        elementRef.current && observer.unobserve(elementRef.current);
      }
    }, options);

    if (elementRef.current) observer.observe(elementRef.current);

    return () => {
      elementRef.current && observer.unobserve(elementRef.current);
    };
  }, [options]);

  return { elementRef, isVisible };
};

export default useIntersectionObserver;
