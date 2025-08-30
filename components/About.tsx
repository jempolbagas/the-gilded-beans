import React, { useState, useEffect, useRef } from 'react';
import SectionTitle from './SectionTitle';

const About: React.FC = () => {
  const [imgVisible, setImgVisible] = useState(false);
  const imgRef = useRef<HTMLDivElement>(null);

  const [textVisible, setTextVisible] = useState(false);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerOptions = { threshold: 0.2 };

    const imgObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setImgVisible(true);
        imgRef.current && imgObserver.unobserve(imgRef.current);
      }
    }, observerOptions);

    if (imgRef.current) {
      imgObserver.observe(imgRef.current);
    }

    const textObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTextVisible(true);
        textRef.current && textObserver.unobserve(textRef.current);
      }
    }, observerOptions);

    if (textRef.current) {
      textObserver.observe(textRef.current);
    }

    return () => {
      if (imgRef.current) imgObserver.unobserve(imgRef.current);
      if (textRef.current) textObserver.unobserve(textRef.current);
    };
  }, []);

  return (
    <section id="about" className="py-24 bg-brand-brown-800 bg-grain-texture">
      <div className="container mx-auto px-6">
        <SectionTitle title="Our Story" subtitle="Where It All Began" />
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div
            ref={imgRef}
            className={`transition-all duration-700 ease-out ${
              imgVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <div className="rounded-lg overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/coffeeinterior/600/700" 
                alt="Cozy coffee shop interior" 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
          <div
            ref={textRef}
            className={`transition-all duration-700 ease-out delay-200 ${
              textVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="text-lg text-brand-cream-200 leading-relaxed space-y-4">
              <p>
                Founded in a quiet corner of the city, The Gilded Bean was born from a simple yet profound love for coffee. Our journey began with a quest to find the perfect bean, a journey that took us across continents and into the heart of coffee-growing communities. 
              </p>
              <p>
                We believe that a cup of coffee is more than just a morning ritual; it's a moment of connection, a small luxury, an art form. We meticulously source our beans from sustainable farms and roast them in-house to unlock their unique, complex flavors.
              </p>
              <p>
                Our space is designed to be a warm, inviting haven—a place to pause, reflect, and enjoy the finer things in life. Welcome to our home.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;