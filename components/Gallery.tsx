import React, { useState, useEffect, useRef } from 'react';
import SectionTitle from './SectionTitle';

const galleryImages = [
  'https://picsum.photos/seed/latteart/500/500',
  'https://picsum.photos/seed/coffeecup/500/700',
  'https://picsum.photos/seed/coffeebeans/500/500',
  'https://picsum.photos/seed/barista/500/700',
  'https://picsum.photos/seed/pastry/500/500',
  'https://picsum.photos/seed/coffeeshop/500/500',
];

const AnimatedImage: React.FC<{ src: string; index: number; alt: string }> = ({ src, index, alt }) => {
  const [isVisible, setIsVisible] = useState(false);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          imgRef.current && observer.unobserve(imgRef.current);
        }
      },
      { threshold: 0.1 }
    );
    if (imgRef.current) observer.observe(imgRef.current);
    return () => {
      imgRef.current && observer.unobserve(imgRef.current);
    };
  }, []);

  return (
    <div
      ref={imgRef}
      style={{ transitionDelay: `${index * 50}ms` }}
      className={`transition-all duration-500 ease-in-out ${
        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
      }`}
    >
      <div className="overflow-hidden rounded-lg shadow-lg group">
        <img
          src={src}
          alt={alt}
          className="w-full h-auto object-cover transform transition-transform duration-500 group-hover:scale-110"
        />
      </div>
    </div>
  );
};

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-brand-brown-800 bg-grain-texture">
      <div className="container mx-auto px-6">
        <SectionTitle title="A Glimpse Into Our World" subtitle="Visual Stories" />
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {galleryImages.map((src, index) => (
            <AnimatedImage key={index} src={src} index={index} alt={`Gallery image ${index + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;