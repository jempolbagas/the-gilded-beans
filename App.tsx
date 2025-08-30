import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import MenuTeaser from './components/MenuTeaser';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-brand-brown-900 text-brand-cream-100 font-sans antialiased bg-grain-texture">
      <Header />
      <main>
        <Hero />
        <About />
        <MenuTeaser />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;