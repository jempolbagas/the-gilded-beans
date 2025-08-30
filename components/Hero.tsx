
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center bg-cover bg-center bg-hero-pattern">
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative z-10 p-6">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-extrabold text-white leading-tight mb-4 drop-shadow-lg">
          Artisanal Coffee,
          <br />
          <span className="text-brand-gold">Timeless Moments</span>
        </h1>
        <p className="text-lg md:text-xl text-brand-cream-200 max-w-2xl mx-auto mb-8 drop-shadow-md">
          Experience the perfect blend of tradition and taste. Every cup we serve is a testament to our passion for quality and craftsmanship.
        </p>
        <a href="#menu" className="bg-brand-gold text-brand-brown-900 font-bold py-3 px-8 rounded-full text-lg hover:bg-opacity-90 transition-all duration-300 shadow-xl transform hover:scale-105">
          Explore Our Menu
        </a>
      </div>
    </section>
  );
};

export default Hero;
