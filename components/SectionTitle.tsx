import React, { useState, useEffect, useRef } from 'react';

interface SectionTitleProps {
  title: string;
  subtitle: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle }) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (elementRef.current) observer.unobserve(elementRef.current);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, []);


  return (
    <div
      ref={elementRef}
      className={`text-center mb-12 transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <h3 className="text-sm font-semibold text-brand-gold uppercase tracking-widest">{subtitle}</h3>
      <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-cream-100 mt-2">{title}</h2>
      <div className="w-24 h-1 bg-brand-gold mx-auto mt-4"></div>
    </div>
  );
};

export default SectionTitle;